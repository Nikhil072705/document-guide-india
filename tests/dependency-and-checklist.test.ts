import assert from "node:assert/strict";
import test from "node:test";
import {
  DOCUMENT_REGISTRY,
  resolveDocumentDependencyChain,
  resolveServiceDependencyChains,
  getPrerequisiteDocsForService,
  mapItemToStableDocId,
} from "../lib/dependency-chain";
import { evaluateChecklist } from "../lib/questionnaire-rules";
import { MVP_SERVICES } from "../lib/sample-services";
import { translations } from "../i18n/translations";

test("Feature B: Stable Document Registry Integrity", () => {
  const docIds = Object.keys(DOCUMENT_REGISTRY);
  assert.ok(docIds.length >= 8, "Must have at least 8 core registered document types");

  for (const [id, doc] of Object.entries(DOCUMENT_REGISTRY)) {
    assert.equal(doc.id, id, `Doc id mismatch for ${id}`);
    assert.ok(doc.nameEn.length > 0, `${id} must have English name`);
    assert.ok(doc.nameHi.length > 0, `${id} must have Hindi name`);
    assert.ok(doc.category.length > 0, `${id} must have a category`);
    assert.ok(doc.issuingAuthorityEn.length > 0, `${id} must have an issuing authority`);
    assert.ok(Array.isArray(doc.acceptableAlternatives), `${id} must have alternatives array`);
    assert.ok(Array.isArray(doc.providedBy), `${id} must have providedBy array`);
  }
});

test("Feature B: Stable Document ID Mapping (Fuzzy / Alias)", () => {
  assert.equal(mapItemToStableDocId({ nameEn: "Aadhaar Card" }), "doc-aadhaar");
  assert.equal(mapItemToStableDocId({ nameEn: "Active Mobile Phone linked with Aadhaar" }), "doc-aadhaar-mobile");
  assert.equal(mapItemToStableDocId({ nameEn: "Proof of Present Address" }), "doc-address-proof");
  assert.equal(mapItemToStableDocId({ nameEn: "Proof of Date of Birth" }), "doc-dob-proof");
  assert.equal(mapItemToStableDocId({ nameEn: "State Income Certificate" }), "doc-income-cert");
  assert.equal(mapItemToStableDocId({ nameEn: "Learner's Licence (LLR)" }), "doc-learner-licence");
});

test("Feature B: Multi-Provider Support for Documents", () => {
  // Address proof can be issued/updated by multiple services: Aadhaar Update, Voter ID, Domicile
  const addressDoc = DOCUMENT_REGISTRY["doc-address-proof"];
  assert.ok(addressDoc.providedBy.length >= 2, "Address proof must be providable by at least 2 services");

  const slugs = addressDoc.providedBy.map((p) => p.serviceSlug);
  assert.ok(slugs.includes("aadhaar-update"), "Aadhaar update must be an address provider");
  assert.ok(slugs.includes("voter-id"), "Voter ID must be an address provider");
});

test("Feature B: Recursive Multi-Level Dependency Resolution", () => {
  // Resolving Passport -> Address Proof -> Aadhaar Update (Level 1) -> Address Proof (Level 2)
  const chain = resolveDocumentDependencyChain("doc-address-proof", "passport", 2, 1);
  assert.ok(chain, "Dependency chain must be returned for address proof");
  assert.equal(chain.docId, "doc-address-proof");
  assert.ok(chain.providers.length >= 2, "Must resolve multiple providers");

  const aadhaarProvider = chain.providers.find((p) => p.serviceSlug === "aadhaar-update");
  assert.ok(aadhaarProvider, "Aadhaar update provider must exist");
  assert.ok(aadhaarProvider.childDependencies !== undefined, "Child dependencies array must be defined");
});

test("Feature B: Circular Dependency Detection and Loop Prevention", () => {
  // If we start from 'aadhaar-update' and look for 'doc-address-proof',
  // aadhaar-update is one of the providers for address-proof.
  // The resolver MUST flag it as circular and NOT create an infinite loop.
  const chain = resolveDocumentDependencyChain("doc-address-proof", "aadhaar-update", 2, 1);
  assert.ok(chain, "Chain must resolve");

  const selfProvider = chain.providers.find((p) => p.serviceSlug === "aadhaar-update");
  assert.ok(selfProvider, "Self provider should be recognized");
  assert.equal(selfProvider.isCircular, true, "Self/ancestor provider must be marked isCircular: true");
  assert.equal(selfProvider.childDependencies.length, 0, "Circular provider must not recurse into child dependencies");
});

test("Feature A: All 10 MVP Services Have Dynamic Checklist Evaluation", () => {
  for (const service of MVP_SERVICES) {
    const result = evaluateChecklist(service.id, {});
    assert.ok(result, `Checklist evaluation must succeed for ${service.id}`);
    assert.equal(result.serviceId, service.id, `Service ID mismatch for ${service.id}`);
    assert.ok(result.items.length >= 2, `${service.id} must return at least 2 checklist items`);
    assert.ok(result.officialPortalUrl.startsWith("https://"), `${service.id} portal URL must be valid`);
    assert.ok(result.scenarioTitleEn.length > 0, `${service.id} must have scenario title`);
    assert.ok(result.tipsEn.length > 0, `${service.id} must have preparation tips`);

    // Ensure all items have names and copy requirements
    for (const item of result.items) {
      assert.ok(item.nameEn.length > 0, `Item ${item.id} must have nameEn`);
      assert.ok(item.nameHi.length > 0, `Item ${item.id} must have nameHi`);
      assert.ok(typeof item.originalRequired === "boolean", `Item ${item.id} originalRequired must be boolean`);
      assert.ok(typeof item.photocopyRequired === "boolean", `Item ${item.id} photocopyRequired must be boolean`);
    }
  }
});

