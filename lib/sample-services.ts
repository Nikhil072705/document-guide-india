import { ServiceItem } from "@/types";

export const MVP_SERVICES: ServiceItem[] = [
  {
    id: "pan-card",
    slug: "pan-card",
    name: "PAN Card",
    shortDescription: "Permanent Account Number for taxation, financial transactions, and identity.",
    detailedDescription:
      "Apply for a new PAN using Form No. 93 (effective 1 April 2026 for individual Indian citizens), Instant e-PAN (adults 18+ only via Aadhaar e-KYC), minor PAN via a parent/guardian, updates/corrections (Form PAN CR-01), or physical card reprint.",
    category: "identity",
    authority: "Income Tax Department, Ministry of Finance (via Protean / UTIITSL)",
    scope: "CENTRAL",
    officialServiceUrl: "https://www.incometax.gov.in/iec/foportal/",
    officialInformationUrl: "https://onlineservices.proteantech.in/paam/endUserRegisterContact.html",
    lastVerifiedAt: "2026-12-15T00:00:00Z",
    nextReviewDate: "2027-03-15T00:00:00Z",
    verificationStatus: "VERIFIED_RECENTLY",
    processingTimeNote:
      "Instant e-PAN (adults 18+): indicative ~10 mins after OTP. Physical Form 93 / CR-01: indicative ~15–20 working days dispatch (subject to verification; not guaranteed).",
    trackingAvailable: true,
    deliveryMethod: "Digital PDF download (e-PAN) and Speed Post / Courier (Physical card)",
    fees: {
      governmentFee: 0,
      feeDisplayEn: "₹0 (Instant e-PAN) • ₹50 – ₹107 (India) • ₹959 – ₹1,017 (Abroad)",
      feeDisplayHi: "₹0 (तत्काल ई-पैन) • ₹50 – ₹107 (भारत) • ₹959 – ₹1,017 (विदेश)",
      serviceFee: 0,
      paymentMethod:
        "Free on incometax.gov.in (Instant e-PAN); UPI, Net Banking, Debit/Credit Card on Protean or UTIITSL",
      additionalChargesNote:
        "No single universal fee applies: charges depend on portal, paperless vs physical submission, 18% GST, card vs e-PAN-only, and Indian vs foreign dispatch.",
      feeBreakdown: [
        {
          channelEn: "Income Tax e-Filing Portal (incometax.gov.in)",
          channelHi: "आयकर ई-फाइलिंग पोर्टल (incometax.gov.in)",
          modeEn: "Instant e-PAN (Adults 18+ only, first-time applicant, Aadhaar OTP + DigiLocker DoB)",
          modeHi: "तत्काल ई-पैन (केवल 18+ वयस्क नए आवेदक, आधार OTP + डिजिलॉकर जन्मतिथि)",
          baseFee: 0,
          gstNoteEn: "No GST",
          gstNoteHi: "कोई GST नहीं",
          totalFeeEn: "₹0 (Free, digital PDF only)",
          totalFeeHi: "₹0 (निःशुल्क, केवल डिजिटल PDF)",
        },
        {
          channelEn: "Protean / UTIITSL — Indian Address (Paperless Online)",
          channelHi: "Protean / UTIITSL — भारतीय पता (पेपरलेस ऑनलाइन)",
          modeEn: "New Form 93 / Correction (PAN CR-01) via Aadhaar e-KYC & e-Sign — Physical + e-PAN",
          modeHi: "नया फॉर्म 93 / सुधार (PAN CR-01) आधार ई-केवाईसी व ई-साइन द्वारा — भौतिक + ई-पैन",
          gstNoteEn: "Includes 18% GST (e-PAN only: ₹66)",
          gstNoteHi: "18% GST सहित (केवल ई-पैन: ₹66)",
          totalFeeEn: "₹101 (e-PAN only: ₹66)",
          totalFeeHi: "₹101 (केवल ई-पैन: ₹66)",
        },
        {
          channelEn: "Protean / UTIITSL — Indian Address (Physical Docs / PAN Center)",
          channelHi: "Protean / UTIITSL — भारतीय पता (भौतिक दस्तावेज़ / पैन केंद्र)",
          modeEn: "New Form 93 / Minor via Guardian / Correction (PAN CR-01) — Physical + e-PAN",
          modeHi: "नया फॉर्म 93 / नाबालिग (अभिभावक द्वारा) / सुधार (PAN CR-01) — भौतिक + ई-पैन",
          baseFee: 91,
          gstNoteEn: "Base ₹91 + 18% GST (e-PAN only: ₹72)",
          gstNoteHi: "मूल शुल्क ₹91 + 18% GST (केवल ई-पैन: ₹72)",
          totalFeeEn: "₹107 (e-PAN only: ₹72)",
          totalFeeHi: "₹107 (केवल ई-पैन: ₹72)",
        },
        {
          channelEn: "Protean / UTIITSL — Indian Address (Reprint Only)",
          channelHi: "Protean / UTIITSL — भारतीय पता (केवल पुनर्मुद्रण / Reprint)",
          modeEn: "Duplicate physical card with NO changes to existing PAN data",
          modeHi: "मौजूदा पैन विवरण में बिना किसी बदलाव के डुप्लीकेट भौतिक कार्ड",
          gstNoteEn: "Includes applicable GST",
          gstNoteHi: "लागू GST सहित",
          totalFeeEn: "₹50",
          totalFeeHi: "₹50",
        },
        {
          channelEn: "Protean / UTIITSL — Foreign Communication Address",
          channelHi: "Protean / UTIITSL — विदेशी संचार पता",
          modeEn: "International courier dispatch for New/Correction (or Reprint only)",
          modeHi: "नया / सुधार (या केवल पुनर्मुद्रण) हेतु अंतर्राष्ट्रीय कूरियर वितरण",
          baseFee: 862,
          gstNoteEn: "New/Correction: ₹862 base + 18% GST (₹1,011 paperless)",
          gstNoteHi: "नया/सुधार: ₹862 मूल + 18% GST (₹1,011 पेपरलेस)",
          totalFeeEn: "₹1,017 (Reprint only: ₹959)",
          totalFeeHi: "₹1,017 (केवल पुनर्मुद्रण: ₹959)",
        },
      ],
      lastVerifiedAt: "2026-12-15T00:00:00Z",
    },
    sources: [
      {
        sourceId: "src-pan-1",
        sourceUrl: "https://www.incometax.gov.in/iec/foportal/",
        sourceTitle: "Instant e-PAN Service Eligibility & User Manual",
        sourceAuthority: "Income Tax Department (e-Filing Portal)",
        supportedInfo: "Instant e-PAN adult-only (18+) eligibility, Sec. 303 exclusion, Aadhaar OTP + DigiLocker DoB rules, ₹0 fee",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "GOVERNMENT_PORTAL",
      },
      {
        sourceId: "src-pan-2",
        sourceUrl: "https://www.incometaxindia.gov.in",
        sourceTitle: "Income-tax Act, 2025 (Sec. 262) & Income-tax Rules, 2026 (Rule 158: Forms 93–96, PAN CR-01/CR-02)",
        sourceAuthority: "Central Board of Direct Taxes (CBDT)",
        supportedInfo: "Form 93 (individual Indian citizens), Forms 94–96 (other categories), PAN CR-01/02 effective 1 April 2026, base ₹91/₹862 fee",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "OFFICIAL_NOTIFICATION",
      },
      {
        sourceId: "src-pan-3",
        sourceUrl: "https://onlineservices.proteantech.in/paam/endUserRegisterContact.html",
        sourceTitle: "Protean & UTIITSL PAN Application, Correction & Reprint Fee Schedule",
        sourceAuthority: "Protean eGov Technologies / UTIITSL (ITD Authorized)",
        supportedInfo: "Channel-wise GST fees (₹101/₹107/₹66/₹72/₹50/₹959/₹1,011/₹1,017) & minor guardian procedure",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "GOVERNMENT_PORTAL",
      },
    ],
    commonMistakes: [
      "Attempting Instant e-PAN for a minor (minors are ineligible; parent/guardian must file Form 93 Part E on Protean or UTIITSL)",
      "Using Form 93 or legacy Form 49A for PAN updates instead of Form PAN CR-01 (or using Reprint when details changed)",
      "Aadhaar not linked to an active mobile number (blocks 15-min OTP) or missing DigiLocker DoB consent for Instant e-PAN",
      "Name or date-of-birth mismatch across Aadhaar, Birth Certificate / 10th Marksheet, and Representative Assessee records",
    ],
    requirementsSummary: [
      "For Instant e-PAN (18+ only): Valid Aadhaar with active mobile OTP + DigiLocker DoB access",
      "For Form 93 (Regular/Minor): Proof of Identity (PoI), Proof of Address (PoA) & Proof of Date of Birth (PoDoB) per Rule 158",
      "For Minors: Guardian's PoI & PoA as Representative Assessee (Form 93 Part E) + minor's DoB proof",
      "For Corrections/Reprint: Existing PAN details + Form PAN CR-01 with supporting change proof (or Reprint without changes)",
    ],
    eligibility: {
      minAge: 0,
      citizenship:
        "Indian Citizen (Form 93); Non-individual Indian entities use Form 94; Foreign individuals/entities use Forms 95/96",
      residency: "Resident Indian (for Instant e-PAN); Resident or NRI/RNOR (for Form 93)",
      conditions: [
        "Instant e-PAN (₹0 on incometax.gov.in): Strictly restricted to adult individuals (18+ years; must NOT be a minor on application date) who have never been allotted a PAN, have Aadhaar linked to an active mobile, and are not a Representative Assessee under Sec. 303 of the Income-tax Act, 2025.",
        "Minors (under 18): Ineligible for Instant e-PAN. Parent or legal guardian applies via Protean or UTIITSL using Form No. 93 (Part E Representative Assessee). Minor's photo is not printed on the card.",
        "Existing PAN holders must not apply for a second PAN; use Form PAN CR-01 (individuals) or CR-02 (entities) for updates, or request a Reprint if details are unchanged.",
      ],
    },
    processSteps: [
      {
        stepNumber: 1,
        title: "Select the Eligible Portal & Channel",
        description:
          "Eligible adults (18+) seeking a free digital PAN only use Instant e-PAN on incometax.gov.in (₹0). Minors, physical card applicants, and correction/reprint requests use Protean (onlineservices.proteantech.in) or UTIITSL (pan.utiitsl.com).",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "5 minutes",
      },
      {
        stepNumber: 2,
        title: "Complete Form No. 93 (New Individual PAN) or Form PAN CR-01 (Correction)",
        description:
          "Effective 1 April 2026 under Rule 158, use Form 93 (Part E for minor's Representative Assessee) for fresh PAN allotment to individual Indian citizens, Forms 94–96 for entities/non-citizens, or Form PAN CR-01 for individual updates.",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "15 minutes",
      },
      {
        stepNumber: 3,
        title: "Authenticate & Pay Applicable Fee (incl. 18% GST)",
        description:
          "Use Aadhaar OTP + DigiLocker (₹0 on e-Filing; ₹101 paperless Physical+e-PAN or ₹66 e-PAN-only on Protean/UTIITSL) or submit physical documents (₹107 Physical+e-PAN / ₹72 e-PAN-only; ₹50 Indian reprint; ₹959–₹1,017 abroad).",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "5–10 minutes",
      },
      {
        stepNumber: 4,
        title: "Download e-PAN / Track Physical Dispatch",
        description:
          "Instant e-PAN is typically generated shortly after verification (indicatively ~10 minutes, not guaranteed). Physical cards via Protean/UTIITSL are tracked via acknowledgment number (indicatively ~15–20 working days).",
        isOnline: false,
        appointmentRequired: false,
        estimatedTime: "Indicative: ~10 mins (e-PAN) / ~15–20 working days (Physical)",
      },
    ],
    faqs: [
      {
        questionEn: "Can a minor apply for Instant e-PAN or a regular PAN card?",
        questionHi: "क्या नाबालिग तत्काल ई-पैन या नियमित पैन कार्ड के लिए आवेदन कर सकता है?",
        answerEn:
          "Minors (under 18) are NOT eligible for free Instant e-PAN on incometax.gov.in. A parent or legal guardian must apply on their behalf using Form No. 93 (Part E: Representative Assessee) on Protean or UTIITSL. The minor's photograph is not printed on the card; after turning 18, submit Form PAN CR-01 to add their photo and personal signature.",
        answerHi:
          "नाबालिग (18 वर्ष से कम) incometax.gov.in पर निःशुल्क तत्काल ई-पैन के पात्र नहीं हैं। माता-पिता या कानूनी अभिभावक Protean या UTIITSL पर फॉर्म 93 (भाग E: प्रतिनिधि करदाता) से आवेदन कर सकते हैं। कार्ड पर बच्चे की फोटो नहीं छपती; 18 वर्ष के बाद PAN CR-01 से फोटो व हस्ताक्षर अपडेट कराएं।",
      },
      {
        questionEn: "Which forms replaced Form 49A / 49AA from 1 April 2026?",
        questionHi: "1 अप्रैल 2026 से पुराने फॉर्म 49A / 49AA की जगह कौन से फॉर्म लागू हुए हैं?",
        answerEn:
          "Under Rule 158 of the Income-tax Rules, 2026 (effective 1 April 2026), Form No. 93 applies to new PAN allotment for individual Indian citizens, Form 94 to non-individual Indian entities, and Forms 95/96 to foreign individuals/entities. Individual corrections use Form PAN CR-01 (entities: CR-02).",
        answerHi:
          "1 अप्रैल 2026 से नियम 158 (आयकर नियम, 2026) के तहत व्यक्तिगत भारतीय नागरिकों के नए पैन के लिए फॉर्म 93, गैर-व्यक्तिगत भारतीय संस्थाओं के लिए फॉर्म 94 और विदेशी आवेदकों के लिए फॉर्म 95/96 लागू हैं। व्यक्तिगत सुधार हेतु फॉर्म PAN CR-01 उपयोग होता है।",
      },
      {
        questionEn: "Why are there multiple PAN fees (₹0, ₹50, ₹66, ₹72, ₹101, ₹107, ₹1,017)?",
        questionHi: "पैन कार्ड के अलग-अलग शुल्क (₹0, ₹50, ₹66, ₹72, ₹101, ₹107, ₹1,017) क्यों हैं?",
        answerEn:
          "Instant e-PAN on incometax.gov.in is ₹0 for eligible adult first-time applicants. On Protean/UTIITSL for an Indian address, paperless New/Correction requests cost ₹101 (e-PAN only: ₹66), physical document mode costs ₹107 (₹91 base + 18% GST; e-PAN only: ₹72), and a pure Reprint with zero changes costs ₹50. Foreign dispatch costs ₹1,011–₹1,017 (Reprint: ₹959).",
        answerHi:
          "पात्र वयस्क नए आवेदकों के लिए incometax.gov.in पर तत्काल ई-पैन ₹0 है। भारतीय पते के लिए Protean/UTIITSL पर पेपरलेस नया/सुधार आवेदन ₹101 (केवल ई-पैन ₹66), भौतिक मोड ₹107 (₹91 मूल + 18% GST; केवल ई-पैन ₹72) और बिना बदलाव के रीप्रिंट ₹50 है। विदेशी पता वितरण ₹1,011–₹1,017 (रीप्रिंट ₹959) है।",
      },
      {
        questionEn: "Is e-PAN legally valid without a plastic card?",
        questionHi: "क्या डिजिटल ई-पैन बिना प्लास्टिक कार्ड के कानूनी रूप से मान्य है?",
        answerEn:
          "Yes. Under Section 262 of the Income-tax Act, 2025 (replacing Section 139A of the 1961 Act), a digitally signed e-PAN issued by the Income Tax Department is legally valid across banks, KYC, and tax filings.",
        answerHi:
          "हाँ। आयकर अधिनियम, 2025 की धारा 262 (पूर्व धारा 139A) के तहत डिजिटल हस्ताक्षरित ई-पैन बैंकिंग, केवाईसी और टैक्स फाइलिंग में कानूनी रूप से मान्य है।",
      },
    ],
    dependencyLinks: [
      {
        documentName: "Aadhaar Card",
        serviceSlug: "aadhaar-update",
        serviceName: "Aadhaar Enrolment & Update",
        reason: "Correct your name, date of birth, or link your active mobile on Aadhaar before using Instant e-PAN or paperless e-KYC.",
      },
      {
        documentName: "Proof of Date of Birth",
        serviceSlug: "birth-certificate",
        serviceName: "Birth Certificate",
        reason: "Minors and applicants without a 10th marksheet or valid DoB record can obtain an official Birth Certificate as PoDoB.",
      },
    ],
  },

  {
    id: "passport",
    slug: "passport",
    name: "Indian Passport",
    shortDescription: "Official travel document and proof of citizenship issued by Ministry of External Affairs.",
    detailedDescription:
      "Apply for a Fresh Passport or Re-issue (36-page or 60-page booklet) under Normal or Tatkaal scheme via Passport Seva Kendra (PSK / POPSK) under the Passports (Amendment) Rules, 2026.",
    category: "travel",
    authority: "Ministry of External Affairs (CPV Division / Passport Seva)",
    scope: "CENTRAL",
    officialServiceUrl: "https://www.passportindia.gov.in",
    officialInformationUrl: "https://www.passportindia.gov.in/AppOnlineProject/fee/feeCalculator",
    lastVerifiedAt: "2026-12-15T00:00:00Z",
    nextReviewDate: "2027-03-15T00:00:00Z",
    verificationStatus: "VERIFIED_RECENTLY",
    processingTimeNote:
      "Indicative (varies by RPO & verification): Post-PV / Tatkaal ~1–3 working days; Pre-PV dispatched ~3 working days after clear police report (often ~15–30+ working days overall).",
    trackingAvailable: true,
    deliveryMethod: "Speed Post to applicant's registered present address",
    fees: {
      governmentFee: 2500,
      feeDisplayEn: "₹1,750 – ₹3,500 (Normal) • +₹2,500 (Tatkaal)",
      feeDisplayHi: "₹1,750 – ₹3,500 (सामान्य) • +₹2,500 (तत्काल)",
      serviceFee: 0,
      paymentMethod: "Mandatory online payment on Passport Seva Portal prior to booking PSK/POPSK slot (non-refundable)",
      additionalChargesNote:
        "Revised w.e.f. 1 July 2026 (G.S.R. 516(E)): Adult 36p ₹2,500 / 60p ₹3,500; Minor (<18, 36p) ₹1,750; Tatkaal surcharge +₹2,500; Lost/Damaged 36p ₹5,000 / 60p ₹6,000. 10% fresh-app discount for age ≤8 and >60.",
      feeBreakdown: [
        {
          channelEn: "Fresh / Re-issue — Adult (10 yrs, 36 Pages)",
          channelHi: "नया / पुनर्निर्गम — वयस्क (10 वर्ष, 36 पृष्ठ)",
          modeEn: "Adults 18+ (and minors aged 15–18 opting for 10-yr validity)",
          modeHi: "18+ वयस्क (और 10-वर्ष वैधता चुनने वाले 15–18 वर्ष के नाबालिग)",
          gstNoteEn: "Tatkaal adds +₹2,500",
          gstNoteHi: "तत्काल हेतु +₹2,500 अतिरिक्त",
          totalFeeEn: "₹2,500 (Normal) / ₹5,000 (Tatkaal)",
          totalFeeHi: "₹2,500 (सामान्य) / ₹5,000 (तत्काल)",
        },
        {
          channelEn: "Fresh / Re-issue — Adult Jumbo (10 yrs, 60 Pages)",
          channelHi: "नया / पुनर्निर्गम — वयस्क जम्बो (10 वर्ष, 60 पृष्ठ)",
          modeEn: "Frequent travellers opting for 60-page booklet",
          modeHi: "अधिक यात्रा करने वालों हेतु 60-पृष्ठ पुस्तिका",
          gstNoteEn: "Tatkaal adds +₹2,500",
          gstNoteHi: "तत्काल हेतु +₹2,500 अतिरिक्त",
          totalFeeEn: "₹3,500 (Normal) / ₹6,000 (Tatkaal)",
          totalFeeHi: "₹3,500 (सामान्य) / ₹6,000 (तत्काल)",
        },
        {
          channelEn: "Fresh / Re-issue — Minor (<18 yrs, 5-yr / till 18, 36 Pages)",
          channelHi: "नया / पुनर्निर्गम — नाबालिग (<18 वर्ष, 5 वर्ष / 18 तक, 36 पृष्ठ)",
          modeEn: "10% discount on basic fee for fresh minor apps aged ≤8 yrs (and seniors >60)",
          modeHi: "≤8 वर्ष के नाबालिग (व >60 वरिष्ठ नागरिकों) के नए आवेदन पर मूल शुल्क में 10% छूट",
          gstNoteEn: "Tatkaal adds +₹2,500",
          gstNoteHi: "तत्काल हेतु +₹2,500 अतिरिक्त",
          totalFeeEn: "₹1,750 (Normal) / ₹4,250 (Tatkaal)",
          totalFeeHi: "₹1,750 (सामान्य) / ₹4,250 (तत्काल)",
        },
        {
          channelEn: "Lost / Damaged / Stolen Replacement (Adult)",
          channelHi: "खोए / क्षतिग्रस्त / चोरी पासपोर्ट का प्रतिस्थापन (वयस्क)",
          modeEn: "36-page or 60-page replacement booklet",
          modeHi: "36-पृष्ठ या 60-पृष्ठ प्रतिस्थापन पुस्तिका",
          gstNoteEn: "Tatkaal adds +₹2,500",
          gstNoteHi: "तत्काल हेतु +₹2,500 अतिरिक्त",
          totalFeeEn: "₹5,000–₹6,000 (Normal) / ₹7,500–₹8,500 (Tatkaal)",
          totalFeeHi: "₹5,000–₹6,000 (सामान्य) / ₹7,500–₹8,500 (तत्काल)",
        },
      ],
      lastVerifiedAt: "2026-12-15T00:00:00Z",
    },
    sources: [
      {
        sourceId: "src-pass-1",
        sourceUrl: "https://www.passportindia.gov.in/AppOnlineProject/fee/feeCalculator",
        sourceTitle: "Passport Seva Fee Structure & Interactive Fee Calculator",
        sourceAuthority: "CPV Division, Ministry of External Affairs",
        supportedInfo: "36p/60p Normal, Minor, Tatkaal (+₹2,500), Lost/Damaged fees & 10% ≤8/>60 discount",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "GOVERNMENT_PORTAL",
      },
      {
        sourceId: "src-pass-2",
        sourceUrl: "https://www.mea.gov.in",
        sourceTitle: "Passports (Amendment) Rules, 2026 — Gazette Notification G.S.R. 516(E) (w.e.f. 1 July 2026)",
        sourceAuthority: "Ministry of External Affairs",
        supportedInfo: "Revised statutory passport fee schedule effective 1 July 2026",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "OFFICIAL_NOTIFICATION",
      },
      {
        sourceId: "src-pass-3",
        sourceUrl: "https://www.passportindia.gov.in",
        sourceTitle: "Passport Seva Document Advisor, Pre/Post Police Verification & Minor Annexure C/D Guidelines",
        sourceAuthority: "CPV Division, Ministry of External Affairs",
        supportedInfo: "Pre-PV / Post-PV / No-PV rules, 1-year previous address rule, Non-ECR categories, Annexure C/D",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "GOVERNMENT_PORTAL",
      },
    ],
    commonMistakes: [
      "Omitting previous residential addresses from the past 1 year if you moved recently (must declare all residences in the preceding 1 year)",
      "Not carrying original documents and Annexure D (signed by both parents) or Annexure C for minor passport appointments",
      "Assuming a separate 'Non-ECR stamp' is affixed—passports without ECR eligibility simply omit the ECR endorsement",
      "Applying under Tatkaal when ineligible (e.g., lost/damaged cases requiring RPO verification or unresolved criminal/adverse cases)",
    ],
    requirementsSummary: [
      "Proof of Present Address (Aadhaar, Electricity/Water/Gas Bill, Bank Passbook, Registered Rent Agreement, Voter ID, etc.)",
      "Disclosure of all previous addresses resided at during the past 1 year (if shifted)",
      "Proof of Date of Birth (Birth Certificate — sole mandatory DOB proof if born on/after 1 Oct 2023; 10th Certificate, PAN, Voter ID, or Driving Licence if born before 1 Oct 2023)",
      "Non-ECR Eligibility Proof (10th Pass+, age 50+, or tax-paid ITR assessment where applicable) & Appointment Receipt",
    ],
    eligibility: {
      minAge: 0,
      citizenship: "Citizen of India by birth, descent, registration, or naturalization",
      residency:
        "Residing in India; apply from present residential address (must declare all previous addresses from the past 1 year if moved)",
      conditions: [
        "Minors (under 18): Require Annexure D signed by both parents (or Annexure C for single-parent / sole custody scenarios per Passport Seva norms). Generally no Police Verification is needed if either/both parents hold a valid passport with spouse name listed (unless 15–18 minor opts for 10-year Pre-PV passport).",
        "Police Verification may occur Pre-PV (before dispatch), Post-PV (passport dispatched first, police check follows—common for Tatkaal & eligible clean renewals/Aadhaar+PAN+VoterID+Annexure-E cases), or No-PV (eligible govt/PSU employees with Annexure-A).",
        "Must not be subject to pending criminal warrants/court bars under Section 6(2) of the Passports Act.",
      ],
    },
    processSteps: [
      {
        stepNumber: 1,
        title: "Register & Fill Online Application (Fresh / Re-issue)",
        description:
          "Register on passportindia.gov.in, select 36-page or 60-page booklet and Normal or Tatkaal scheme, enter present address plus all previous addresses from the past 1 year, and submit.",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "20–25 minutes",
      },
      {
        stepNumber: 2,
        title: "Pay Revised Fee & Book PSK / POPSK Slot",
        description:
          "Pay the non-refundable category fee online (e.g., ₹2,500 adult 36p Normal, ₹3,500 60p, ₹1,750 minor 36p; +₹2,500 for Tatkaal) and schedule an appointment.",
        isOnline: true,
        appointmentRequired: true,
        estimatedTime: "10 minutes",
      },
      {
        stepNumber: 3,
        title: "Visit PSK / POPSK Counter (Originals & Biometrics)",
        description:
          "Carry originals + self-attested copies (plus minor Annexures C/D or existing passport for re-issue). Photo & biometrics are captured digitally at the PSK.",
        isOnline: false,
        appointmentRequired: true,
        location: "Designated Passport Seva Kendra (PSK / POPSK)",
        estimatedTime: "1.5–2 hours",
      },
      {
        stepNumber: 4,
        title: "Police Verification (Pre / Post) & Speed Post Dispatch",
        description:
          "Pre-PV dispatches indicatively within ~3 working days after clear police report (~15–30+ working days total); Post-PV / Tatkaal typically dispatches within ~1–3 working days subject to RPO approval and subsequent police verification.",
        isOnline: false,
        appointmentRequired: false,
        estimatedTime: "Indicative: ~1–3 working days (Post-PV/Tatkaal) / ~15–30+ working days (Pre-PV)",
      },
    ],
    faqs: [
      {
        questionEn: "What is the current Indian passport fee after the July 2026 revision?",
        questionHi: "जुलाई 2026 संशोधन के बाद भारतीय पासपोर्ट का वर्तमान शुल्क क्या है?",
        answerEn:
          "Effective 1 July 2026 (G.S.R. 516(E)), Normal fees are ₹2,500 (Adult 36 pages), ₹3,500 (Adult 60 pages), and ₹1,750 (Minor 36 pages). Tatkaal adds ₹2,500 on top of the Normal fee (₹5,000 / ₹6,000 / ₹4,250). Fresh minor (≤8 yrs) and senior (>60 yrs) apps get a 10% basic fee discount.",
        answerHi:
          "1 जुलाई 2026 (G.S.R. 516(E)) से सामान्य शुल्क ₹2,500 (वयस्क 36 पृष्ठ), ₹3,500 (वयस्क 60 पृष्ठ) और ₹1,750 (नाबालिग 36 पृष्ठ) है। तत्काल में ₹2,500 अतिरिक्त लगते हैं। 8 वर्ष तक के बच्चे और 60+ वरिष्ठ नागरिकों को नए आवेदन पर 10% छूट मिलती है।",
      },
      {
        questionEn: "Does Police Verification always happen before passport dispatch?",
        questionHi: "क्या पुलिस सत्यापन हमेशा पासपोर्ट भेजे जाने से पहले होता है?",
        answerEn:
          "No. Depending on eligibility, Passport Seva uses Pre-Police Verification (dispatched after clear police report), Post-Police Verification (passport dispatched in ~1–3 working days after RPO approval, common for Tatkaal and clean re-issues, with police check following later), or No-PV (certain govt employees/minors with valid parental passports).",
        answerHi:
          "नहीं। पात्रता के अनुसार पासपोर्ट सेवा में प्री-पुलिस सत्यापन, पोस्ट-पुलिस सत्यापन (तत्काल या सामान्य नवीनीकरण में पासपोर्ट पहले जारी होकर बाद में पुलिस जांच), या नो-पीवी लागू होता है।",
      },
      {
        questionEn: "What if I moved to my current address less than 1 year ago?",
        questionHi: "यदि मैं अपने वर्तमान पते पर 1 वर्ष से कम समय से रह रहा हूँ तो क्या करूँ?",
        answerEn:
          "You still apply from your current residential address with valid present-address proof, and must accurately disclose all previous residential addresses where you stayed during the 1 year preceding the application.",
        answerHi:
          "आप अपने वर्तमान पते के वैध प्रमाण के साथ आवेदन कर सकते हैं, लेकिन आवेदन से पहले के 1 वर्ष में आप जिन अन्य पतों पर रहे हैं, उनका सही विवरण देना अनिवार्य है।",
      },
      {
        questionEn: "Who qualifies for Non-ECR status and how does it appear?",
        questionHi: "नॉन-ईसीआर (Non-ECR) के लिए कौन पात्र है और यह पासपोर्ट पर कैसे दिखता है?",
        answerEn:
          "Applicants with 10th standard (matriculation) pass or higher, persons above 50 years of age, income-tax payers (actual tax paid, not NIL return), and specified categories qualify for Non-ECR. There is no separate Non-ECR stamp—qualified passports simply omit the ECR restriction.",
        answerHi:
          "10वीं उत्तीर्ण या उच्च शिक्षित, 50 वर्ष से अधिक आयु के नागरिक, वास्तविक आयकर दाता (शून्य रिटर्न नहीं) नॉन-ईसीआर के पात्र हैं। पासपोर्ट पर अलग से कोई मुहर नहीं लगती, बस ECR प्रतिबंध नहीं छपता।",
      },
    ],
    dependencyLinks: [
      {
        documentName: "Proof of Present Address",
        serviceSlug: "aadhaar-update",
        serviceName: "Aadhaar Enrolment & Update",
        reason: "If using Aadhaar as present-address proof, ensure your current address is updated on UIDAI records.",
      },
      {
        documentName: "Proof of Present Address (Alternative)",
        serviceSlug: "voter-id",
        serviceName: "Voter ID (EPIC Card)",
        reason: "Voter ID (EPIC) at your current address is one of the accepted proofs of present address for Passport Seva.",
      },
      {
        documentName: "Proof of Date of Birth",
        serviceSlug: "birth-certificate",
        serviceName: "Birth Certificate",
        reason: "Birth Certificate issued by the Registrar of Births and Deaths is a primary accepted proof of Date of Birth.",
      },
    ],
  },

  {
    id: "aadhaar-update",
    slug: "aadhaar-update",
    name: "Aadhaar Enrolment & Update",
    shortDescription: "New Aadhaar enrolment, demographic/biometric updates, online PoI/PoA document update, and PVC card.",
    detailedDescription:
      "Update supporting PoI/PoA documents online free via myAadhaar (till 14 June 2027), request demographic or biometric updates at Aadhaar Seva Kendras, complete free child Mandatory Biometric Updates (MBU), or order an Aadhaar PVC card.",
    category: "identity",
    authority: "Unique Identification Authority of India (UIDAI)",
    scope: "CENTRAL",
    officialServiceUrl: "https://myaadhaar.uidai.gov.in",
    officialInformationUrl: "https://uidai.gov.in",
    lastVerifiedAt: "2026-12-15T00:00:00Z",
    nextReviewDate: "2027-03-15T00:00:00Z",
    verificationStatus: "VERIFIED_RECENTLY",
    processingTimeNote:
      "Indicative UIDAI standard: up to ~30 days (many online address/document updates process in 5–15 days, subject to quality/verification checks).",
    trackingAvailable: true,
    deliveryMethod: "Digital e-Aadhaar download and optional Speed Post PVC card (₹75)",
    fees: {
      governmentFee: 0,
      feeDisplayEn: "₹0 (New / Doc Update / Child MBU) • ₹75 (Demog / PVC) • ₹125 (Biometric)",
      feeDisplayHi: "₹0 (नया / दस्तावेज़ / बाल MBU) • ₹75 (जनसांख्यिकीय / PVC) • ₹125 (बायोमेट्रिक)",
      serviceFee: 0,
      paymentMethod: "UPI / Net Banking / Cards on myAadhaar; Cash or Digital at Aadhaar Seva Kendra",
      additionalChargesNote:
        "No single ₹50 fee applies: Demographic update & PVC card are ₹75; Adult Biometric update is ₹125; Online PoI/PoA Document Update is ₹0 (free till 14 June 2027); Child MBU 5–7 & 15–17 yrs is ₹0 (7–15 yrs waived till 30 Sep 2027).",
      feeBreakdown: [
        {
          channelEn: "New Aadhaar Enrolment (All Ages)",
          channelHi: "नया आधार नामांकन (सभी आयु वर्ग)",
          modeEn: "In-person at authorized Aadhaar Enrolment Centre",
          modeHi: "अधिकृत आधार नामांकन केंद्र पर व्यक्तिगत रूप से",
          gstNoteEn: "Statutory free service",
          gstNoteHi: "निःशुल्क वैधानिक सेवा",
          totalFeeEn: "₹0 (Free)",
          totalFeeHi: "₹0 (निःशुल्क)",
        },
        {
          channelEn: "Document Update (PoI / PoA Re-verification, no field edits)",
          channelHi: "दस्तावेज़ अपडेट (PoI / PoA सत्यापन, बिना विवरण बदले)",
          modeEn: "Online via myAadhaar portal vs Aadhaar Centre",
          modeHi: "myAadhaar पोर्टल ऑनलाइन बनाम आधार केंद्र",
          gstNoteEn: "Online free till 14 June 2027",
          gstNoteHi: "ऑनलाइन 14 जून 2027 तक निःशुल्क",
          totalFeeEn: "₹0 Online / ₹75 Centre",
          totalFeeHi: "₹0 ऑनलाइन / ₹75 केंद्र पर",
        },
        {
          channelEn: "Demographic Update (Address, Name, DOB, Gender, Mobile, Email)",
          channelHi: "जनसांख्यिकीय अपडेट (पता, नाम, जन्मतिथि, लिंग, मोबाइल, ईमेल)",
          modeEn: "Online address update (OTP) or in-person at Aadhaar Centre (Free if done alongside paid Biometric update; Email via Aadhaar app free till 31 Dec 2026)",
          modeHi: "ऑनलाइन पता अपडेट (OTP) या केंद्र पर (सशुल्क बायोमेट्रिक अपडेट के साथ निःशुल्क; ऐप से ईमेल 31 दिसं 2026 तक निःशुल्क)",
          gstNoteEn: "Includes applicable taxes",
          gstNoteHi: "कर सहित",
          totalFeeEn: "₹75 (Standalone)",
          totalFeeHi: "₹75 (एकल अपडेट)",
        },
        {
          channelEn: "Biometric Update (Fingerprints, Iris, Photo) & Child MBU",
          channelHi: "बायोमेट्रिक अपडेट (फिंगरप्रिंट, आइरिस, फोटो) व बाल MBU",
          modeEn: "Adults vs Mandatory Biometric Update (MBU) for ages 5–7 & 15–17 (ages 7–15 temporarily waived till 30 Sep 2027 if standalone)",
          modeHi: "वयस्क बनाम 5–7 व 15–17 वर्ष हेतु अनिवार्य बायोमेट्रिक (7–15 वर्ष 30 सितं 2027 तक एकल में निःशुल्क)",
          gstNoteEn: "MBU free if standalone",
          gstNoteHi: "एकल MBU निःशुल्क",
          totalFeeEn: "₹125 (Adult) / ₹0 (Child MBU)",
          totalFeeHi: "₹125 (वयस्क) / ₹0 (बाल MBU)",
        },
        {
          channelEn: "Order Aadhaar PVC Card Online",
          channelHi: "ऑनलाइन आधार पीवीसी कार्ड ऑर्डर",
          modeEn: "Via myaadhaar.uidai.gov.in (Speed Post dispatch)",
          modeHi: "myaadhaar.uidai.gov.in द्वारा (स्पीड पोस्ट वितरण)",
          gstNoteEn: "Includes GST & Speed Post",
          gstNoteHi: "GST व स्पीड पोस्ट सहित",
          totalFeeEn: "₹75",
          totalFeeHi: "₹75",
        },
      ],
      lastVerifiedAt: "2026-12-15T00:00:00Z",
    },
    sources: [
      {
        sourceId: "src-aadh-1",
        sourceUrl: "https://uidai.gov.in",
        sourceTitle: "UIDAI Fee Schedule, Free Online Document Update (till 14 Jun 2027) & MBU Waiver Notices",
        sourceAuthority: "Unique Identification Authority of India (UIDAI)",
        supportedInfo: "₹0 New/Doc Update/Child MBU, ₹75 Demographic/PVC, ₹125 Biometric, and free deadline extensions",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "OFFICIAL_NOTIFICATION",
      },
      {
        sourceId: "src-aadh-2",
        sourceUrl: "https://myaadhaar.uidai.gov.in",
        sourceTitle: "myAadhaar Self-Service Portal (Document Update, Address Update & PVC Card)",
        sourceAuthority: "UIDAI",
        supportedInfo: "Online OTP login requirement, online document & address update, PVC card request",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "GOVERNMENT_PORTAL",
      },
      {
        sourceId: "src-aadh-3",
        sourceUrl: "https://appointments.uidai.gov.in",
        sourceTitle: "UIDAI Aadhaar Seva Kendra Appointment & Supporting Documents List",
        sourceAuthority: "UIDAI",
        supportedInfo: "In-person biometric mobile update without documents & accepted PoI/PoA/HoF proofs",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "CIRCULAR",
      },
    ],
    commonMistakes: [
      "Assuming an active mobile number is required to visit an Aadhaar centre for mobile/biometric updates (OTP is only needed for online self-service; centre updates use biometric scan)",
      "Mixing fee-based demographic changes with a child's Mandatory Biometric Update (MBU) in one transaction—which can void the free MBU waiver",
      "Uploading address proof in someone else's name without using UIDAI's Head of Family (HoF) consent workflow, or submitting utility bills older than 3 months",
      "Confusing Document Update (PoI/PoA verification, ₹0 online) with Demographic Address Change (₹75)",
    ],
    requirementsSummary: [
      "For Updates: 12-digit Aadhaar number (or EID slip); registered mobile OTP is required only for online myAadhaar self-service",
      "For Address Update / Document Update: Valid PoA / PoI from UIDAI's Acceptable Documents List (or Head of Family consent)",
      "For Mobile Number, Name, DOB, Gender, or Biometrics: In-person visit to an Aadhaar Enrolment/Update Centre with originals (no document needed for mobile-number update)",
      "For New Enrolment: Original PoI, PoA, and PoDoB (free at authorized centres; birth certificate required for infants/young children as notified)",
    ],
    eligibility: {
      minAge: 0,
      citizenship: "Resident of India (resided in India for 182+ days in the preceding 12 months)",
      conditions: [
        "New Enrolment is free (₹0) for eligible residents across all ages.",
        "Online services on myaadhaar.uidai.gov.in (Document Update, Address Update, PVC Card order) require an Aadhaar-linked active mobile number for OTP authentication.",
        "Mobile number linking/change, biometric updates, name/DOB/gender corrections, and child MBU (ages 5 & 15) require an in-person Aadhaar centre visit with biometric verification.",
      ],
    },
    processSteps: [
      {
        stepNumber: 1,
        title: "Distinguish Service Type (New Enrolment vs Online vs Centre Visit)",
        description:
          "Address changes and PoI/PoA Document Updates work online via myaadhaar.uidai.gov.in if mobile is linked. Mobile updates, name/DOB/gender changes, biometrics, and new enrolments require an Aadhaar Centre visit.",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "5 minutes",
      },
      {
        stepNumber: 2,
        title: "Authenticate via OTP or Book Aadhaar Seva Kendra Slot",
        description:
          "Log into myaadhaar.uidai.gov.in with OTP (only needed for online services) or book an appointment at appointments.uidai.gov.in (walk-in centres also operate).",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "5–10 minutes",
      },
      {
        stepNumber: 3,
        title: "Submit Originals / Scans & Pay Applicable UIDAI Fee",
        description:
          "Pay ₹0 for New Enrolment / Online Document Update (till 14 Jun 2027) / eligible Child MBU, ₹75 for Demographic Update / PVC Card / Centre Doc Update, or ₹125 for Adult Biometric Update.",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "10–15 minutes",
      },
      {
        stepNumber: 4,
        title: "Track URN / SRN & Download Updated e-Aadhaar",
        description:
          "Track request status using your URN/SRN on myaadhaar.uidai.gov.in. UIDAI indicates most updates process within up to ~30 days subject to backend verification.",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "Indicative: up to ~30 days (subject to verification)",
      },
    ],
    faqs: [
      {
        questionEn: "What are the current UIDAI update fees (₹0, ₹75, ₹125)?",
        questionHi: "UIDAI के वर्तमान आधार अपडेट शुल्क (₹0, ₹75, ₹125) क्या हैं?",
        answerEn:
          "New Enrolment and Online Document Update (PoI/PoA re-verification on myAadhaar till 14 June 2027) are ₹0. Demographic updates (Address, Name, DOB, Mobile, Email) and Aadhaar PVC Card orders cost ₹75 (demographic fee is waived if combined with a paid biometric update). Adult Biometric updates cost ₹125. Child MBUs (5–7 & 15–17 yrs, plus temporary waiver for 7–15 yrs till 30 Sep 2027) are ₹0 when done standalone.",
        answerHi:
          "नया नामांकन और ऑनलाइन दस्तावेज़ अपडेट (14 जून 2027 तक myAadhaar पर) ₹0 हैं। जनसांख्यिकीय अपडेट (पता, नाम, जन्मतिथि, मोबाइल, ईमेल) व पीवीसी कार्ड शुल्क ₹75 है (सशुल्क बायोमेट्रिक के साथ जनसांख्यिकीय शुल्क माफ़ रहता है)। वयस्क बायोमेट्रिक शुल्क ₹125 है। बच्चों का एकल MBU (5–7 व 15–17 वर्ष; तथा 7–15 वर्ष के लिए 30 सितं 2027 तक छूट) ₹0 है।",
      },
      {
        questionEn: "Do I need my old mobile number to update my mobile number at an Aadhaar Centre?",
        questionHi: "क्या आधार केंद्र पर नया मोबाइल नंबर अपडेट कराने के लिए पुराना मोबाइल नंबर चाहिए?",
        answerEn:
          "No. A registered mobile number is only needed for online OTP-based services on myAadhaar. At an Aadhaar Enrolment/Update Centre, you authenticate in person using fingerprint or iris biometrics, and no physical document is needed just to link/update your mobile number.",
        answerHi:
          "नहीं। पंजीकृत मोबाइल नंबर केवल myAadhaar की ऑनलाइन OTP सेवाओं के लिए आवश्यक है। आधार केंद्र पर आप फिंगरप्रिंट/आइरिस बायोमेट्रिक्स से सत्यापन कराकर मोबाइल नंबर जुड़वा सकते हैं और इसके लिए किसी कागजी दस्तावेज़ की आवश्यकता नहीं है।",
      },
      {
        questionEn: "How is Document Update different from Address Change?",
        questionHi: "दस्तावेज़ अपडेट (Document Update) और पता बदलने में क्या अंतर है?",
        answerEn:
          "Document Update re-verifies your existing Aadhaar name and address by uploading fresh PoI & PoA proofs without altering fields (Free online till 14 June 2027; ₹75 at centres). Changing your actual residential address is a Demographic Update costing ₹75.",
        answerHi:
          "दस्तावेज़ अपडेट में बिना कोई विवरण बदले मौजूदा नाम व पते के प्रमाण दोबारा अपलोड होते हैं (14 जून 2027 तक ऑनलाइन ₹0; केंद्र पर ₹75)। नया पता बदलना एक जनसांख्यिकीय अपडेट है जिसका शुल्क ₹75 है।",
      },
    ],
    dependencyLinks: [
      {
        documentName: "Proof of Present Address (Accepted Alternative)",
        serviceSlug: "voter-id",
        serviceName: "Voter ID (EPIC Card)",
        reason: "If you lack utility bills in your own name, a Voter ID card (or Passport) is an accepted PoA option by UIDAI.",
      },
      {
        documentName: "Proof of Date of Birth",
        serviceSlug: "birth-certificate",
        serviceName: "Birth Certificate",
        reason: "An official Birth Certificate from the Registrar of Births & Deaths is accepted by UIDAI as Proof of Date of Birth.",
      },
    ],
  },

  {
    id: "voter-id",
    slug: "voter-id",
    name: "Voter ID (EPIC Card)",
    shortDescription: "Electoral Photo Identity Card and electoral roll enrolment under ECI rules.",
    detailedDescription:
      "Register as a new voter (Form 6), register as an overseas NRI elector (Form 6A), or shift residence, correct entries, mark PwD status, or request a replacement EPIC (Form 8) at voters.eci.gov.in free of cost.",
    category: "elections",
    authority: "Election Commission of India (ECI)",
    scope: "CENTRAL",
    officialServiceUrl: "https://voters.eci.gov.in",
    officialInformationUrl: "https://www.eci.gov.in",
    lastVerifiedAt: "2026-12-15T00:00:00Z",
    nextReviewDate: "2027-03-15T00:00:00Z",
    verificationStatus: "VERIFIED_RECENTLY",
    processingTimeNote:
      "Indicative (no fixed guarantee): Depends on Electoral Registration Officer (ERO) verification, claims/objections period, and election roll schedule; e-EPIC is downloadable once generated.",
    trackingAvailable: true,
    deliveryMethod: "Digital e-EPIC download on portal and physical EPIC postal dispatch (subject to ERO/local cycle)",
    fees: {
      governmentFee: 0,
      feeDisplayEn: "₹0 (Free on ECI Portal)",
      feeDisplayHi: "₹0 (ECI पोर्टल पर निःशुल्क)",
      serviceFee: 0,
      paymentMethod: "Free of cost (No official fee for Form 6, 6A, 6B, or Form 8 on ECI portal)",
      additionalChargesNote: "Form 6, Form 6A, Form 6B (voluntary), and Form 8 carry ₹0 ECI fee.",
      lastVerifiedAt: "2026-12-15T00:00:00Z",
    },
    sources: [
      {
        sourceId: "src-eci-1",
        sourceUrl: "https://voters.eci.gov.in",
        sourceTitle: "ECI Voters' Service Portal — Form 6, Form 6A, Form 6B & Form 8",
        sourceAuthority: "Election Commission of India",
        supportedInfo: "Online Form 6/6A/8 submission, voluntary Form 6B Aadhaar link, e-EPIC download, ₹0 fee",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "GOVERNMENT_PORTAL",
      },
      {
        sourceId: "src-eci-2",
        sourceUrl: "https://www.eci.gov.in",
        sourceTitle: "Section 14(b) RP Act 1950 — Four Qualifying Dates (1 Jan, 1 Apr, 1 Jul, 1 Oct) & Advance 17+ Registration",
        sourceAuthority: "Election Commission of India",
        supportedInfo: "Four quarterly qualifying dates, 17+ advance filing, overseas elector Form 6A rules",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "OFFICIAL_NOTIFICATION",
      },
    ],
    commonMistakes: [
      "Using Form 6 instead of Form 8 when shifting residence or requesting a replacement EPIC card",
      "Assuming Aadhaar (Form 6B) or a relative's EPIC number is mandatory—Aadhaar furnishing is voluntary and family EPIC is optional if unavailable",
      "Applying from an overseas address using Form 6 instead of Form 6A (overseas NRI electors)",
      "Uploading unclear or cropped photographs instead of a clear front-facing passport photo",
    ],
    requirementsSummary: [
      "Proof of Age (Birth Certificate, Aadhaar, PAN, Driving Licence, 10th/12th Certificate, or Indian Passport)",
      "Proof of Ordinary Residence (Electricity/Water/Gas Bill >=1 yr, Aadhaar, Bank Passbook, Indian Passport, Registered Rent/Sale Deed)",
      "Recent color passport-size photograph (for domestic Form 6 / Form 8 photo update)",
      "Aadhaar details (Form 6B) are strictly VOLUNTARY; family member's EPIC number is optional (helpful if available)",
    ],
    eligibility: {
      minAge: 18,
      citizenship: "Citizen of India",
      residency: "Ordinarily resident in the polling constituency (or Overseas Indian citizen holding valid passport for Form 6A)",
      conditions: [
        "Four Qualifying Dates under Sec. 14(b) RP Act 1950: Must attain 18 years on or before 1 January, 1 April, 1 July, or 1 October.",
        "Youth aged 17+ may file Form 6 in advance; ERO processes inclusion in the quarter they turn 18.",
        "Overseas electors (NRIs) apply via Form 6A using their valid Indian passport and generally vote in person using the original passport (no standard physical EPIC issued).",
      ],
    },
    processSteps: [
      {
        stepNumber: 1,
        title: "Choose Correct ECI Form (Form 6 / Form 6A / Form 8)",
        description:
          "Use Form 6 for first-time voter registration, Form 6A for overseas NRI electors, and Form 8 for shifting residence, corrections, replacement EPIC, or PwD marking on voters.eci.gov.in (₹0).",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "15 minutes",
      },
      {
        stepNumber: 2,
        title: "Upload Age Proof, Ordinary Residence Proof & Photo",
        description:
          "Attach one accepted age proof and one ordinary residence proof. Providing Aadhaar or a relative's EPIC is optional/voluntary—leave optional fields blank or declare if unavailable.",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "10 minutes",
      },
      {
        stepNumber: 3,
        title: "ERO Scrutiny, Field Verification (If Applicable) & Roll Inclusion",
        description:
          "The Electoral Registration Officer (ERO) reviews the application and claims/objections; a Booth Level Officer (BLO) may verify residence where required (timing is not fixed).",
        isOnline: false,
        appointmentRequired: false,
        estimatedTime: "Subject to ERO / electoral roll cycle (not guaranteed)",
      },
      {
        stepNumber: 4,
        title: "Download Digital e-EPIC & Track Physical Card",
        description:
          "Once approved and EPIC number is generated, download digitally signed e-EPIC on voters.eci.gov.in; physical card delivery via post depends on local dispatch cycles.",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "Varies by constituency",
      },
    ],
    faqs: [
      {
        questionEn: "What are the four qualifying dates and can a 17-year-old apply?",
        questionHi: "चार अर्हक तिथियां (Qualifying Dates) क्या हैं और क्या 17 वर्ष का युवा आवेदन कर सकता है?",
        answerEn:
          "ECI recognizes four qualifying dates each year: 1 January, 1 April, 1 July, and 1 October. Citizens aged 17+ can submit Form 6 in advance, and their name is enrolled in the upcoming quarterly roll once they turn 18.",
        answerHi:
          "ECI हर वर्ष चार अर्हक तिथियां मानता है: 1 जनवरी, 1 अप्रैल, 1 जुलाई और 1 अक्टूबर। 17+ वर्ष के युवा फॉर्म 6 अग्रिम रूप से भर सकते हैं और 18 वर्ष के होने पर संबंधित तिमाही में उनका नाम जुड़ जाता है।",
      },
      {
        questionEn: "Is Aadhaar or a relative's EPIC number compulsory for Voter ID?",
        questionHi: "क्या वोटर आईडी के लिए आधार नंबर या रिश्तेदार का EPIC नंबर अनिवार्य है?",
        answerEn:
          "No. Furnishing Aadhaar (via Form 6/Form 6B) is strictly voluntary under ECI rules. Providing a relative's EPIC number in Form 6 is helpful for booth mapping if available, but not universally compulsory.",
        answerHi:
          "नहीं। ECI नियमों के तहत आधार नंबर देना पूरी तरह स्वैच्छिक (voluntary) है। फॉर्म 6 में रिश्तेदार का EPIC नंबर उपलब्ध होने पर मददगार होता है, पर अनिवार्य नहीं है।",
      },
      {
        questionEn: "When should I use Form 6A vs Form 8?",
        questionHi: "फॉर्म 6A और फॉर्म 8 का उपयोग कब किया जाता है?",
        answerEn:
          "Form 6A is for Overseas Indian (NRI) electors using their Indian passport. Form 8 is the unified form for shifting residence, correcting existing voter entries, requesting a replacement EPIC without changes, or marking Persons with Disabilities (PwD).",
        answerHi:
          "फॉर्म 6A प्रवासी भारतीय (NRI) मतदाताओं के लिए है। फॉर्म 8 निवास स्थानांतरण, विवरण सुधार, डुप्लीकेट/रिप्लेसमेंट EPIC मांगने या दिव्यांगजन (PwD) श्रेणी चिह्नित करने के लिए उपयोग होता है।",
      },
    ],
    dependencyLinks: [
      {
        documentName: "Proof of Date of Birth",
        serviceSlug: "birth-certificate",
        serviceName: "Birth Certificate",
        reason: "Municipal Birth Certificate is an accepted proof of age for first-time Form 6 voter registration.",
      },
      {
        documentName: "Proof of Present Address (Accepted Alternative)",
        serviceSlug: "aadhaar-update",
        serviceName: "Aadhaar Enrolment & Update",
        reason: "Updated Aadhaar is one of several accepted residence proofs (utility bills, passbook, or passport are also accepted).",
      },
    ],
  },

  {
    id: "driving-licence",
    slug: "driving-licence",
    name: "Driving Licence & Learner's Licence",
    shortDescription: "Learner's Licence (LL) and Permanent Driving Licence (DL) via Parivahan Sarathi.",
    detailedDescription:
      "Apply on sarathi.parivahan.gov.in for Stage 1 Learner's Licence (valid 6 months; minimum 30-day holding period) and Stage 2 Permanent Driving Licence under CMVR Rule 32 and Section 14 of the Motor Vehicles Act (2019 Amendment).",
    category: "transport",
    authority: "Ministry of Road Transport & Highways (MoRTH) & State Transport Departments (RTO)",
    scope: "CONCURRENT",
    officialServiceUrl: "https://sarathi.parivahan.gov.in",
    officialInformationUrl: "https://parivahan.gov.in",
    lastVerifiedAt: "2026-12-15T00:00:00Z",
    nextReviewDate: "2027-03-15T00:00:00Z",
    verificationStatus: "VERIFIED_RECENTLY",
    processingTimeNote:
      "Indicative (varies by state/RTO): Online LL issued quickly in Aadhaar e-KYC states; Permanent DL typically takes ~15–30+ days after passing the practical RTO driving test.",
    trackingAvailable: true,
    deliveryMethod: "Digital download (DigiLocker / mParivahan) and Speed Post smart card by local RTO",
    fees: {
      governmentFee: 200,
      feeDisplayEn: "Central CMVR: ₹200 (LL) • ₹500 (DL) + State/Smart Card Charges",
      feeDisplayHi: "केंद्रीय CMVR: ₹200 (LL) • ₹500 (DL) + राज्य/स्मार्ट कार्ड शुल्क",
      serviceFee: 0,
      paymentMethod: "Online via Sarathi Parivahan payment gateway / local RTO counter",
      additionalChargesNote:
        "CMVR Rule 32 Central statutory fees per class: LL test ₹50 + LL issue ₹150 (=₹200); DL issue ₹200 + Driving test ₹300 (=₹500). States may add smart-card, postal, or service fees (check Sarathi fee calculator).",
      feeBreakdown: [
        {
          channelEn: "Stage 1: Learner's Licence (LL) — Per Vehicle Class",
          channelHi: "चरण 1: लर्नर लाइसेंस (LL) — प्रति वाहन श्रेणी",
          modeEn: "CMVR Rule 32 central fee: ₹150 (LL issue) + ₹50 (LL test / repeat test)",
          modeHi: "CMVR नियम 32 केंद्रीय शुल्क: ₹150 (LL जारी) + ₹50 (LL परीक्षा)",
          baseFee: 200,
          gstNoteEn: "+ State service/card charges if applicable",
          gstNoteHi: "+ राज्य सेवा/स्मार्ट कार्ड शुल्क (यदि लागू हो)",
          totalFeeEn: "₹200 central base (1 class) + state fees",
          totalFeeHi: "₹200 केंद्रीय मूल (1 श्रेणी) + राज्य शुल्क",
        },
        {
          channelEn: "Stage 2: Permanent Driving Licence (DL) — Per Vehicle Class",
          channelHi: "चरण 2: स्थायी ड्राइविंग लाइसेंस (DL) — प्रति वाहन श्रेणी",
          modeEn: "CMVR Rule 32 central fee: ₹200 (DL issue) + ₹300 (Competence/Skill Test per class)",
          modeHi: "CMVR नियम 32 केंद्रीय शुल्क: ₹200 (DL जारी) + ₹300 (ड्राइविंग कौशल परीक्षा)",
          baseFee: 500,
          gstNoteEn: "+ State smart-card / postal fee",
          gstNoteHi: "+ राज्य स्मार्ट कार्ड / डाक शुल्क",
          totalFeeEn: "₹500 central base (1 class) + state fees",
          totalFeeHi: "₹500 केंद्रीय मूल (1 श्रेणी) + राज्य शुल्क",
        },
        {
          channelEn: "Addition of Class / International Driving Permit (IDP)",
          channelHi: "अतिरिक्त वाहन श्रेणी जोड़ना / अंतर्राष्ट्रीय लाइसेंस (IDP)",
          modeEn: "CMVR Rule 32 central fees (plus applicable test/state card fee)",
          modeHi: "CMVR नियम 32 केंद्रीय शुल्क (साथ ही परीक्षण/राज्य शुल्क)",
          gstNoteEn: "Per Sarathi calculator",
          gstNoteHi: "सारथी शुल्क कैलकुलेटर के अनुसार",
          totalFeeEn: "₹500 (Add class) / ₹1,000 (IDP)",
          totalFeeHi: "₹500 (श्रेणी जोड़ें) / ₹1,000 (IDP)",
        },
      ],
      lastVerifiedAt: "2026-12-15T00:00:00Z",
    },
    sources: [
      {
        sourceId: "src-morth-1",
        sourceUrl: "https://sarathi.parivahan.gov.in",
        sourceTitle: "Sarathi Parivahan Online LL / DL Services & State Fee Calculator",
        sourceAuthority: "Ministry of Road Transport & Highways (MoRTH)",
        supportedInfo: "Online LL/DL workflow, state-specific Aadhaar e-KYC test availability, RTO slot booking",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "GOVERNMENT_PORTAL",
      },
      {
        sourceId: "src-morth-2",
        sourceUrl: "https://parivahan.gov.in",
        sourceTitle: "CMVR Rule 32 Fee Schedule & Motor Vehicles (Amendment) Act, 2019 (Sec. 14 Validity & Forms 1/1A)",
        sourceAuthority: "Ministry of Road Transport & Highways (MoRTH)",
        supportedInfo: "CMVR Rule 32 statutory fees, age 16/18/20 rules, Form 1/1A medical norms, Sec. 14 age-tiered DL validity",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "OFFICIAL_NOTIFICATION",
      },
    ],
    commonMistakes: [
      "Booking Permanent DL test before completing the mandatory 30-day Learner's Licence holding period",
      "Using expired LLs past their 6-month validity window without renewal",
      "Omitting Form 1A Medical Certificate (mandatory for Transport licences and all applicants aged 40+)",
      "Assuming contactless Aadhaar-based home LL tests or fee totals are identical in every state (availability & smart-card fees vary by State RTO)",
    ],
    requirementsSummary: [
      "Proof of Age & Address (Aadhaar, Passport, Birth Certificate, 10th Certificate, Voter ID, Ration Card, etc.)",
      "Form 1 (Self-Declaration of Physical Fitness) for all applicants; Form 1A Medical Certificate by registered doctor if age 40+ or Transport class",
      "For Stage 2 Permanent DL: Valid Learner's Licence (LL) held for minimum 30 days (and within 6-month LL validity)",
      "Parental/Guardian consent (if aged 16–17 applying for gearless motorcycle up to 50cc)",
    ],
    eligibility: {
      minAge: 18,
      citizenship: "Resident of India",
      residency: "Applying under local jurisdictional RTO on Sarathi",
      conditions: [
        "16+ years: Motorcycles without gear (≤50cc) with written parent/guardian consent.",
        "18+ years: Standard non-transport geared motorcycles (MCWG) and light motor vehicles (LMV / cars).",
        "20+ years (with prescribed experience/training): Transport/commercial vehicle categories.",
        "Must hold a valid Learner's Licence (valid 6 months) for at least 30 days before taking the permanent DL driving test.",
      ],
    },
    processSteps: [
      {
        stepNumber: 1,
        title: "Stage 1: Apply for Learner's Licence (LL) on Sarathi",
        description:
          "Visit sarathi.parivahan.gov.in, select your State/RTO, submit age/address proof + Form 1 (or Form 1A if age 40+/transport), and pay LL fee (₹200 central base for 1 class + any state fee).",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "20–30 minutes",
      },
      {
        stepNumber: 2,
        title: "Complete Road Safety Tutorial & LL Test (Online or RTO)",
        description:
          "States enabling Aadhaar e-KYC allow contactless online road-sign tests from home; other states/categories require a scheduled computer test at the RTO.",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "Same day to a few days (varies by state)",
      },
      {
        stepNumber: 3,
        title: "Mandatory 30-Day Practice Period (6-Month LL Validity)",
        description:
          "Drive only accompanied by a permanent DL holder with red 'L' plates displayed. After 30 days (and before the 6-month LL expiry), apply for Permanent DL.",
        isOnline: false,
        appointmentRequired: false,
        estimatedTime: "Minimum 30 days (valid up to 6 months)",
      },
      {
        stepNumber: 4,
        title: "Stage 2: Pay DL Fee & Pass Practical Track Test at RTO",
        description:
          "Pay DL fee (₹500 central base per class + state smart-card/postal charges), book an RTO slot, and bring a valid registered/insured/PUC vehicle for the skill test.",
        isOnline: false,
        appointmentRequired: true,
        estimatedTime: "Indicative: ~15–30+ days post driving test",
      },
    ],
    faqs: [
      {
        questionEn: "What is the current validity of a Permanent Driving Licence?",
        questionHi: "स्थायी ड्राइविंग लाइसेंस की वर्तमान वैधता अवधि कितनी होती है?",
        answerEn:
          "Under Section 14 of the Motor Vehicles Act (2019 Amendment), non-transport DL validity depends on age at issue/renewal: below 30 yrs → valid until age 40; age 30 to <50 → 10 years; age 50 to <55 → valid until age 60; 55+ yrs → 5 years. Transport DLs are valid 5 years (3 years for hazardous goods).",
        answerHi:
          "मोटर वाहन (संशोधन) अधिनियम 2019 की धारा 14 के अनुसार: 30 वर्ष से कम आयु में जारी लाइसेंस 40 वर्ष की आयु तक; 30–50 वर्ष में 10 वर्ष के लिए; 50–55 वर्ष में 60 वर्ष की आयु तक; तथा 55+ में 5 वर्ष के लिए मान्य होता है। व्यावसायिक DL 5 वर्ष (खतरनाक माल: 3 वर्ष) मान्य है।",
      },
      {
        questionEn: "When is Medical Certificate Form 1A required instead of just Form 1?",
        questionHi: "केवल फॉर्म 1 के बजाय मेडिकल सर्टिफिकेट फॉर्म 1A कब अनिवार्य होता है?",
        answerEn:
          "Form 1 (self-declaration of physical fitness) applies to general non-transport applicants under 40. Form 1A (signed by a registered medical practitioner) is mandatory for applicants aged 40 years or above and for all Transport/Commercial licence applications or renewals.",
        answerHi:
          "40 वर्ष से कम आयु के सामान्य आवेदकों के लिए फॉर्म 1 (स्व-घोषणा) लागू है। 40 वर्ष या उससे अधिक आयु के आवेदकों तथा सभी व्यावसायिक (Transport) लाइसेंस आवेदनों में पंजीकृत डॉक्टर द्वारा प्रमाणित फॉर्म 1A अनिवार्य है।",
      },
      {
        questionEn: "Are Driving Licence fees and online LL tests identical in all states?",
        questionHi: "क्या ड्राइविंग लाइसेंस शुल्क और ऑनलाइन परीक्षा सभी राज्यों में समान हैं?",
        answerEn:
          "Central statutory fees under CMVR Rule 32 are uniform (LL ₹150 + ₹50 test; DL ₹200 + ₹300 test per class), but states may add smart-card, postal, or convenience fees, and contactless online LL tests depend on your state RTO's Sarathi configuration.",
        answerHi:
          "CMVR नियम 32 के केंद्रीय शुल्क समान हैं (LL ₹150+₹50; DL ₹200+₹300 प्रति श्रेणी), लेकिन स्मार्ट कार्ड/डाक शुल्क और घर बैठे ऑनलाइन परीक्षा की सुविधा राज्य के RTO के अनुसार भिन्न हो सकती है।",
      },
    ],
    dependencyLinks: [
      {
        documentName: "Proof of Date of Birth",
        serviceSlug: "birth-certificate",
        serviceName: "Birth Certificate",
        reason: "Municipal Birth Certificate is an accepted age proof to verify 16+ (gearless ≤50cc) or 18+ eligibility.",
      },
      {
        documentName: "Proof of Present Address",
        serviceSlug: "aadhaar-update",
        serviceName: "Aadhaar Enrolment & Update",
        reason: "Updated Aadhaar enables address verification and contactless Aadhaar e-KYC on Sarathi where supported by your state.",
      },
    ],
  },

  {
    id: "birth-certificate",
    slug: "birth-certificate",
    name: "Birth Certificate",
    shortDescription: "Official statutory birth record issued under the Registration of Births and Deaths Act, 1969.",
    detailedDescription:
      "Register institutional or home births under the RBD Act, 1969 (21-day free window; tiered delayed registration rules up to 30 days, 1 year, and beyond 1 year with Magistrate order) via crsorgi.gov.in or State municipal portals.",
    category: "certificates",
    authority: "Office of Registrar General of India (CRS) / State & Municipal Registrars of Births & Deaths",
    scope: "STATE",
    officialServiceUrl: "https://crsorgi.gov.in",
    officialInformationUrl: "https://crsorgi.gov.in",
    lastVerifiedAt: "2026-12-15T00:00:00Z",
    nextReviewDate: "2027-03-15T00:00:00Z",
    verificationStatus: "VERIFIED_RECENTLY",
    processingTimeNote:
      "Varies by State & Municipality (no single universal timeline): within 21 days is processed fastest by the local Registrar; delayed >1 year cases depend on NAC and SDM/Magistrate order.",
    trackingAvailable: true,
    deliveryMethod: "QR-coded digital certificate download (CRS / State portal) or local municipal ward collection",
    fees: {
      governmentFee: 0,
      feeDisplayEn: "₹0 within 21 days • Delayed / Copy Fees Vary by State",
      feeDisplayHi: "21 दिन के भीतर ₹0 • विलंबित/प्रति शुल्क राज्य अनुसार भिन्न",
      serviceFee: 0,
      paymentMethod: "Municipal / State CRS portal or local Registrar counter (varies by State Rules)",
      additionalChargesNote:
        "Birth registration reported within 21 days is FREE under the RBD Act, 1969 (certified copy charges and late fees after 21 days vary by State/Municipality—verify locally).",
      lastVerifiedAt: "2026-12-15T00:00:00Z",
    },
    sources: [
      {
        sourceId: "src-crs-1",
        sourceUrl: "https://crsorgi.gov.in",
        sourceTitle: "Civil Registration System (CRS) & Registration of Births and Deaths Act, 1969 (Sec. 13 & 14)",
        sourceAuthority: "Office of the Registrar General of India",
        supportedInfo: "21-day free window, tiered delayed registration (>21d, >30d, >1yr Magistrate order), Sec. 14 name inclusion, hospital vs home births",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "GOVERNMENT_PORTAL",
      },
    ],
    commonMistakes: [
      "Missing the free 21-day reporting window (or failing to follow tiered late permissions for 22–30 days, 31 days–1 year, and >1 year)",
      "Assuming crsorgi.gov.in processes all states directly—several states use dedicated municipal/state portals (e.g., MCD, CRTN, Aaple Sarkar, e-NagarSewa)",
      "Trying to register foreign births of Indian citizens on domestic CRS instead of the Indian Embassy/Consulate",
      "Misspelling child or parent names on hospital discharge slips (later correction requires formal Section 15 proceedings)",
    ],
    requirementsSummary: [
      "Institutional (Hospital) Birth: Hospital Birth Report / Discharge Slip (Form 1) reported to local Registrar",
      "Home Birth: Informant declaration + witness statements / ASHA, Anganwadi or Village Head verification + Parents' ID/Address proof",
      "Parents' Identity & Address Proof (Aadhaar, Voter ID, Passport, etc.)",
      "Delayed (>1 year): Non-Availability Certificate (NAC), notarized affidavit, school/medical proof + SDM/Executive Magistrate order",
    ],
    eligibility: {
      minAge: 0,
      citizenship: "Any birth occurring within India (registered at place of birth)",
      residency:
        "Domestic births register at place of birth; Indian citizens born abroad register with local foreign authorities and Indian Embassy/Consulate",
      conditions: [
        "Within 21 days (Ordinary): Free registration with the local Registrar of Births & Deaths (hospital reports institutional births; family reports home births).",
        "22 to 30 days: Local Registrar registers upon payment of state-prescribed late fee.",
        "31 days to 1 year: Requires written permission of prescribed District Registrar / designated authority + affidavit + state late fee.",
        "Beyond 1 year: Requires Non-Availability Certificate (NAC), affidavit/supporting records, and written order from SDM / DM / Executive Magistrate under Sec. 13(3) RBD Act + applicable state fee.",
      ],
    },
    processSteps: [
      {
        stepNumber: 1,
        title: "Determine Place, Timing Tier & Portal (CRS vs State Portal)",
        description:
          "Identify if the birth occurred in a hospital or at home, check the elapsed days (≤21 days free vs delayed tiers), and visit crsorgi.gov.in or your State/Municipal civil registration portal.",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "10 minutes",
      },
      {
        stepNumber: 2,
        title: "Submit Birth Report (Hospital Form 1 or Home Birth Verification)",
        description:
          "Hospitals usually upload institutional births; for home births, parents/informant submit declaration with ASHA/Anganwadi/ward verification and parents' PoI/PoA.",
        isOnline: false,
        appointmentRequired: false,
        estimatedTime: "15–30 minutes",
      },
      {
        stepNumber: 3,
        title: "Obtain Delayed Permission / Magistrate Order (Only If >30 Days / >1 Year)",
        description:
          "22–30 days needs local late fee; 31 days–1 year needs District Registrar permission; >1 year requires NAC + affidavit + SDM/Magistrate order.",
        isOnline: false,
        appointmentRequired: false,
        estimatedTime: "Varies by state & district office",
      },
      {
        stepNumber: 4,
        title: "Child Name Inclusion (Sec. 14) & Certificate Download",
        description:
          "Adding a blank child name is free within 1 year; up to 15 years carries state late fees (after 15 years depends on state relaxation rules). Download QR-coded certificate when issued.",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "Varies by municipality/state",
      },
    ],
    faqs: [
      {
        questionEn: "What are the delayed birth registration tiers after 21 days?",
        questionHi: "21 दिनों के बाद विलंबित जन्म पंजीकरण के नियम और चरण क्या हैं?",
        answerEn:
          "Within 21 days: Free via local Registrar. 22–30 days: Late fee to local Registrar. 31 days to 1 year: Written permission from prescribed District Registrar + affidavit + late fee. Beyond 1 year: Non-Availability Certificate (NAC) + affidavit + SDM/Executive Magistrate order under Section 13(3) of the RBD Act.",
        answerHi:
          "21 दिन के भीतर: निःशुल्क। 22–30 दिन: स्थानीय रजिस्ट्रार के पास विलंब शुल्क। 31 दिन से 1 वर्ष: जिला रजिस्ट्रार की लिखित अनुमति + हलफनामा + शुल्क। 1 वर्ष से अधिक: अनुपलब्धता प्रमाण पत्र (NAC) + हलफनामा + SDM/मजिस्ट्रेट आदेश अनिवार्य।",
      },
      {
        questionEn: "How does child name addition work after 1 year or 15 years?",
        questionHi: "1 वर्ष या 15 वर्ष के बाद जन्म प्रमाण पत्र में बच्चे का नाम कैसे जुड़ता है?",
        answerEn:
          "Under Section 14 of the RBD Act, adding a child's name (when left blank at registration) is free within 12 months, and allowed up to 15 years with a state-prescribed late fee. Past 15 years, inclusion depends on state government special relaxation notifications and school/ID verification.",
        answerHi:
          "धारा 14 के तहत पंजीकरण के 12 महीने के भीतर नाम जोड़ना निःशुल्क है, और 15 वर्ष तक राज्य द्वारा निर्धारित विलंब शुल्क के साथ संभव है। 15 वर्ष के बाद यह संबंधित राज्य सरकार की विशेष छूट अधिसूचनाओं पर निर्भर करता है।",
      },
      {
        questionEn: "Are birth certificates for children born abroad issued on CRS?",
        questionHi: "क्या विदेश में जन्मे भारतीय बच्चे का जन्म प्रमाण पत्र CRS पोर्टल पर बनता है?",
        answerEn:
          "No. Domestic CRS covers births in India. For a child born abroad to Indian citizen parents, register locally in the host country first and then apply for consular birth registration through the nearest Indian Embassy or Consulate.",
        answerHi:
          "नहीं। घरेलू CRS केवल भारत में हुए जन्मों के लिए है। विदेश में जन्मे बच्चे का पंजीकरण पहले स्थानीय देश में कर फिर भारतीय दूतावास/वाणिज्य दूतावास के माध्यम से किया जाता है।",
      },
    ],
    dependencyLinks: [
      {
        documentName: "Parents' Identity and Address Proof",
        serviceSlug: "aadhaar-update",
        serviceName: "Aadhaar Enrolment & Update",
        reason: "Parents' Aadhaar, Voter ID, or Passport can be used as parental identity/address proof during registration.",
      },
    ],
  },

  {
    id: "income-certificate",
    slug: "income-certificate",
    name: "Income Certificate",
    shortDescription: "Official annual family income certificate issued by State Revenue Authorities.",
    detailedDescription:
      "Issued by your State Revenue Department (Tehsildar / SDM / Circle Officer) via State e-District or ServicePlus portals for scholarships, fee concessions, welfare schemes, and EWS eligibility verification.",
    category: "certificates",
    authority: "State Revenue Department (Tehsildar / SDM / Circle Officer)",
    scope: "STATE",
    officialServiceUrl: "https://services.india.gov.in",
    officialInformationUrl: "https://serviceonline.gov.in",
    lastVerifiedAt: "2026-12-15T00:00:00Z",
    nextReviewDate: "2027-03-15T00:00:00Z",
    verificationStatus: "VERIFICATION_DUE",
    processingTimeNote:
      "Varies by State & District (indicative ~7–21+ working days subject to Patwari/Revenue Inspector verification; confirm on your State e-District portal).",
    trackingAvailable: true,
    deliveryMethod: "Digitally signed QR-coded download via State e-District / ServicePlus or CSC collection",
    fees: {
      governmentFee: 0,
      feeDisplayEn: "Varies by State (Free – ₹50+ • Check e-District)",
      feeDisplayHi: "राज्य अनुसार भिन्न (निःशुल्क – ₹50+ • ई-डिस्ट्रिक्ट देखें)",
      serviceFee: 0,
      paymentMethod: "State e-District gateway or authorized CSC / Jan Seva / MeeSeva counter",
      additionalChargesNote:
        "No single national fee: Statutory fees and CSC service charges vary across all States/UTs (e.g., ₹0 in some states to ₹15–₹50+ in others; verify locally).",
      lastVerifiedAt: "2026-12-15T00:00:00Z",
    },
    sources: [
      {
        sourceId: "src-inc-1",
        sourceUrl: "https://services.india.gov.in",
        sourceTitle: "National e-Governance Services Directory — State Income Certificate Portals",
        sourceAuthority: "National Informatics Centre (NIC) / State Governments",
        supportedInfo: "State portal routing & decentralized State Revenue issuance rules (state-specific fees marked for local check)",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "GOVERNMENT_PORTAL",
      },
      {
        sourceId: "src-inc-2",
        sourceUrl: "https://serviceonline.gov.in",
        sourceTitle: "ServicePlus State Revenue Service Delivery Framework",
        sourceAuthority: "MeitY / State Revenue Departments",
        supportedInfo: "Online application, Patwari inquiry & QR certificate delivery framework",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "GOVERNMENT_PORTAL",
      },
    ],
    commonMistakes: [
      "Declaring only the student/applicant's personal income instead of gross annual family/household income",
      "Confusing general State Income Certificate with EWS Certificate (EWS adds asset/land/flat limits) or OBC-NCL criteria",
      "Applying on a generic portal instead of your state's specific e-District portal (e.g., UP e-District, Aaple Sarkar, Seva Sindhu, Delhi e-District)",
      "Letting an expired certificate (often 6 months to 1 financial year validity) lapse before scholarship/admission deadlines",
    ],
    requirementsSummary: [
      "Identity & Address Proof (Aadhaar, Voter ID, Ration Card, Electricity Bill, or Samagra/Parivar ID)",
      "Income Proof: Salary Slips / Form 16 / ITR acknowledgment (salaried) or Self-Declaration Affidavit & land/business details (non-salaried)",
      "Passport-size photograph (and family composition record such as Ration Card / Family ID where required by state)",
      "Field inquiry report by local Patwari / Lekhpal / Village Revenue Officer",
    ],
    eligibility: {
      minAge: 0,
      citizenship: "Citizen / Resident of the issuing State & Tehsil",
      residency: "Ordinarily residing in the jurisdiction of the issuing Tehsildar/SDM",
      conditions: [
        "Earning adults or heads of household apply; students can apply with guardian/family household income details (exact minor rules vary by state portal).",
        "Validity varies by state—commonly 6 months to 1 year (or current financial year); fresh renewal is needed upon expiry.",
        "Note: Central OBC-NCL (₹8 Lakh ceiling excludes salary & agriculture) and Central EWS (includes asset/land thresholds) have distinct statutory criteria.",
      ],
    },
    processSteps: [
      {
        stepNumber: 1,
        title: "Locate Your State's Official e-District / ServicePlus Portal",
        description:
          "Find your State Revenue portal via services.india.gov.in or serviceonline.gov.in (or visit a CSC / Jan Seva / Tehsil counter).",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "5 minutes",
      },
      {
        stepNumber: 2,
        title: "Submit Household Income Details & Supporting Proofs",
        description:
          "Upload PoI, PoA, Ration/Family ID (if applicable), Salary Slip/Form 16/ITR or Self-Declaration, and pay the state-prescribed fee.",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "20 minutes",
      },
      {
        stepNumber: 3,
        title: "Local Revenue Field Inquiry & Approval",
        description:
          "Patwari / Revenue Inspector verifies family economic status and forwards the report to the Tehsildar / SDM for digital signature.",
        isOnline: false,
        appointmentRequired: false,
        estimatedTime: "Varies by State SLA (indicative ~7–21+ working days)",
      },
    ],
    faqs: [
      {
        questionEn: "How long is an Income Certificate valid and how do I renew it?",
        questionHi: "आय प्रमाण पत्र कितने समय के लिए वैध होता है और नवीनीकरण कैसे होता है?",
        answerEn:
          "Validity depends on state revenue rules—commonly 6 months to 1 year (or one financial year ending March 31). When expired, apply afresh on your State e-District portal with updated family income documents.",
        answerHi:
          "वैधता राज्य के राजस्व नियमों के अनुसार आमतौर पर 6 महीने से 1 वर्ष (या 31 मार्च को समाप्त होने वाला एक वित्तीय वर्ष) होती है। अवधि समाप्त होने पर अद्यतन आय विवरण के साथ नया आवेदन करना होता है।",
      },
      {
        questionEn: "Is a State Income Certificate the same as an EWS or OBC-NCL income proof?",
        questionHi: "क्या सामान्य आय प्रमाण पत्र ही EWS या OBC-NCL के लिए पर्याप्त है?",
        answerEn:
          "Not always. EWS certificates require verifying family agricultural land and residential property limits in addition to gross income below ₹8 Lakh, while Central OBC-NCL evaluates parental income excluding salary and agriculture.",
        answerHi:
          "हमेशा नहीं। EWS के लिए ₹8 लाख आय के साथ भूमि/संपत्ति की सीमाएं भी जांची जाती हैं, जबकि केंद्रीय OBC-NCL में माता-पिता की आय गणना से वेतन और कृषि आय को अलग रखा जाता है।",
      },
    ],
    dependencyLinks: [
      {
        documentName: "Proof of Identity & Residence (Accepted Options)",
        serviceSlug: "aadhaar-update",
        serviceName: "Aadhaar Enrolment & Update",
        reason: "Updated Aadhaar, Voter ID, or Ration Card helps verify applicant identity and local address during Patwari inquiry.",
      },
    ],
  },

  {
    id: "domicile-certificate",
    slug: "domicile-certificate",
    name: "Domicile / Residence Certificate",
    shortDescription: "State-issued certificate verifying permanent / continuous residence in a State or UT.",
    detailedDescription:
      "Apply via your State e-District or ServicePlus portal to prove continuous state residence for state education quotas, state government jobs, and regional welfare entitlements.",
    category: "certificates",
    authority: "State Revenue Department / Sub-Divisional Magistrate (SDM) / Tehsildar",
    scope: "STATE",
    officialServiceUrl: "https://services.india.gov.in",
    officialInformationUrl: "https://serviceonline.gov.in",
    lastVerifiedAt: "2026-12-15T00:00:00Z",
    nextReviewDate: "2027-03-15T00:00:00Z",
    verificationStatus: "VERIFICATION_DUE",
    processingTimeNote:
      "Varies by State & District (indicative ~14–21+ working days subject to revenue field verification; confirm on your State e-District portal).",
    trackingAvailable: true,
    deliveryMethod: "Digitally signed certificate download via State e-District / ServicePlus",
    fees: {
      governmentFee: 0,
      feeDisplayEn: "Varies by State (Free – ₹50+ + Stamp Fee)",
      feeDisplayHi: "राज्य अनुसार भिन्न (निःशुल्क – ₹50+ + स्टाम्प शुल्क)",
      serviceFee: 0,
      paymentMethod: "State e-District online gateway / CSC counter (check state stamp & service charges)",
      additionalChargesNote:
        "Residency thresholds (commonly 3 to 15 years), application fees, court fee stamps, and processing SLAs differ by State/UT—verify on your State portal.",
      lastVerifiedAt: "2026-12-15T00:00:00Z",
    },
    sources: [
      {
        sourceId: "src-dom-1",
        sourceUrl: "https://services.india.gov.in",
        sourceTitle: "National e-Governance Services Directory — State Domicile & Residence Portals",
        sourceAuthority: "National Informatics Centre (NIC) / State Governments",
        supportedInfo: "State portal discovery & decentralized State Domicile issuance rules",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "GOVERNMENT_PORTAL",
      },
      {
        sourceId: "src-dom-2",
        sourceUrl: "https://serviceonline.gov.in",
        sourceTitle: "ServicePlus State Revenue Citizen Service Framework",
        sourceAuthority: "MeitY / State Revenue Departments",
        supportedInfo: "Common state e-District application workflow & digital verification",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "GOVERNMENT_PORTAL",
      },
    ],
    commonMistakes: [
      "Applying without multi-year continuous stay evidence (required years range from 3 to 15+ years depending on the state)",
      "Attempting to apply on another state's portal or holding active domicile in more than one state",
      "Omitting school marksheets/bonafide certificates proving study in the state where required",
    ],
    requirementsSummary: [
      "Multi-year continuous residence proofs (Electricity/Water bills across years, Ration Card, Voter List records, Registered Land/Sale Deed)",
      "Educational certificates (Marksheets / School Leaving / Bonafide Certificate) from institutions within the state",
      "Identity Proof (Aadhaar, Voter ID, Passport, etc.) & Self-Declaration / Affidavit as prescribed by state",
      "For married applicants claiming spouse's state domicile: Marriage Certificate + spouse's domicile/residence record (per state rules)",
    ],
    eligibility: {
      minAge: 0,
      citizenship: "Citizen of India",
      residency: "Continuous residence in the applying State/UT for the state-mandated period (varies widely, commonly 3–15 years)",
      conditions: [
        "Each State/UT sets its own continuous-residence tenure and birth/schooling eligibility conditions.",
        "Generally a citizen may hold domicile of only ONE state in India at a time.",
        "Domicile certificates are typically permanent once issued, though some admissions/recruitments ask for a recently issued/QR-verifiable copy.",
      ],
    },
    processSteps: [
      {
        stepNumber: 1,
        title: "Open Your State's e-District / ServicePlus Portal",
        description:
          "Use services.india.gov.in or serviceonline.gov.in to access your state's Domicile / Residence Certificate portal (e.g., Aaple Sarkar, eDistrict, Seva Sindhu, etc.).",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "10 minutes",
      },
      {
        stepNumber: 2,
        title: "Upload Continuous Stay Proofs, School Records & Affidavit",
        description:
          "Submit Identity Proof, multi-year address bills/land deeds, school certificates, self-declaration, and pay the applicable state fee.",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "20 minutes",
      },
      {
        stepNumber: 3,
        title: "Revenue Verification & Digital Issuance",
        description:
          "Local Patwari / Revenue Officer verifies continuous stay records, followed by Tehsildar/SDM approval and digital certificate download.",
        isOnline: false,
        appointmentRequired: false,
        estimatedTime: "Varies by State SLA (indicative ~14–21+ working days)",
      },
    ],
    faqs: [
      {
        questionEn: "Does a Domicile Certificate expire, or can I hold two state domiciles?",
        questionHi: "क्या मूल निवास प्रमाण पत्र की कोई समय-सीमा होती है और क्या दो राज्यों का मूल निवास बन सकता है?",
        answerEn:
          "Domicile Certificates are generally valid for life unless you permanently relocate and surrender them—holding domicile in more than one Indian state simultaneously is not permitted. Some admission bodies may request a recent QR-verifiable reissue.",
        answerHi:
          "मूल निवास प्रमाण पत्र सामान्यतः आजीवन मान्य होता है और भारत में एक समय में केवल एक ही राज्य का मूल निवास वैध होता है। कुछ संस्थान सत्यापन हेतु हाल ही में जारी QR-सत्यापित प्रति मांग सकते हैं।",
      },
      {
        questionEn: "How many years of residence are required for Domicile?",
        questionHi: "मूल निवास प्रमाण पत्र के लिए कितने वर्षों का निवास आवश्यक होता है?",
        answerEn:
          "The required continuous residency varies strictly by state rules—commonly ranging from 3 years (e.g., Delhi NCT) up to 10–15 years in several other states. Always check your State Revenue/e-District notification.",
        answerHi:
          "आवश्यक निरंतर निवास अवधि राज्यों के नियमों के अनुसार भिन्न होती है—यह कुछ राज्यों में 3 वर्ष से लेकर अन्य राज्यों में 10–15 वर्ष तक हो सकती है। अपने राज्य के ई-डिस्ट्रिक्ट नियम अवश्य जांचें।",
      },
    ],
    dependencyLinks: [
      {
        documentName: "Continuous Residence Proof (Accepted Option)",
        serviceSlug: "voter-id",
        serviceName: "Voter ID (EPIC Card)",
        reason: "Electoral roll inclusion and Voter ID at your residence address can help substantiate long-term stay.",
      },
      {
        documentName: "Identity & Address Option",
        serviceSlug: "aadhaar-update",
        serviceName: "Aadhaar Enrolment & Update",
        reason: "Aadhaar with updated address is accepted alongside multi-year bills/deeds as primary identification.",
      },
    ],
  },

  {
    id: "caste-certificate",
    slug: "caste-certificate",
    name: "Caste Certificate (SC / ST / OBC)",
    shortDescription: "Statutory community certificate for Scheduled Caste, Scheduled Tribe, or OBC (NCL).",
    detailedDescription:
      "Issued by State Revenue / Competent Authorities (Tehsildar / SDM) via State e-District portals. Clearly distinguishes permanent SC/ST/Caste certification from annual Central OBC Non-Creamy Layer (NCL) status.",
    category: "certificates",
    authority: "State Revenue Authorities / Ministry of Social Justice & Empowerment Norms",
    scope: "STATE",
    officialServiceUrl: "https://services.india.gov.in",
    officialInformationUrl: "https://socialjustice.gov.in",
    lastVerifiedAt: "2026-12-15T00:00:00Z",
    nextReviewDate: "2027-03-15T00:00:00Z",
    verificationStatus: "VERIFICATION_REQUIRED",
    processingTimeNote:
      "Varies by State & District (indicative ~15–30+ working days depending on genealogy/archive inquiry; verify on State e-District portal).",
    trackingAvailable: true,
    deliveryMethod: "Digitally signed QR-verified certificate download via State e-District / ServicePlus",
    fees: {
      governmentFee: 0,
      feeDisplayEn: "Varies by State (Free – ₹50+ • Check e-District)",
      feeDisplayHi: "राज्य अनुसार भिन्न (निःशुल्क – ₹50+ • ई-डिस्ट्रिक्ट देखें)",
      serviceFee: 0,
      paymentMethod: "State e-District portal or CSC / citizen facilitation counter",
      additionalChargesNote:
        "Fees vary by state. OBC Non-Creamy Layer (NCL) applicants require annual financial assessment; State OBC list vs Central OBC list formats differ.",
      lastVerifiedAt: "2026-12-15T00:00:00Z",
    },
    sources: [
      {
        sourceId: "src-caste-1",
        sourceUrl: "https://socialjustice.gov.in",
        sourceTitle: "Central SC/OBC Guidelines & Non-Creamy Layer (NCL) Income Exclusion Norms",
        sourceAuthority: "Ministry of Social Justice & Empowerment / DoPT",
        supportedInfo: "SC/ST/OBC reservation lists, ₹8 Lakh NCL salary/agriculture exclusion & Class I/Group A officer test",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "OFFICIAL_NOTIFICATION",
      },
      {
        sourceId: "src-caste-2",
        sourceUrl: "https://services.india.gov.in",
        sourceTitle: "State e-District Caste Certificate Portal Directory",
        sourceAuthority: "NIC / State Governments",
        supportedInfo: "State e-District routing for SC/ST/OBC issuance",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "GOVERNMENT_PORTAL",
      },
    ],
    commonMistakes: [
      "Applying for a State OBC certificate instead of Central Government OBC-NCL format when applying for UPSC/SSC/NEET/Central universities",
      "Confusing lifetime Caste status with OBC Non-Creamy Layer (NCL) certification—NCL status generally expires every year (1 financial year)",
      "Misunderstanding the ₹8 Lakh NCL test (under DoPT rules, parents' salary & agricultural income are excluded from the ₹8 Lakh ceiling, while Class I/Group A officer rules apply separately)",
      "Missing ancestral/paternal community records prior to the state/central cutoff year",
    ],
    requirementsSummary: [
      "Community Lineage Proof: Father's or paternal relative's Caste Certificate / pre-cutoff revenue/school archive record",
      "Genealogy (Vanshavali) & Self-Declaration / Affidavit as prescribed by state revenue rules",
      "Identity & Residence Proof showing ordinary/cutoff residency in the issuing state",
      "For OBC Non-Creamy Layer (NCL): Latest parental income/tax records & service status details (to verify DoPT NCL criteria)",
    ],
    eligibility: {
      minAge: 0,
      citizenship: "Citizen of India",
      residency: "Residing in / origin tracing to the issuing state per constitutional notification lists",
      conditions: [
        "Applicant's community must appear in the notified State or Central SC / ST / OBC list.",
        "SC/ST/Caste status is permanent (lifetime), whereas OBC Non-Creamy Layer (NCL) status requires periodic/annual renewal.",
        "Under Central OBC-NCL norms: gross parental income from non-salary/non-agriculture sources must be below ₹8 Lakh/year for 3 consecutive years, and parents must not trigger Class I/Group A creamy layer criteria.",
      ],
    },
    processSteps: [
      {
        stepNumber: 1,
        title: "Verify Central vs State Format & Open State e-District Portal",
        description:
          "Choose State or Central format (and SC/ST vs OBC-NCL) via services.india.gov.in or your State e-District portal.",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "10 minutes",
      },
      {
        stepNumber: 2,
        title: "Upload Paternal Records, Residence Proof & NCL Income Proofs",
        description:
          "Attach paternal caste/land records, genealogy declaration, PoI/PoA, and parental income/service records (for OBC-NCL), then pay any applicable state fee.",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "20–25 minutes",
      },
      {
        stepNumber: 3,
        title: "Revenue Verification & Magistrate Digital Issuance",
        description:
          "Patwari/Revenue Inspector verifies archives and genealogy, followed by Tehsildar/SDM issuance of the QR-verifiable certificate.",
        isOnline: false,
        appointmentRequired: false,
        estimatedTime: "Varies by State SLA (indicative ~15–30+ working days)",
      },
    ],
    faqs: [
      {
        questionEn: "Does a Caste Certificate expire, and how often is OBC-NCL renewed?",
        questionHi: "क्या जाति प्रमाण पत्र की वैधता समाप्त होती है और OBC-NCL का नवीनीकरण कब होता है?",
        answerEn:
          "An SC, ST, or base Caste Certificate is a lifetime document because caste by birth does not change. However, OBC Non-Creamy Layer (NCL) eligibility must generally be renewed annually (valid ~1 year / latest financial year) for admissions and jobs.",
        answerHi:
          "SC, ST या मूल जाति प्रमाण पत्र आजीवन वैध रहता है। हालांकि, OBC नॉन-क्रीमी लेयर (NCL) प्रमाण पत्र आमतौर पर केवल 1 वर्ष (संबंधित वित्तीय वर्ष) के लिए वैध होता है और इसे नवीनीकृत कराना होता है।",
      },
      {
        questionEn: "How is the ₹8 Lakh OBC Non-Creamy Layer limit calculated?",
        questionHi: "OBC नॉन-क्रीमी लेयर (NCL) की ₹8 लाख सीमा की गणना कैसे होती है?",
        answerEn:
          "Under DoPT guidelines, income from parents' salary and agriculture is EXCLUDED when testing the ₹8 Lakh ceiling (only other income/wealth over 3 consecutive years is counted). However, children of Group A / Class I central/state officers (and equivalent criteria) fall in the creamy layer regardless of other income.",
        answerHi:
          "DoPT दिशानिर्देशों के तहत ₹8 लाख सीमा में माता-पिता के वेतन और कृषि आय को छोड़कर अन्य स्रोतों से 3 वर्षों की आय देखी जाती है। हालांकि, Group A / Class I अधिकारियों के बच्चे क्रीमी लेयर में आते हैं।",
      },
    ],
    dependencyLinks: [
      {
        documentName: "Family Income Proof (State Income Certificate / Tax Records)",
        serviceSlug: "income-certificate",
        serviceName: "Income Certificate",
        reason: "OBC Non-Creamy Layer (NCL) applicants commonly submit a recent State Income Certificate alongside parental income/service details.",
      },
      {
        documentName: "Proof of Residence / Stay",
        serviceSlug: "domicile-certificate",
        serviceName: "Domicile / Residence Certificate",
        reason: "Supports state residency verification where multi-year/cutoff domicile records are required by Tehsil authorities.",
      },
    ],
  },

  {
    id: "character-certificate",
    slug: "character-certificate",
    name: "Character Certificate & Police Clearance (PCC)",
    shortDescription: "Police Verification / Character Certificate (State CCTNS) and Foreign PCC (Passport Seva).",
    detailedDescription:
      "Two separate channels apply: use your State Police Citizen Portal (linked via digitalpolice.gov.in CCTNS) for domestic employment or background verification, or Passport Seva (passportindia.gov.in, ₹500) for foreign visas, emigration, or PR Police Clearance.",
    category: "certificates",
    authority: "State Police Departments (CCTNS) / Ministry of External Affairs (for Foreign PCC)",
    scope: "CONCURRENT",
    officialServiceUrl: "https://digitalpolice.gov.in",
    officialInformationUrl: "https://www.passportindia.gov.in",
    lastVerifiedAt: "2026-12-15T00:00:00Z",
    nextReviewDate: "2027-03-15T00:00:00Z",
    verificationStatus: "VERIFIED_RECENTLY",
    processingTimeNote:
      "Indicative (varies by state/purpose): Domestic State Police typically ~7–20+ working days subject to beat inquiry; Passport Seva PCC depends on PSK slot & police verification.",
    trackingAvailable: true,
    deliveryMethod: "Digital PDF download (State Police CCTNS portal) or PSK/postal issue (Passport Seva PCC)",
    fees: {
      governmentFee: 500,
      feeDisplayEn: "₹500 (Passport Seva Foreign PCC) • ₹100–₹500+ (State Domestic PCC)",
      feeDisplayHi: "₹500 (पासपोर्ट सेवा विदेशी PCC) • ₹100–₹500+ (राज्य घरेलू PCC)",
      serviceFee: 0,
      paymentMethod: "State Police Citizen Portal gateway (domestic) or Passport Seva Portal (foreign visa PCC)",
      additionalChargesNote:
        "Foreign visa/immigration PCC on Passport Seva is ₹500 (+ gateway charges). Domestic Character Certificates are handled by individual State Police CCTNS portals and fees vary by state (verify locally).",
      feeBreakdown: [
        {
          channelEn: "State Police CCTNS Citizen Portal (Domestic Jobs / Local Verification)",
          channelHi: "राज्य पुलिस CCTNS पोर्टल (घरेलू नौकरी / स्थानीय सत्यापन)",
          modeEn: "Applied via respective State/UT Police portal listed on digitalpolice.gov.in",
          modeHi: "digitalpolice.gov.in से संबंधित राज्य पुलिस पोर्टल पर आवेदन",
          gstNoteEn: "Varies by State Police rules",
          gstNoteHi: "राज्य पुलिस नियमों के अनुसार भिन्न",
          totalFeeEn: "Varies by State (often ₹100 – ₹500)",
          totalFeeHi: "राज्य अनुसार भिन्न (आमतौर पर ₹100 – ₹500)",
        },
        {
          channelEn: "Passport Seva Portal (passportindia.gov.in — Foreign Visa / PR / Emigration PCC)",
          channelHi: "पासपोर्ट सेवा पोर्टल (विदेशी वीज़ा / PR / इमिग्रेशन PCC)",
          modeEn: "Requires valid Indian Passport + PSK/POPSK appointment",
          modeHi: "वैध भारतीय पासपोर्ट + PSK/POPSK अपॉइंटमेंट अनिवार्य",
          gstNoteEn: "+ Bank/gateway charges if any",
          gstNoteHi: "+ बैंक/गेटवे शुल्क (यदि लागू हो)",
          totalFeeEn: "₹500",
          totalFeeHi: "₹500",
        },
      ],
      lastVerifiedAt: "2026-12-15T00:00:00Z",
    },
    sources: [
      {
        sourceId: "src-pol-1",
        sourceUrl: "https://digitalpolice.gov.in",
        sourceTitle: "CCTNS Digital Police Portal — State Police Citizen Service Portals",
        sourceAuthority: "Ministry of Home Affairs / NCRB / State Police",
        supportedInfo: "Domestic Character Certificate & Antecedent Verification routing to State CCTNS portals & fee variance (₹100–₹500)",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "GOVERNMENT_PORTAL",
      },
      {
        sourceId: "src-pol-2",
        sourceUrl: "https://www.passportindia.gov.in",
        sourceTitle: "Passport Seva — Apply for Police Clearance Certificate (PCC) Guidelines & Fee",
        sourceAuthority: "CPV Division, Ministry of External Affairs",
        supportedInfo: "Foreign visa/immigration/PR PCC channel, PSK/POPSK biometrics appointment & ₹500 official fee",
        retrievedAt: "2026-12-15T00:00:00Z",
        verifiedAt: "2026-12-15T00:00:00Z",
        verifiedBy: "DocumentGuide Research Desk",
        sourceType: "GOVERNMENT_PORTAL",
      },
    ],
    commonMistakes: [
      "Applying on a State Police portal for a foreign work/PR visa PCC—embassies normally require Passport Seva (MEA) PCC",
      "Being unavailable at the declared current address during police beat officer physical verification",
      "Omitting two local neighborhood referee details/signatures where mandated by State Police forms",
    ],
    requirementsSummary: [
      "For Domestic State Police CCTNS: Identity & Present Address Proof (Aadhaar, Voter ID, Passport, etc.) + Recent Photo",
      "For Domestic State Police CCTNS: Two local neighborhood reference contacts/signatures (as required by state portal) + employer/purpose letter if applicable",
      "For Foreign Visa / Emigration PCC: Valid Indian Passport (original + self-attested copies) & visa/sponsor proof at PSK/POPSK",
    ],
    eligibility: {
      minAge: 18,
      citizenship: "Citizen of India (or eligible foreign national residing in India for residence-period clearance)",
      residency: "Residing within local police station jurisdiction (domestic) or holding valid Indian Passport (Passport Seva PCC)",
      conditions: [
        "Choose channel by purpose: Domestic employment/local character checks go through State Police CCTNS; foreign employment/PR/visa PCC goes through Passport Seva.",
        "Applicant must have no pending criminal convictions or active non-bailable warrants obstructing clearance.",
        "Physical presence or local verification by the police beat officer at your declared address is commonly required.",
      ],
    },
    processSteps: [
      {
        stepNumber: 1,
        title: "Choose Channel (State CCTNS Domestic vs Passport Seva Foreign PCC)",
        description:
          "Use digitalpolice.gov.in to open your State Police Citizen Portal for domestic needs (varies by state, often ₹100–₹500), OR apply at passportindia.gov.in (₹500) for foreign visas/emigration.",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "10 minutes",
      },
      {
        stepNumber: 2,
        title: "Submit Application, Proofs & Fee (Plus PSK Slot for Foreign PCC)",
        description:
          "Upload identity/address proof, photograph, and referee details (domestic), or pay ₹500 and book a PSK/POPSK appointment with your original passport (foreign PCC).",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "15–20 minutes",
      },
      {
        stepNumber: 3,
        title: "Police Station Record Scan & Address Verification",
        description:
          "CCTNS / DCRB criminal database check and local police station address inquiry (beat constable visit where required).",
        isOnline: false,
        appointmentRequired: false,
        estimatedTime: "Indicative: ~7–20+ working days",
      },
      {
        stepNumber: 4,
        title: "Download Digital Certificate / Collect Signed PCC",
        description:
          "Download digitally signed Character Certificate from State Police portal or collect/receive Passport Seva PCC.",
        isOnline: true,
        appointmentRequired: false,
        estimatedTime: "Subject to police clearance",
      },
    ],
    faqs: [
      {
        questionEn: "Should I apply through State Police CCTNS or Passport Seva for a PCC?",
        questionHi: "मुझे PCC के लिए राज्य पुलिस (CCTNS) पोर्टल से आवेदन करना चाहिए या पासपोर्ट सेवा से?",
        answerEn:
          "Apply via Passport Seva (passportindia.gov.in, ₹500 fee, PSK visit required) if the PCC is for a foreign visa, overseas job, emigration, or PR. Use your State Police Citizen Portal (via digitalpolice.gov.in) for domestic Indian jobs, tenant checks, or local licensing.",
        answerHi:
          "विदेशी वीज़ा, विदेश में नौकरी, इमिग्रेशन या PR के लिए पासपोर्ट सेवा (passportindia.gov.in, शुल्क ₹500) से आवेदन करें। भारत के भीतर नौकरी, किरायेदार सत्यापन या स्थानीय कार्यों के लिए राज्य पुलिस CCTNS पोर्टल उपयोग करें।",
      },
      {
        questionEn: "Will a police officer visit my home and how long is a PCC valid?",
        questionHi: "क्या पुलिस अधिकारी घर आते हैं और PCC की वैधता कितनी होती है?",
        answerEn:
          "Yes, local police stations commonly conduct a beat-officer visit to confirm you live at the stated address (for Passport Seva PCC, verification rules depend on passport address match). PCC validity is not a single statutory lifetime period—employers and embassies typically require one issued within the last 3 to 6 months.",
        answerHi:
          "हाँ, सामान्यतः स्थानीय पुलिस बीट अधिकारी पते की पुष्टि हेतु घर का दौरा करते हैं। PCC की कोई स्थायी कानूनी अवधि नहीं होती; नियोक्ता और दूतावास आमतौर पर पिछले 3 से 6 महीनों के भीतर जारी प्रमाण पत्र मांगते हैं।",
      },
    ],
    dependencyLinks: [
      {
        documentName: "Valid Indian Passport (for Foreign Visa PCC) or Identity Proof",
        serviceSlug: "passport",
        serviceName: "Indian Passport",
        reason: "Passport Seva PCC for foreign visa/immigration strictly requires holding a valid Indian Passport.",
      },
      {
        documentName: "Proof of Present Address (Accepted Options)",
        serviceSlug: "aadhaar-update",
        serviceName: "Aadhaar Enrolment & Update",
        reason: "Aadhaar, Voter ID, or Passport matching your present address helps local police beat verification.",
      },
    ],
  },
];
