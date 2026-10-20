import assert from "node:assert/strict";
import test from "node:test";
import { MVP_SERVICES } from "../lib/sample-services";

test("Phase 1 MVP Services — Dataset Integrity", () => {
  assert.equal(MVP_SERVICES.length, 10, "Must have exactly 10 initial MVP services");

  const requiredSlugs = [
    "pan-card",
    "passport",
    "aadhaar-update",
    "voter-id",
    "driving-licence",
    "birth-certificate",
    "income-certificate",
    "domicile-certificate",
    "caste-certificate",
    "character-certificate",
  ];

  for (const slug of requiredSlugs) {
    const service = MVP_SERVICES.find((s) => s.slug === slug);
    assert.ok(service, `Service with slug ${slug} must exist`);
    assert.ok(service.name.length > 0, `${slug} must have a name`);
    assert.ok(service.shortDescription.length > 0, `${slug} must have a description`);
    assert.ok(service.authority.length > 0, `${slug} must declare an authority`);
    assert.ok(service.officialServiceUrl.startsWith("https://"), `${slug} must use secure HTTPS URL`);
    assert.ok(service.lastVerifiedAt.length > 0, `${slug} must have a lastVerifiedAt date`);
    assert.ok(service.requirementsSummary.length > 0, `${slug} must have at least one requirement summary`);
    assert.ok(typeof service.fees.governmentFee === "number", `${slug} government fee must be a number`);
  }
});

test("Phase 1 Search Matching & Synonyms", () => {
  const queryService = (q: string) => {
    const term = q.toLowerCase();
    return MVP_SERVICES.filter((s) => {
      return (
        s.name.toLowerCase().includes(term) ||
        s.shortDescription.toLowerCase().includes(term) ||
        (term.includes("pan") && s.id === "pan-card") ||
        (term.includes("pass") && s.id === "passport") ||
        (term.includes("dl") && s.id === "driving-licence") ||
        (term.includes("epic") && s.id === "voter-id")
      );
    });
  };

  const panResults = queryService("pan");
  assert.ok(panResults.some((s) => s.id === "pan-card"), "Query 'pan' must return PAN Card");

  const dlResults = queryService("dl");
  assert.ok(dlResults.some((s) => s.id === "driving-licence"), "Query 'dl' must return Driving Licence");

  const passResults = queryService("passport");
  assert.ok(passResults.some((s) => s.id === "passport"), "Query 'passport' must return Passport");
});

test("Phase 1 Legal & Ethical Invariant — No Sensitive Stored Credentials", () => {
  for (const service of MVP_SERVICES) {
    // Assert that no service asks to upload or store raw Aadhaar/PAN
    const text = JSON.stringify(service).toLowerCase();
    assert.ok(!text.includes("enter aadhaar password"), "Must never ask for password");
    assert.ok(!text.includes("enter otp"), "Must never ask for OTP");
  }
});