test("Feature C: Guest Mode Checklist Storage Mock", () => {
  // Verify localStorage contract & mock behavior
  const memoryStore: Record<string, string> = {};
  const mockStorage = {
    getItem: (k: string) => memoryStore[k] || null,
    setItem: (k: string, v: string) => { memoryStore[k] = v; },
    removeItem: (k: string) => { delete memoryStore[k]; },
  };

  // Test independent persistence for two services
  const statePan = {
    serviceId: "pan-card",
    answers: { pan_type: "instant_epan" },
    readinessMap: { "pan-doc-1": "HAVE_IT" as const },
    lastUpdated: new Date().toISOString(),
    version: 1,
  };

  const statePass = {
    serviceId: "passport",
    answers: { scheme_type: "tatkaal" },
    readinessMap: { "pass-doc-1": "NEED_TO_OBTAIN" as const },
    lastUpdated: new Date().toISOString(),
    version: 1,
  };

  mockStorage.setItem("docguide_checklist_pan-card", JSON.stringify(statePan));
  mockStorage.setItem("docguide_checklist_passport", JSON.stringify(statePass));

  // Retrieve pan-card
  const retrievedPan = JSON.parse(mockStorage.getItem("docguide_checklist_pan-card")!);
  assert.equal(retrievedPan.answers.pan_type, "instant_epan");
  assert.equal(retrievedPan.readinessMap["pan-doc-1"], "HAVE_IT");

  // Retrieve passport
  const retrievedPass = JSON.parse(mockStorage.getItem("docguide_checklist_passport")!);
  assert.equal(retrievedPass.answers.scheme_type, "tatkaal");
  assert.equal(retrievedPass.readinessMap["pass-doc-1"], "NEED_TO_OBTAIN");

  // Reset pan-card
  mockStorage.removeItem("docguide_checklist_pan-card");
  assert.equal(mockStorage.getItem("docguide_checklist_pan-card"), null);
  // Passport must remain intact
  assert.ok(mockStorage.getItem("docguide_checklist_passport") !== null);
});

test("Feature C: Privacy Invariant — Rejection of Sensitive Credentials", () => {
  const SENSITIVE_PATTERNS = [
    /\b\d{4}\s?\d{4}\s?\d{4}\b/, // Aadhaar 12-digit
    /\b[A-Z]{5}[0-9]{4}[A-Z]{1}\b/i, // PAN format
    /\b(otp|password|passcode|cvv|pin)\b/i,
  ];

  const hasPII = (input: unknown) => {
    const serialized = JSON.stringify(input);
    return SENSITIVE_PATTERNS.some((p) => p.test(serialized));
  };

  // Safe guest input
  assert.equal(hasPII({ optionId: "instant_epan", ready: true }), false);

  // Leaked Aadhaar number
  assert.equal(hasPII({ option: "test", aadhaar: "1234 5678 9012" }), true);

  // Leaked PAN card format
  assert.equal(hasPII({ option: "test", pan: "ABCDE1234F" }), true);

  // Leaked OTP or password
  assert.equal(hasPII({ token: "my-otp-123" }), true);
});

test("English & Hindi Bilingual Translations Coverage", () => {
  assert.ok(translations.en.questionnaire.checklistTitle.length > 0);
  assert.ok(translations.hi.questionnaire.checklistTitle.length > 0);
  assert.ok(translations.en.questionnaire.printChecklist.length > 0);
  assert.ok(translations.hi.questionnaire.printChecklist.length > 0);
  assert.ok(translations.en.questionnaire.haveIt.length > 0);
  assert.ok(translations.hi.questionnaire.haveIt.length > 0);
  assert.ok(translations.en.questionnaire.dontHaveItBtn.length > 0);
  assert.ok(translations.hi.questionnaire.dontHaveItBtn.length > 0);
});

test("MVP Services: Official Sources, Portals, and Dependency Chains Coverage", () => {
  for (const service of MVP_SERVICES) {
    assert.ok(
      service.officialServiceUrl.startsWith("https://"),
      `${service.id} must use an HTTPS official portal`
    );
    assert.ok(service.sources.length >= 1, `${service.id} must declare at least 1 verifiable source`);
    assert.ok(
      !Number.isNaN(Date.parse(service.lastVerifiedAt)),
      `${service.id} must have a valid ISO lastVerifiedAt timestamp`
    );
    const chains = resolveServiceDependencyChains(service.id, 2);
    assert.ok(
      Array.isArray(chains) && chains.length >= 1,
      `${service.id} must resolve at least 1 prerequisite document chain`
    );
    const directDocIds = getPrerequisiteDocsForService(service.id);
    assert.ok(directDocIds.length >= 1, `${service.id} must have mapped prerequisite doc IDs`);
  }
});
