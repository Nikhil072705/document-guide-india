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

test("PAN Card Accuracy Audit: Form 93, Minor vs Instant e-PAN, and Channel Fees", () => {
  const panService = MVP_SERVICES.find((s) => s.id === "pan-card");
  assert.ok(panService, "pan-card service must exist");
  assert.equal(panService.lastVerifiedAt, "2026-12-15T00:00:00Z");
  assert.ok(panService.fees.feeDisplayEn && panService.fees.feeBreakdown && panService.fees.feeBreakdown.length >= 4);

  // Instant e-PAN: adult-only, ₹0
  const instantRes = evaluateChecklist("pan-card", { pan_type: "instant_epan", aadhaar_linked: "yes_linked" });
  assert.equal(instantRes.governmentFee, 0);
  assert.ok(instantRes.tipsEn.some((t) => t.toLowerCase().includes("not available to minors")));

  // Minor PAN: separated via Form 93 Representative Assessee, non-zero fee
  const minorRes = evaluateChecklist("pan-card", { pan_type: "minor_pan", aadhaar_linked: "not_linked" });
  assert.equal(minorRes.governmentFee, 107);
  assert.ok(minorRes.scenarioTitleEn.includes("Form 93"));
  assert.ok(minorRes.items.some((i) => i.nameEn.includes("Guardian")));

  // Paperless vs Physical Form 93
  const paperlessRes = evaluateChecklist("pan-card", { pan_type: "physical_pan", aadhaar_linked: "yes_linked" });
  assert.equal(paperlessRes.governmentFee, 101);
  const physicalRes = evaluateChecklist("pan-card", { pan_type: "physical_pan", aadhaar_linked: "not_linked" });
  assert.equal(physicalRes.governmentFee, 107);

  // Reprint vs Correction (CR-01)
  const reprintRes = evaluateChecklist("pan-card", { pan_type: "reprint_only", aadhaar_linked: "yes_linked" });
  assert.equal(reprintRes.governmentFee, 50);
  const correctionRes = evaluateChecklist("pan-card", { pan_type: "correction_pan", aadhaar_linked: "yes_linked" });
  assert.equal(correctionRes.governmentFee, 101);
  assert.ok(correctionRes.scenarioTitleEn.includes("CR-01"));
});

test("Complete 10-Service Accuracy Audit Invariants", () => {
  // 1. Passport: July 2026 G.S.R. 516(E) fees & Oct 2023 DOB rule (Aadhaar not standalone DOB proof)
  const passAdult = evaluateChecklist("passport", { passport_type: "fresh", applicant_category: "adult_36", scheme_type: "normal" });
  assert.equal(passAdult.governmentFee, 2500);
  const passTatkaal = evaluateChecklist("passport", { passport_type: "fresh", applicant_category: "adult_60", scheme_type: "tatkaal" });
  assert.equal(passTatkaal.governmentFee, 6000);
  const passMinor = evaluateChecklist("passport", { passport_type: "fresh", applicant_category: "minor_36", scheme_type: "normal" });
  assert.equal(passMinor.governmentFee, 1750);
  const dobItem = passAdult.items.find((i) => i.id === "pass-doc-2");
  assert.ok(dobItem && dobItem.descriptionEn.includes("1 Oct 2023"));
  assert.ok(!dobItem.alternativesEn.some((a) => a === "Aadhaar Card"));

  // 2. Aadhaar: UIDAI ₹0 / ₹75 / ₹125 fee structure
  assert.equal(evaluateChecklist("aadhaar-update", { update_field: "doc_update" }).governmentFee, 0);
  assert.equal(evaluateChecklist("aadhaar-update", { update_field: "biometrics_child" }).governmentFee, 0);
  assert.equal(evaluateChecklist("aadhaar-update", { update_field: "address_only" }).governmentFee, 75);
  assert.equal(evaluateChecklist("aadhaar-update", { update_field: "biometrics_adult" }).governmentFee, 125);
  const addrDoc = DOCUMENT_REGISTRY["doc-address-proof"];
  const aadhAddrProv = addrDoc.providedBy.find((p) => p.serviceSlug === "aadhaar-update");
  assert.ok(aadhAddrProv?.howToApplyEn.includes("14 June 2027"));

  // 3. Voter ID: Form 6, 6A, 8, ₹0, voluntary Aadhaar
  const voterNew = evaluateChecklist("voter-id", { voter_action: "form6_new" });
  assert.equal(voterNew.governmentFee, 0);
  assert.ok(evaluateChecklist("voter-id", { voter_action: "form8_shifting" }).scenarioTitleEn.includes("Form 8"));
  assert.ok(evaluateChecklist("voter-id", { voter_action: "form6a_overseas" }).scenarioTitleEn.includes("Form 6A"));

  // 4. Driving Licence: CMVR Rule 32 central fees + Form 1A for age 40+/transport
  const dlLL = evaluateChecklist("driving-licence", { dl_stage: "learner_llr", dl_age_category: "age_40_or_transport" });
  assert.equal(dlLL.governmentFee, 200);
  assert.ok(dlLL.items.some((i) => i.nameEn.includes("Form 1A")));
  assert.equal(evaluateChecklist("driving-licence", { dl_stage: "permanent_dl" }).governmentFee, 500);

  // 5. Birth Certificate: 21d free vs delayed & abroad separation, non-misleading feeDisplayEn
  const birth21 = evaluateChecklist("birth-certificate", { birth_place: "hospital", birth_delay: "within_21_days" });
  assert.ok(birth21.feeDisplayEn?.includes("21 days"));
  const birthLate = evaluateChecklist("birth-certificate", { birth_place: "home", birth_delay: "delayed_after_year" });
  assert.ok(birthLate.items.some((i) => i.nameEn.includes("Magistrate")));

  // 6. State-varying certificates must never display ₹0 Free unconditionally
  for (const slug of ["income-certificate", "domicile-certificate", "caste-certificate"]) {
    const res = evaluateChecklist(slug, {});
    assert.ok(res.feeDisplayEn && res.feeDisplayEn.includes("Varies by State"), `${slug} must display State variance`);
  }

  // 7. Character Certificate separates Domestic CCTNS (varies) vs Foreign Visa PCC (₹500)
  const pccDom = evaluateChecklist("character-certificate", { pcc_purpose: "employment" });
  assert.ok(pccDom.feeDisplayEn?.includes("Varies by State Police"));
  const pccVisa = evaluateChecklist("character-certificate", { pcc_purpose: "visa_emigration" });
  assert.equal(pccVisa.governmentFee, 500);

  // 8. Dependency chain prevents self-service recommendations
  assert.equal(DOCUMENT_REGISTRY["doc-learner-licence"].providedBy.length, 0);
  assert.equal(DOCUMENT_REGISTRY["doc-paternal-caste-record"].providedBy.length, 0);
});
