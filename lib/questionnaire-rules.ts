import {
  ServiceQuestion,
  ChecklistResult,
} from "@/types/questionnaire";

export const SERVICE_QUESTIONS: Record<string, ServiceQuestion[]> = {
  "pan-card": [
    {
      id: "pan_type",
      serviceId: "pan-card",
      titleEn: "Which PAN service do you need?",
      titleHi: "आपको कौन सी पैन सेवा चाहिए?",
      subtitleEn: "Select the option that matches your age and application goal.",
      subtitleHi: "अपनी आयु और आवेदन के उद्देश्य के अनुसार सही विकल्प चुनें।",
      options: [
        {
          id: "instant_epan",
          labelEn: "Instant e-PAN — Adults 18+ Only (Free, Digital Only)",
          labelHi: "तत्काल ई-पैन — केवल 18+ वयस्क (निःशुल्क, केवल डिजिटल)",
          descriptionEn:
            "For adult first-time applicants on incometax.gov.in using Aadhaar OTP & DigiLocker. NOT available for minors. Fee: ₹0.",
          descriptionHi:
            "केवल 18+ वयस्क नए आवेदकों के लिए incometax.gov.in पर आधार OTP और डिजिलॉकर से। नाबालिगों के लिए उपलब्ध नहीं। शुल्क: ₹0।",
        },
        {
          id: "minor_pan",
          labelEn: "New PAN for a Minor (Under 18, via Parent / Guardian)",
          labelHi: "नाबालिग (18 वर्ष से कम) के लिए नया पैन (माता-पिता / अभिभावक द्वारा)",
          descriptionEn:
            "Form 93 (Part E Representative Assessee) via Protean / UTIITSL. India dispatch: ₹101 (paperless) or ₹107 (physical docs, ₹91 + 18% GST).",
          descriptionHi:
            "Protean / UTIITSL पर फॉर्म 93 (भाग E प्रतिनिधि करदाता) द्वारा। भारत: ₹101 (पेपरलेस) या ₹107 (भौतिक दस्तावेज़, ₹91 + 18% GST)।",
        },
        {
          id: "physical_pan",
          labelEn: "New Physical PAN Card — Adult Indian Citizen (Form 93)",
          labelHi: "नया भौतिक पैन कार्ड — वयस्क भारतीय नागरिक (फॉर्म 93)",
          descriptionEn:
            "PVC card + e-PAN via Protean / UTIITSL. India dispatch: ₹101 (paperless) or ₹107 (physical docs, ₹91 + 18% GST); Foreign: ₹1,011–₹1,017.",
          descriptionHi:
            "Protean / UTIITSL द्वारा पीवीसी कार्ड + ई-पैन। भारत: ₹101 (पेपरलेस) या ₹107 (भौतिक, ₹91 + 18% GST); विदेश: ₹1,011–₹1,017।",
        },
        {
          id: "reprint_only",
          labelEn: "Reprint Lost / Damaged Physical PAN Card (No Changes)",
          labelHi: "खोए / क्षतिग्रस्त भौतिक पैन कार्ड का पुनर्मुद्रण (बिना बदलाव)",
          descriptionEn:
            "Duplicate physical card with existing PAN data via Protean / UTIITSL. Fee: ₹50 (India, incl. GST); ₹959 (Abroad).",
          descriptionHi:
            "मौजूदा विवरण के साथ डुप्लीकेट भौतिक कार्ड। शुल्क: ₹50 (भारत, GST सहित); ₹959 (विदेश)।",
        },
        {
          id: "correction_pan",
          labelEn: "Correction / Update in Existing PAN Details (Form PAN CR-01)",
          labelHi: "मौजूदा पैन विवरण में सुधार / अपडेट (फॉर्म PAN CR-01)",
          descriptionEn:
            "Update name, DOB, photo, signature or minor-to-major transition via Protean / UTIITSL. India: ₹101 (paperless) or ₹107 (physical, incl. 18% GST).",
          descriptionHi:
            "नाम, जन्मतिथि, फोटो, हस्ताक्षर या वयस्क अपडेट। भारत: ₹101 (पेपरलेस) या ₹107 (भौतिक, 18% GST सहित)।",
        },
      ],
    },
    {
      id: "aadhaar_linked",
      serviceId: "pan-card",
      titleEn: "Is your (or guardian's) mobile number linked to Aadhaar for OTP?",
      titleHi: "क्या आपका (या अभिभावक का) मोबाइल नंबर OTP हेतु आधार से लिंक है?",
      subtitleEn: "Paperless e-KYC/e-Sign requires Aadhaar OTP (otherwise physical document mode ₹107 applies).",
      subtitleHi: "पेपरलेस ई-केवाईसी/ई-साइन के लिए आधार OTP आवश्यक है (अन्यथा भौतिक दस्तावेज़ मोड ₹107 लागू होगा)।",
      options: [
        {
          id: "yes_linked",
          labelEn: "Yes, active and receives Aadhaar OTP",
          labelHi: "हाँ, सक्रिय है और आधार OTP प्राप्त होता है",
          descriptionEn: "Enables Instant e-PAN (₹0, adults 18+ only) or paperless Protean/UTIITSL filing (₹101 India).",
          descriptionHi: "तत्काल ई-पैन (₹0, केवल 18+ वयस्क) या पेपरलेस Protean/UTIITSL आवेदन (₹101 भारत) संभव है।",
        },
        {
          id: "not_linked",
          labelEn: "No, or applying with physical supporting documents",
          labelHi: "नहीं, या भौतिक दस्तावेज़ों के साथ आवेदन कर रहे हैं",
          descriptionEn: "Cannot use Instant e-PAN. Apply via Form 93 / PAN CR-01 with physical proofs (₹107 India, incl. 18% GST).",
          descriptionHi: "तत्काल ई-पैन संभव नहीं। भौतिक प्रमाणों सहित फॉर्म 93 / PAN CR-01 से आवेदन करें (₹107 भारत, 18% GST सहित)।",
        },
      ],
    },
  ],

  "passport": [
    {
      id: "passport_type",
      serviceId: "passport",
      titleEn: "What is your passport application type?",
      titleHi: "आपके पासपोर्ट आवेदन का प्रकार क्या है?",
      options: [
        {
          id: "fresh",
          labelEn: "Fresh Passport (First-time applicant)",
          labelHi: "नया पासपोर्ट (पहली बार आवेदन)",
          descriptionEn: "Never held an Indian passport before (10% fee discount for fresh age ≤8 or >60).",
          descriptionHi: "पहले कभी भारतीय पासपोर्ट नहीं बना है (≤8 या >60 आयु के नए आवेदन पर 10% छूट)।",
        },
        {
          id: "reissue",
          labelEn: "Re-issue / Renewal of Existing Passport",
          labelHi: "पासपोर्ट पुनर्निर्गम / नवीनीकरण (Re-issue)",
          descriptionEn: "Expiry due, pages exhausted, or change of personal particulars / ECR deletion.",
          descriptionHi: "वैधता समाप्त होने, पृष्ठ भरने या विवरण/ECR अपडेट करने हेतु।",
        },
        {
          id: "lost_damaged",
          labelEn: "Replacement for Lost / Damaged / Stolen Passport",
          labelHi: "खोए / क्षतिग्रस्त / चोरी पासपोर्ट का प्रतिस्थापन",
          descriptionEn: "Higher replacement fee applies (Adult 36p: ₹5,000 Normal / ₹7,500 Tatkaal).",
          descriptionHi: "प्रतिस्थापन शुल्क लागू (वयस्क 36 पृष्ठ: ₹5,000 सामान्य / ₹7,500 तत्काल)।",
        },
      ],
    },
    {
      id: "applicant_category",
      serviceId: "passport",
      titleEn: "Select applicant age & passport booklet size:",
      titleHi: "आवेदक की आयु और पासपोर्ट पुस्तिका का आकार चुनें:",
      options: [
        {
          id: "adult_36",
          labelEn: "Adult 18+ (or Minor 15–18 opting 10-yr) — 36 Pages",
          labelHi: "वयस्क 18+ (या 10-वर्ष चुनने वाले 15–18 नाबालिग) — 36 पृष्ठ",
          descriptionEn: "10-year validity. Normal Fee: ₹2,500 (w.e.f. 1 July 2026).",
          descriptionHi: "10 वर्ष की वैधता। सामान्य शुल्क: ₹2,500 (1 जुलाई 2026 से लागू)।",
        },
        {
          id: "adult_60",
          labelEn: "Adult Jumbo Booklet — 60 Pages",
          labelHi: "वयस्क जम्बो पुस्तिका — 60 पृष्ठ",
          descriptionEn: "10-year validity for frequent travellers. Normal Fee: ₹3,500.",
          descriptionHi: "अधिक यात्रा करने वालों के लिए। सामान्य शुल्क: ₹3,500।",
        },
        {
          id: "minor_36",
          labelEn: "Minor (Below 18 Years) — 36 Pages (5-yr / till 18)",
          labelHi: "नाबालिग (18 वर्ष से कम) — 36 पृष्ठ (5 वर्ष / 18 तक)",
          descriptionEn: "Requires parental Annexure D / C consent. Normal Fee: ₹1,750.",
          descriptionHi: "माता-पिता की सहमति (Annexure D / C) आवश्यक। सामान्य शुल्क: ₹1,750।",
        },
      ],
    },
    {
      id: "scheme_type",
      serviceId: "passport",
      titleEn: "Which processing scheme do you require?",
      titleHi: "आपको कौन सी प्रसंस्करण योजना चाहिए?",
      options: [
        {
          id: "normal",
          labelEn: "Normal Scheme (Standard RPO & Verification Queue)",
          labelHi: "सामान्य योजना (Normal Scheme)",
          descriptionEn: "Pre-PV or Post-PV depending on eligibility; no extra Tatkaal surcharge.",
          descriptionHi: "पात्रता के अनुसार Pre-PV या Post-PV; कोई अतिरिक्त तत्काल शुल्क नहीं।",
        },
        {
          id: "tatkaal",
          labelEn: "Tatkaal Scheme (Priority Dispatch, +₹2,500 Surcharge)",
          labelHi: "तत्काल योजना (प्राथमिकता प्रेषण, +₹2,500 अतिरिक्त)",
          descriptionEn: "Typically Post-PV dispatch in ~1–3 working days subject to approval (+₹2,500 above Normal fee).",
          descriptionHi: "स्वीकृति के बाद सामान्यतः ~1–3 कार्य दिवस में प्रेषण (+₹2,500 अतिरिक्त शुल्क)।",
        },
      ],
    },
  ],

  "aadhaar-update": [
    {
      id: "update_field",
      serviceId: "aadhaar-update",
      titleEn: "Which Aadhaar service or update do you need?",
      titleHi: "आपको कौन सी आधार सेवा या अपडेट चाहिए?",
      options: [
        {
          id: "doc_update",
          labelEn: "PoI / PoA Document Re-verification (No Field Change)",
          labelHi: "PoI / PoA दस्तावेज़ पुनर्सत्यापन (बिना विवरण बदले)",
          descriptionEn: "Free (₹0) online on myAadhaar till 14 June 2027 (₹75 at Aadhaar Centre).",
          descriptionHi: "14 जून 2027 तक myAadhaar पर ऑनलाइन निःशुल्क (₹0); केंद्र पर ₹75।",
        },
        {
          id: "address_only",
          labelEn: "Address / Demographic Update (Name, DOB, Gender, Address)",
          labelHi: "पता / जनसांख्यिकीय अपडेट (नाम, जन्मतिथि, लिंग, पता)",
          descriptionEn: "Address works online via OTP or at centres. Standalone Demographic Fee: ₹75.",
          descriptionHi: "पता OTP से ऑनलाइन या केंद्र पर अपडेट होता है। एकल जनसांख्यिकीय शुल्क: ₹75।",
        },
        {
          id: "mobile_number",
          labelEn: "Link or Change Mobile Number / Email",
          labelHi: "मोबाइल नंबर या ईमेल जोड़ना / बदलना",
          descriptionEn: "Centre biometric scan required for mobile (no document needed; ₹75). Old mobile OTP NOT needed.",
          descriptionHi: "केंद्र पर बायोमेट्रिक स्कैन से मोबाइल जुड़ता है (₹75, दस्तावेज़ नहीं चाहिए; पुराना OTP आवश्यक नहीं)।",
        },
        {
          id: "biometrics_adult",
          labelEn: "Biometric Update (Adult / Age 18+)",
          labelHi: "बायोमेट्रिक अपडेट (वयस्क / 18+ वर्ष)",
          descriptionEn: "Fingerprints, iris, or photo at Aadhaar Centre. Fee: ₹125 (demographic edits included free).",
          descriptionHi: "आधार केंद्र पर फिंगरप्रिंट, आइरिस या फोटो अपडेट। शुल्क: ₹125।",
        },
        {
          id: "biometrics_child",
          labelEn: "Child Mandatory Biometric Update (Age 5–7, 15–17, or 7–15 Waiver)",
          labelHi: "बच्चों का अनिवार्य बायोमेट्रिक अपडेट (5–7, 15–17 व 7–15 वर्ष छूट)",
          descriptionEn: "Standalone child MBU is ₹0 (5–7 & 15–17 always free; 7–15 waived till 30 Sep 2027).",
          descriptionHi: "एकल बाल MBU निःशुल्क (₹0): 5–7 व 15–17 हमेशा; 7–15 वर्ष 30 सितं 2027 तक निःशुल्क।",
        },
        {
          id: "new_enrolment_or_pvc",
          labelEn: "New Aadhaar Enrolment (₹0) or Order PVC Card (₹75)",
          labelHi: "नया आधार नामांकन (₹0) या पीवीसी कार्ड ऑर्डर (₹75)",
          descriptionEn: "New enrolment is free at centres; wallet PVC card order online is ₹75 incl. GST & Speed Post.",
          descriptionHi: "नया नामांकन केंद्र पर निःशुल्क है; ऑनलाइन पीवीसी कार्ड ऑर्डर ₹75 (GST व डाक सहित)।",
        },
      ],
    },
  ],

  "driving-licence": [
    {
      id: "dl_stage",
      serviceId: "driving-licence",
      titleEn: "Which stage of Driving Licence do you need?",
      titleHi: "आपको ड्राइविंग लाइसेंस का कौन सा चरण चाहिए?",
      options: [
        {
          id: "learner_llr",
          labelEn: "Stage 1: Learner's Licence (LL — Valid 6 Months)",
          labelHi: "चरण 1: लर्नर लाइसेंस (LL — 6 माह वैध)",
          descriptionEn: "CMVR central fee (1 class): ₹200 (₹150 issue + ₹50 test) + state smart-card/service charges.",
          descriptionHi: "CMVR केंद्रीय शुल्क (1 श्रेणी): ₹200 (₹150 जारी + ₹50 टेस्ट) + राज्य शुल्क।",
        },
        {
          id: "permanent_dl",
          labelEn: "Stage 2: Permanent Driving Licence (DL — Min 30 Days Post-LL)",
          labelHi: "चरण 2: स्थायी ड्राइविंग लाइसेंस (DL — LL के 30 दिन बाद)",
          descriptionEn: "CMVR central fee (1 class): ₹500 (₹200 issue + ₹300 skill test) + state card/postal charges.",
          descriptionHi: "CMVR केंद्रीय शुल्क (1 श्रेणी): ₹500 (₹200 जारी + ₹300 कौशल परीक्षा) + राज्य शुल्क।",
        },
      ],
    },
    {
      id: "dl_age_category",
      serviceId: "driving-licence",
      titleEn: "Select applicant age & vehicle category:",
      titleHi: "आवेदक की आयु और वाहन श्रेणी चुनें:",
      options: [
        {
          id: "under_40_non_transport",
          labelEn: "Age 18–39 (or 16–17 Gearless ≤50cc w/ Parental Consent) — Private",
          labelHi: "आयु 18–39 (या अभिभावक सहमति से 16–17 बिना गियर ≤50cc) — निजी",
          descriptionEn: "Uses Form 1 Self-Declaration of Physical Fitness (no doctor certificate ordinarily needed).",
          descriptionHi: "फॉर्म 1 स्व-घोषणा लागू (सामान्यतः डॉक्टर के मेडिकल प्रमाणपत्र की आवश्यकता नहीं)।",
        },
        {
          id: "age_40_or_transport",
          labelEn: "Age 40+ Years OR Commercial / Transport Vehicle Class",
          labelHi: "आयु 40+ वर्ष या व्यावसायिक (Transport) वाहन श्रेणी",
          descriptionEn: "Form 1A Medical Certificate signed by a registered medical practitioner is mandatory.",
          descriptionHi: "पंजीकृत डॉक्टर द्वारा हस्ताक्षरित मेडिकल सर्टिफिकेट फॉर्म 1A अनिवार्य है।",
        },
      ],
    },
  ],

  "voter-id": [
    {
      id: "voter_action",
      serviceId: "voter-id",
      titleEn: "What voter service do you want to perform?",
      titleHi: "आप कौन सी मतदाता सेवा का उपयोग करना चाहते हैं?",
      options: [
        {
          id: "form6_new",
          labelEn: "New Voter Registration (Form 6 — Age 18+ or 17+ Advance)",
          labelHi: "नया मतदाता पंजीकरण (फॉर्म 6 — 18+ या 17+ अग्रिम आवेदन)",
          descriptionEn: "4 qualifying dates: 1 Jan, 1 Apr, 1 Jul, 1 Oct. Aadhaar (Form 6B) & relative EPIC optional. Fee: ₹0.",
          descriptionHi: "4 अर्हक तिथियां: 1 जन, 1 अप्रै, 1 जुल, 1 अक्टू। आधार (6B) व परिवार का EPIC वैकल्पिक। शुल्क: ₹0।",
        },
        {
          id: "form8_shifting",
          labelEn: "Shift Residence / Correct Details / Replacement EPIC / PwD (Form 8)",
          labelHi: "निवास बदलना / सुधार / रिप्लेसमेंट EPIC / PwD चिह्न (फॉर्म 8)",
          descriptionEn: "Unified ECI form for roll transfer, corrections, duplicate EPIC, or PwD marking. Fee: ₹0.",
          descriptionHi: "स्थानांतरण, सुधार, डुप्लीकेट कार्ड या PwD चिह्न के लिए एकीकृत फॉर्म। शुल्क: ₹0।",
        },
        {
          id: "form6a_overseas",
          labelEn: "Overseas Indian (NRI) Voter Registration (Form 6A)",
          labelHi: "प्रवासी भारतीय (NRI) मतदाता पंजीकरण (फॉर्म 6A)",
          descriptionEn: "For Indian citizens living abroad holding a valid Indian passport. Fee: ₹0.",
          descriptionHi: "वैध भारतीय पासपोर्ट धारक प्रवासी भारतीय नागरिकों के लिए। शुल्क: ₹0।",
        },
      ],
    },
  ],

  "birth-certificate": [
    {
      id: "birth_place",
      serviceId: "birth-certificate",
      titleEn: "Where did the birth take place?",
      titleHi: "जन्म कहाँ हुआ था?",
      options: [
        {
          id: "hospital",
          labelEn: "Institutional / Hospital Birth in India",
          labelHi: "भारत में अस्पताल / चिकित्सा संस्थान में जन्म",
          descriptionEn: "Hospital submits Form 1 Birth Report to local Registrar (CRS / State Portal).",
          descriptionHi: "अस्पताल स्थानीय रजिस्ट्रार को फॉर्म 1 जन्म रिपोर्ट प्रेषित करता है।",
        },
        {
          id: "home",
          labelEn: "Home / Non-Institutional Birth in India",
          labelHi: "भारत में घर पर जन्म",
          descriptionEn: "Requires family declaration, witness statements & ASHA/Anganwadi/Ward verification.",
          descriptionHi: "परिवार की घोषणा, गवाह और आशा/आंगनवाड़ी/वार्ड सत्यापन आवश्यक।",
        },
        {
          id: "abroad",
          labelEn: "Born Abroad to Indian Citizen Parents",
          labelHi: "विदेश में भारतीय माता-पिता के यहाँ जन्म",
          descriptionEn: "Register locally abroad and via Indian Embassy/Consulate (not domestic CRS).",
          descriptionHi: "पहले स्थानीय देश में व फिर भारतीय दूतावास में पंजीकरण (घरेलू CRS पर नहीं)।",
        },
      ],
    },
    {
      id: "birth_delay",
      serviceId: "birth-certificate",
      titleEn: "How much time has elapsed since the birth?",
      titleHi: "जन्म के बाद कितना समय बीत चुका है?",
      options: [
        {
          id: "within_21_days",
          labelEn: "Within 21 Days (Ordinary Registration)",
          labelHi: "21 दिनों के भीतर (सामान्य पंजीकरण)",
          descriptionEn: "Statutory registration is FREE (₹0) under RBD Act, 1969 (copy fee varies by state).",
          descriptionHi: "RBD अधिनियम के तहत पंजीकरण निःशुल्क (₹0) है (प्रति शुल्क राज्य अनुसार भिन्न)।",
        },
        {
          id: "days_22_to_30",
          labelEn: "Between 22 and 30 Days",
          labelHi: "22 से 30 दिनों के बीच",
          descriptionEn: "Local Registrar registers with state-prescribed late fee.",
          descriptionHi: "स्थानीय रजिस्ट्रार द्वारा राज्य-निर्धारित विलंब शुल्क के साथ पंजीकरण।",
        },
        {
          id: "days_31_to_1yr",
          labelEn: "Between 31 Days and 1 Year",
          labelHi: "31 दिन से 1 वर्ष के बीच",
          descriptionEn: "Requires written permission from District Registrar/prescribed authority + affidavit + late fee.",
          descriptionHi: "जिला रजिस्ट्रार/निर्धारित अधिकारी की लिखित अनुमति + हलफनामा + विलंब शुल्क।",
        },
        {
          id: "delayed_after_year",
          labelEn: "More than 1 Year Old (Delayed Registration)",
          labelHi: "1 वर्ष से अधिक विलंबित पंजीकरण",
          descriptionEn: "Requires Non-Availability Certificate (NAC), affidavit & SDM/Executive Magistrate order.",
          descriptionHi: "अनुपलब्धता प्रमाण पत्र (NAC), हलफनामा व SDM/कार्यपालक मजिस्ट्रेट का आदेश अनिवार्य।",
        },
      ],
    },
  ],

  "income-certificate": [
    {
      id: "income_type",
      serviceId: "income-certificate",
      titleEn: "What is the primary family income source?",
      titleHi: "परिवार की आय का मुख्य स्रोत क्या है?",
      options: [
        {
          id: "salaried",
          labelEn: "Salaried / Government or Private Employee",
          labelHi: "वेतनभोगी / सरकारी या निजी कर्मचारी",
          descriptionEn: "Form 16, ITR-V, or latest salary slips required on your State e-District portal.",
          descriptionHi: "राज्य ई-डिस्ट्रिक्ट पोर्टल पर फॉर्म 16, आईटीआर या वेतन पर्ची आवश्यक।",
        },
        {
          id: "business_agriculture",
          labelEn: "Agriculture / Self-Employed / Other Sources",
          labelHi: "कृषि / स्वरोज़गार / अन्य आय स्रोत",
          descriptionEn: "Requires self-declaration affidavit & local Patwari / Revenue Inspector report.",
          descriptionHi: "स्व-घोषणा हलफनामा और स्थानीय पटवारी / राजस्व निरीक्षक की रिपोर्ट आवश्यक।",
        },
      ],
    },
  ],

  "domicile-certificate": [
    {
      id: "domicile_duration",
      serviceId: "domicile-certificate",
      titleEn: "Select your basis for applying on your State e-District portal:",
      titleHi: "अपने राज्य के ई-डिस्ट्रिक्ट पोर्टल पर आवेदन का आधार चुनें:",
      options: [
        {
          id: "more_than_threshold",
          labelEn: "Continuous Residence / Schooling in State (Varies 3–15 Years by State)",
          labelHi: "राज्य में निरंतर निवास / शिक्षा (राज्यानुसार 3–15 वर्ष)",
          descriptionEn: "Attach multi-year residence bills/deeds & state school certificates per State rules.",
          descriptionHi: "राज्य नियमों के अनुसार बहु-वर्षीय निवास प्रमाण और राज्य स्कूल प्रमाण पत्र संलग्न करें।",
        },
      ],
    },
  ],

  "caste-certificate": [
    {
      id: "caste_category",
      serviceId: "caste-certificate",
      titleEn: "Which category certificate are you applying for?",
      titleHi: "आप किस श्रेणी के प्रमाणपत्र के लिए आवेदन कर रहे हैं?",
      options: [
        {
          id: "sc_st",
          labelEn: "Scheduled Caste (SC) or Scheduled Tribe (ST)",
          labelHi: "अनुसूचित जाति (SC) या अनुसूचित जनजाति (ST)",
          descriptionEn: "Lifetime validity once issued; uses parental/paternal community & cutoff archive proof.",
          descriptionHi: "जारी होने के बाद आजीवन वैध; पैतृक समुदाय व कटऑफ राजस्व प्रमाण आवश्यक।",
        },
        {
          id: "obc_ncl",
          labelEn: "OBC — Non-Creamy Layer (NCL) (Requires Annual Renewal)",
          labelHi: "OBC — नॉन-क्रीमी लेयर (NCL) (वार्षिक नवीनीकरण आवश्यक)",
          descriptionEn: "Community proof + parental 3-yr non-salary/non-agri income <₹8L & officer status check.",
          descriptionHi: "जाति प्रमाण + माता-पिता की 3-वर्षीय गैर-वेतन/गैर-कृषि आय <₹8 लाख व पद जांच।",
        },
      ],
    },
  ],

  "character-certificate": [
    {
      id: "pcc_purpose",
      serviceId: "character-certificate",
      titleEn: "What is the purpose of Police Clearance / Character Certificate?",
      titleHi: "पुलिस क्लीयरेंस / चरित्र प्रमाण पत्र का उद्देश्य क्या है?",
      options: [
        {
          id: "employment",
          labelEn: "Domestic Employment / Tenant / Local Background Check (State CCTNS)",
          labelHi: "देश के भीतर रोज़गार / किरायेदार / स्थानीय सत्यापन (राज्य CCTNS)",
          descriptionEn: "Apply on State Police Citizen Portal via digitalpolice.gov.in (fee varies by state, often ₹100–₹500).",
          descriptionHi: "digitalpolice.gov.in से राज्य पुलिस पोर्टल पर आवेदन (शुल्क राज्यानुसार भिन्न, अक्सर ₹100–₹500)।",
        },
        {
          id: "visa_emigration",
          labelEn: "Foreign Visa / Immigration / PR / Overseas Job (Passport Seva PCC)",
          labelHi: "विदेशी वीज़ा / इमिग्रेशन / PR / विदेश नौकरी (पासपोर्ट सेवा PCC)",
          descriptionEn: "Requires valid Indian Passport & PSK/POPSK visit on passportindia.gov.in. Fee: ₹500.",
          descriptionHi: "passportindia.gov.in पर वैध पासपोर्ट व PSK अपॉइंटमेंट अनिवार्य। शुल्क: ₹500।",
        },
      ],
    },
  ],
};

export function evaluateChecklist(
  serviceId: string,
  answers: Record<string, string>
): ChecklistResult {
  if (serviceId === "pan-card") {
    const panType = answers["pan_type"];
    const isInstant = panType === "instant_epan";
    const isMinor = panType === "minor_pan";
    const isReprint = panType === "reprint_only";
    const isCorrection = panType === "correction_pan";
    const isPaperless = answers["aadhaar_linked"] === "yes_linked";
    const isUnlinked = answers["aadhaar_linked"] === "not_linked";

    if (isInstant) {
      return {
        serviceId,
        serviceNameEn: "PAN Card",
        serviceNameHi: "पैन कार्ड",
        scenarioTitleEn: isUnlinked
          ? "Instant e-PAN Blocked (No Aadhaar OTP) — Switch to Form 93"
          : "Instant e-PAN via Aadhaar e-KYC (Adults 18+ Only)",
        scenarioTitleHi: isUnlinked
          ? "तत्काल ई-पैन उपलब्ध नहीं (आधार OTP के बिना) — फॉर्म 93 चुनें"
          : "आधार ई-केवाईसी के माध्यम से तत्काल ई-पैन (केवल 18+ वयस्क)",
        governmentFee: isUnlinked ? 107 : 0,
        expectedTimelineEn: isUnlinked
          ? "15–20 working days via Form 93 (Physical mode)"
          : "~10 minutes (Digital e-PAN PDF download)",
        expectedTimelineHi: isUnlinked
          ? "फॉर्म 93 द्वारा 15–20 कार्य दिवस (भौतिक मोड)"
          : "~10 मिनट (डिजिटल ई-पैन PDF डाउनलोड)",
        officialPortalUrl: isUnlinked
          ? "https://onlineservices.proteantech.in"
          : "https://www.incometax.gov.in",
        items: [
          {
            id: "pan-doc-1",
            docId: "doc-aadhaar",
            nameEn: "Adult Applicant's Aadhaar Card (18+ Years Only)",
            nameHi: "वयस्क आवेदक का आधार कार्ड (केवल 18+ वर्ष)",
            type: "MANDATORY",
            originalRequired: false,
            photocopyRequired: false,
            selfAttestationRequired: false,
            descriptionEn:
              "Applicant must be 18+ (NOT a minor), never allotted a PAN earlier, and not a Representative Assessee under Sec. 303 (IT Act, 2025).",
            descriptionHi:
              "आवेदक की आयु 18+ वर्ष होनी चाहिए (नाबालिग पात्र नहीं हैं), पहले कोई पैन जारी न हुआ हो और प्रतिनिधि करदाता (धारा 303) न हों।",
            alternativesEn: [
              "For minors or non-Aadhaar applicants, apply via Form No. 93 on Protean / UTIITSL (₹101–₹107 India).",
            ],
            alternativesHi: [
              "नाबालिग या बिना आधार OTP वाले आवेदक Protean / UTIITSL पर फॉर्म संख्या 93 से आवेदन करें (₹101–₹107 भारत)।",
            ],
            howToObtainEn: "Download e-Aadhaar from myaadhaar.uidai.gov.in; minors must use Form 93 through a guardian.",
            howToObtainHi: "myaadhaar.uidai.gov.in से ई-आधार डाउनलोड करें; नाबालिग अभिभावक के माध्यम से फॉर्म 93 भरें।",
          },
          {
            id: "pan-doc-2",
            docId: "doc-aadhaar-mobile",
            nameEn: "Active Mobile Phone Linked with Aadhaar (15-Min OTP)",
            nameHi: "आधार से लिंक सक्रिय मोबाइल फोन (15-मिनट OTP)",
            type: "MANDATORY",
            originalRequired: false,
            photocopyRequired: false,
            selfAttestationRequired: false,
            descriptionEn:
              "Must receive the 6-digit UIDAI OTP (valid 15 minutes). Without linked mobile, Instant e-PAN cannot proceed.",
            descriptionHi:
              "UIDAI का 6-अंकीय OTP (15 मिनट वैध) प्राप्त करने हेतु सक्रिय सिम अनिवार्य है। इसके बिना तत्काल ई-पैन संभव नहीं।",
            alternativesEn: ["Submit Form No. 93 via Protean or UTIITSL with physical documents (₹107 India incl. 18% GST)."],
            alternativesHi: ["भौतिक दस्तावेज़ों के साथ Protean या UTIITSL पर फॉर्म संख्या 93 जमा करें (₹107 भारत, 18% GST सहित)।"],
            howToObtainEn: "Visit an Aadhaar Seva Kendra for biometric mobile linking (₹75 standalone; free with paid biometric update).",
            howToObtainHi: "बायोमेट्रिक मोबाइल लिंकिंग के लिए आधार सेवा केंद्र जाएं (एकल ₹75; सशुल्क बायोमेट्रिक के साथ निःशुल्क)।",
          },
          {
            id: "pan-doc-3",
            docId: "doc-dob-proof",
            nameEn: "DigiLocker Proof of Date of Birth Access",
            nameHi: "डिजिलॉकर द्वारा जन्म तिथि प्रमाण (DoB) सत्यापन",
            type: "MANDATORY",
            originalRequired: false,
            photocopyRequired: false,
            selfAttestationRequired: false,
            descriptionEn:
              "Instant e-PAN uses DigiLocker consent to verify accepted DoB proof (Birth Certificate, 10th Marksheet, Driving Licence, or CGHS card).",
            descriptionHi:
              "तत्काल ई-पैन में जन्मतिथि सत्यापन के लिए डिजिलॉकर सहमति से मान्य दस्तावेज़ (जन्म प्रमाण पत्र, 10वीं मार्कशीट, डीएल आदि) लिया जाता है।",
            alternativesEn: ["Apply via Form No. 93 on Protean / UTIITSL if DigiLocker DoB fetch is unavailable."],
            alternativesHi: ["डिजिलॉकर सत्यापन उपलब्ध न होने पर Protean / UTIITSL पर फॉर्म 93 से आवेदन करें।"],
            howToObtainEn: "Activate DigiLocker using your Aadhaar-linked mobile number.",
            howToObtainHi: "आधार से लिंक मोबाइल नंबर द्वारा डिजिलॉकर खाता सक्रिय करें।",
          },
        ],
        tipsEn: [
          "Instant e-PAN is strictly NOT available to minors (under 18); use Form 93 via a parent/guardian instead.",
          "Fee on incometax.gov.in is ₹0 (free, digital PDF only). Physical PVC cards via Protean/UTIITSL require separate payment.",
          "Digitally signed e-PAN is legally valid under Section 262 of the Income-tax Act, 2025 (formerly Section 139A).",
        ],
        tipsHi: [
          "तत्काल ई-पैन नाबालिगों (18 वर्ष से कम) के लिए बिल्कुल उपलब्ध नहीं है; माता-पिता/अभिभावक द्वारा फॉर्म 93 का उपयोग करें।",
          "incometax.gov.in पर शुल्क ₹0 (केवल डिजिटल PDF) है। भौतिक पीवीसी कार्ड के लिए Protean/UTIITSL पर अलग शुल्क लगता है।",
          "डिजिटल हस्ताक्षरित ई-पैन आयकर अधिनियम, 2025 की धारा 262 (पूर्व धारा 139A) के तहत पूर्णतः वैध है।",
        ],
      };
    }

    if (isMinor) {
      const fee = isPaperless ? 101 : 107;
      return {
        serviceId,
        serviceNameEn: "PAN Card",
        serviceNameHi: "पैन कार्ड",
        scenarioTitleEn: "New PAN for Minor (Form 93 • Representative Assessee)",
        scenarioTitleHi: "नाबालिग के लिए नया पैन (फॉर्म 93 • प्रतिनिधि करदाता)",
        governmentFee: fee,
        expectedTimelineEn: "15–20 working days by Speed Post (after document verification)",
        expectedTimelineHi: "दस्तावेज़ सत्यापन के बाद स्पीड पोस्ट द्वारा 15–20 कार्य दिवस",
        officialPortalUrl: "https://onlineservices.proteantech.in",
        items: [
          {
            id: "pan-minor-1",
            docId: "doc-dob-proof",
            nameEn: "Minor's Proof of Date of Birth & Identity (Rule 158)",
            nameHi: "नाबालिग की जन्म तिथि व पहचान का प्रमाण (नियम 158)",
            type: "MANDATORY",
            originalRequired: false,
            photocopyRequired: true,
            selfAttestationRequired: true,
            descriptionEn:
              "Municipal Birth Certificate, School Certificate, Aadhaar Card, or Passport of the minor child.",
            descriptionHi:
              "नाबालिग का नगरपालिका जन्म प्रमाण पत्र, स्कूल प्रमाणपत्र, आधार कार्ड या पासपोर्ट।",
            alternativesEn: ["Hospital certificate / Gazetted Officer certificate as permitted under Rule 158"],
            alternativesHi: ["नियम 158 के अंतर्गत मान्य सरकारी या शैक्षिक जन्म प्रमाण"],
            howToObtainEn: "Obtain Birth Certificate via Municipal Corporation / crsorgi.gov.in.",
            howToObtainHi: "नगर निगम या crsorgi.gov.in से जन्म प्रमाण पत्र प्राप्त करें।",
          },
          {
            id: "pan-minor-2",
            docId: "doc-aadhaar",
            nameEn: "Parent / Legal Guardian's Identity & Address Proof (Part E)",
            nameHi: "माता-पिता / कानूनी अभिभावक का पहचान व पते का प्रमाण (भाग E)",
            type: "MANDATORY",
            originalRequired: false,
            photocopyRequired: true,
            selfAttestationRequired: true,
            descriptionEn:
              "Since a minor cannot apply via Instant e-PAN or sign Form 93, the guardian acts as Representative Assessee and submits their PoI & PoA (Aadhaar, Passport, Voter ID).",
            descriptionHi:
              "चूंकि नाबालिग तत्काल ई-पैन या स्वयं हस्ताक्षर नहीं कर सकता, अभिभावक प्रतिनिधि करदाता (Part E) के रूप में अपना आधार/पासपोर्ट/वोटर आईडी जमा करते हैं।",
            alternativesEn: ["Indian Passport", "Voter ID (EPIC)", "Driving Licence"],
            alternativesHi: ["भारतीय पासपोर्ट", "मतदाता पहचान पत्र", "ड्राइविंग लाइसेंस"],
            howToObtainEn: "Use parent/guardian's valid Aadhaar or Passport.",
            howToObtainHi: "माता-पिता या अभिभावक का वैध आधार या पासपोर्ट उपयोग करें।",
          },
          {
            id: "pan-minor-3",
            docId: "doc-photo",
            nameEn: "2 Photographs of Minor & Guardian's Signature",
            nameHi: "नाबालिग की 2 तस्वीरें व अभिभावक के हस्ताक्षर",
            type: "BEFORE_APPLYING",
            originalRequired: true,
            photocopyRequired: false,
            selfAttestationRequired: false,
            descriptionEn:
              "Attach photographs on Form 93 (physical submission); parent/guardian signs all boxes as Representative Assessee.",
            descriptionHi:
              "भौतिक फॉर्म 93 पर फोटो लगाएं; सभी हस्ताक्षर माता-पिता/अभिभावक प्रतिनिधि करदाता के रूप में करेंगे।",
            alternativesEn: ["Digital photo upload & guardian Aadhaar e-Sign (if eligible paperless mode)"],
            alternativesHi: ["पात्र पेपरलेस मोड में डिजिटल फोटो व अभिभावक का आधार ई-साइन"],
            howToObtainEn: "Standard white-background color photos from any studio.",
            howToObtainHi: "किसी भी फोटो स्टूडियो से सफेद पृष्ठभूमि वाली रंगीन फोटो।",
          },
        ],
        tipsEn: [
          `Channel Fee (India): ₹${fee} (₹101 paperless e-Sign vs ₹107 physical docs: ₹91 + 18% GST). Foreign dispatch: ₹1,011–₹1,017. e-PAN only: ₹66–₹72.`,
          "A minor's photograph is NOT printed on the physical minor PAN card (guardian's signature is used).",
          "Once the minor turns 18, submit Form PAN CR-01 to update their photo and personal signature.",
        ],
        tipsHi: [
          `आवेदन शुल्क (भारत): ₹${fee} (₹101 पेपरलेस ई-साइन या ₹107 भौतिक दस्तावेज़: ₹91 + 18% GST)। विदेश पता: ₹1,011–₹1,017। केवल ई-पैन: ₹66–₹72।`,
          "नाबालिग के पैन कार्ड पर उसकी फोटो मुद्रित नहीं होती है (कार्ड पर अभिभावक के हस्ताक्षर रहते हैं)।",
          "18 वर्ष पूरे होने पर वयस्क फोटो व स्वयं के हस्ताक्षर जोड़ने के लिए फॉर्म PAN CR-01 भरना आवश्यक होता है।",
        ],
      };
    }

    if (isReprint) {
      return {
        serviceId,
        serviceNameEn: "PAN Card",
        serviceNameHi: "पैन कार्ड",
        scenarioTitleEn: "Reprint Physical PAN Card (No Changes in Existing Data)",
        scenarioTitleHi: "मौजूदा पैन कार्ड का पुनर्मुद्रण (बिना किसी बदलाव के)",
        governmentFee: 50,
        expectedTimelineEn: "7–15 working days by Speed Post (India dispatch)",
        expectedTimelineHi: "स्पीड पोस्ट द्वारा 7–15 कार्य दिवस (भारत में वितरण)",
        officialPortalUrl: "https://onlineservices.proteantech.in",
        items: [
          {
            id: "pan-rep-1",
            nameEn: "Existing 10-Character PAN Number",
            nameHi: "मौजूदा 10 अक्षरांकीय पैन नंबर",
            type: "MANDATORY",
            originalRequired: false,
            photocopyRequired: false,
            selfAttestationRequired: false,
            descriptionEn: "Your allotted 10-character alphanumeric PAN (e.g. ABCDE1234F).",
            descriptionHi: "आपका जारी किया गया 10-अंकीय पैन नंबर।",
            alternativesEn: ["ITR acknowledgment, Form 16, or bank statement showing PAN"],
            alternativesHi: ["पिछला आईटीआर पावती, फॉर्म 16 या बैंक स्टेटमेंट जिसमें पैन दर्ज हो"],
            howToObtainEn: "Check salary slip, bank statement, or Income Tax e-Filing profile.",
            howToObtainHi: "वेतन पर्ची, बैंक स्टेटमेंट या इनकम टैक्स प्रोफ़ाइल में अपना पैन देखें।",
          },
          {
            id: "pan-rep-2",
            docId: "doc-aadhaar",
            nameEn: "Aadhaar Details & Linked Mobile OTP Verification",
            nameHi: "आधार विवरण व लिंक मोबाइल OTP सत्यापन",
            type: "MANDATORY",
            originalRequired: false,
            photocopyRequired: false,
            selfAttestationRequired: false,
            descriptionEn:
              "Used to verify identity and dispatch the reprinted card to the communication address on Income Tax records.",
            descriptionHi:
              "पहचान सत्यापित करने और आयकर रिकॉर्ड में दर्ज संचार पते पर कार्ड भेजने के लिए आवश्यक।",
            alternativesEn: ["If address or data changed, do NOT use Reprint—submit Form PAN CR-01 instead."],
            alternativesHi: ["यदि पता या विवरण बदलना है, तो रीप्रिंट के बजाय फॉर्म PAN CR-01 भरें।"],
            howToObtainEn: "Download e-Aadhaar from myaadhaar.uidai.gov.in if lost.",
            howToObtainHi: "खो जाने पर myaadhaar.uidai.gov.in से ई-आधार डाउनलोड करें।",
          },
        ],
        tipsEn: [
          "Reprint fee is ₹50 (inclusive of GST/taxes) for India dispatch, or ₹959 for foreign dispatch (Protean / UTIITSL).",
          "Use the same agency portal (Protean or UTIITSL) that originally processed your PAN where applicable.",
          "Pure Reprint allows ZERO changes to name, photo, DOB, or address. Use Form PAN CR-01 for updates.",
        ],
        tipsHi: [
          "रीप्रिंट शुल्क भारत में डिलीवरी के लिए ₹50 (GST सहित) और विदेशी पते के लिए ₹959 (Protean / UTIITSL) है।",
          "संभव हो तो उसी एजेंसी (Protean या UTIITSL) के रीप्रिंट लिंक का उपयोग करें जिससे मूल पैन बना था।",
          "रीप्रिंट में नाम, फोटो, जन्मतिथि या पते में कोई बदलाव नहीं होता। सुधार के लिए फॉर्म PAN CR-01 भरें।",
        ],
      };
    }

    if (isCorrection) {
      const fee = isPaperless ? 101 : 107;
      return {
        serviceId,
        serviceNameEn: "PAN Card",
        serviceNameHi: "पैन कार्ड",
        scenarioTitleEn: isPaperless
          ? "Correction / Update in PAN Data (Form PAN CR-01 • Paperless)"
          : "Correction / Update in PAN Data (Form PAN CR-01 • Physical Mode)",
        scenarioTitleHi: isPaperless
          ? "पैन विवरण में सुधार / अपडेट (फॉर्म PAN CR-01 • पेपरलेस)"
          : "पैन विवरण में सुधार / अपडेट (फॉर्म PAN CR-01 • भौतिक मोड)",
        governmentFee: fee,
        expectedTimelineEn: "15–20 working days (Updated e-PAN + Physical PVC card)",
        expectedTimelineHi: "15–20 कार्य दिवस (अपडेटेड ई-पैन + भौतिक पीवीसी कार्ड)",
        officialPortalUrl: "https://onlineservices.proteantech.in",
        items: [
          {
            id: "pan-corr-1",
            nameEn: "Form PAN CR-01 & Existing PAN Copy",
            nameHi: "फॉर्म PAN CR-01 व मौजूदा पैन की प्रति",
            type: "MANDATORY",
            originalRequired: false,
            photocopyRequired: true,
            selfAttestationRequired: true,
            descriptionEn:
              "Under Rule 158(12) effective 1 April 2026, individual PAN changes/updates (name, DOB, father's name, minor-to-major transition) use Form PAN CR-01.",
            descriptionHi:
              "1 अप्रैल 2026 से प्रभावी नियम 158(12) के तहत व्यक्तिगत पैन सुधार (नाम, जन्मतिथि, वयस्क अपडेट) के लिए फॉर्म PAN CR-01 लागू है।",
            alternativesEn: ["Existing PAN allotment letter or e-PAN copy"],
            alternativesHi: ["मौजूदा पैन आवंटन पत्र या ई-पैन प्रति"],
            howToObtainEn: "Submit online via onlineservices.proteantech.in or pan.utiitsl.com.",
            howToObtainHi: "onlineservices.proteantech.in या pan.utiitsl.com पर ऑनलाइन आवेदन करें।",
          },
          {
            id: "pan-corr-2",
            docId: "doc-aadhaar",
            nameEn: "Supporting Proof for Requested Change (PoI / PoA / PoDoB)",
            nameHi: "बदलाव के समर्थन में वैध दस्तावेज़ (PoI / PoA / PoDoB)",
            type: "MANDATORY",
            originalRequired: false,
            photocopyRequired: true,
            selfAttestationRequired: true,
            descriptionEn:
              "Submit official proof matching the field being updated (e.g. Gazette notification/Aadhaar for name, Birth Certificate/10th certificate for DOB).",
            descriptionHi:
              "जो विवरण बदलना है उसका आधिकारिक प्रमाण (जैसे नाम हेतु राजपत्र/आधार, जन्मतिथि हेतु जन्म प्रमाण पत्र/10वीं मार्कशीट) संलग्न करें।",
            alternativesEn: ["Aadhaar Card", "Indian Passport", "Birth Certificate", "Gazette Copy (for major name change)"],
            alternativesHi: ["आधार कार्ड", "पासपोर्ट", "जन्म प्रमाण पत्र", "राजपत्र प्रति (नाम परिवर्तन हेतु)"],
            howToObtainEn: "Update Aadhaar first if applying via paperless Aadhaar e-KYC/e-Sign.",
            howToObtainHi: "पेपरलेस ई-केवाईसी के लिए पहले आधार में विवरण अपडेट करवा लें।",
          },
        ],
        tipsEn: [
          `Fee (India, Physical + e-PAN): ₹${fee} (₹101 paperless e-KYC/e-Sign vs ₹107 physical docs: ₹91 + 18% GST). e-PAN only: ₹66–₹72. Foreign dispatch: ₹1,011–₹1,017.`,
          "Do NOT apply for a second PAN number—holding two PANs attracts penalty under Section 262 / Income-tax Act.",
        ],
        tipsHi: [
          `आवेदन शुल्क (भारत, भौतिक + ई-पैन): ₹${fee} (₹101 पेपरलेस बनाम ₹107 भौतिक दस्तावेज़: ₹91 + 18% GST)। केवल ई-पैन: ₹66–₹72। विदेश: ₹1,011–₹1,017।`,
          "दूसरा नया पैन न बनवाएं—दो पैन रखना कानूनन दंडनीय है।",
        ],
      };
    }

    // Default: New Physical PAN Card for Adult Indian Citizen (Form No. 93)
    const physFee = isPaperless ? 101 : 107;
    return {
      serviceId,
      serviceNameEn: "PAN Card",
      serviceNameHi: "पैन कार्ड",
      scenarioTitleEn: isPaperless
        ? "New PAN Card (Form 93 • Paperless e-KYC & e-Sign)"
        : "New Physical PAN Card (Form 93 • Adult Indian Citizen)",
      scenarioTitleHi: isPaperless
        ? "नया पैन कार्ड (फॉर्म 93 • पेपरलेस ई-केवाईसी व ई-साइन)"
        : "नया भौतिक पैन कार्ड (फॉर्म 93 • वयस्क भारतीय नागरिक)",
      governmentFee: physFee,
      expectedTimelineEn: "15–20 working days by Speed Post (Indian address)",
      expectedTimelineHi: "भारतीय पते पर स्पीड पोस्ट द्वारा 15–20 कार्य दिवस",
      officialPortalUrl: "https://onlineservices.proteantech.in",
      items: [
        {
          id: "pan-phys-1",
          docId: "doc-aadhaar",
          nameEn: "Proof of Identity (PoI) — Form 93 / Rule 158",
          nameHi: "पहचान का प्रमाण (PoI) — फॉर्म 93 / नियम 158",
          type: "MANDATORY",
          originalRequired: false,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn: "Government-issued photo ID such as Aadhaar, Passport, Voter ID, or Driving Licence.",
          descriptionHi: "आधार, पासपोर्ट, वोटर आईडी या ड्राइविंग लाइसेंस जैसा सरकारी फोटो पहचान पत्र।",
          alternativesEn: ["Aadhaar Card", "Voter ID Card", "Indian Passport", "Driving Licence", "Arm's Licence"],
          alternativesHi: ["आधार कार्ड", "मतदाता पहचान पत्र", "भारतीय पासपोर्ट", "ड्राइविंग लाइसेंस"],
          howToObtainEn: "Use Aadhaar for fastest paperless e-KYC verification.",
          howToObtainHi: "तेज़ पेपरलेस ई-केवाईसी सत्यापन के लिए आधार कार्ड का उपयोग करें।",
        },
        {
          id: "pan-phys-2",
          docId: "doc-address-proof",
          nameEn: "Proof of Address (PoA)",
          nameHi: "पते का प्रमाण (PoA)",
          type: "MANDATORY",
          originalRequired: false,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn: "Current communication address proof for physical PAN card courier dispatch.",
          descriptionHi: "भौतिक पैन कार्ड वितरण के लिए वर्तमान संचार पते का प्रमाण।",
          alternativesEn: ["Aadhaar Card", "Electricity/Water Bill (< 3 months old)", "Bank Passbook with photo", "Registered Rent Agreement"],
          alternativesHi: ["आधार कार्ड", "बिजली/पानी बिल (< 3 महीने पुराना)", "फोटोयुक्त बैंक पासबुक"],
          howToObtainEn: "Aadhaar Card or recent utility bill in applicant's name.",
          howToObtainHi: "आधार कार्ड या आवेदक के नाम पर हालिया बिजली/पानी का बिल।",
        },
        {
          id: "pan-phys-3",
          docId: "doc-dob-proof",
          nameEn: "Proof of Date of Birth (PoDoB)",
          nameHi: "जन्म तिथि का प्रमाण (PoDoB)",
          type: "MANDATORY",
          originalRequired: false,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn: "Official document showing exact Day, Month, and Year of birth.",
          descriptionHi: "जन्म का सटीक दिन, महीना और वर्ष दर्शाने वाला आधिकारिक दस्तावेज़।",
          alternativesEn: ["Birth Certificate", "10th Standard Board Marksheet", "Indian Passport", "Aadhaar with full DOB"],
          alternativesHi: ["जन्म प्रमाण पत्र", "10वीं बोर्ड मार्कशीट", "भारतीय पासपोर्ट", "पूर्ण जन्मतिथि वाला आधार"],
          howToObtainEn: "10th Marksheet or Municipal Birth Certificate.",
          howToObtainHi: "10वीं की मार्कशीट या आधिकारिक जन्म प्रमाण पत्र।",
        },
        {
          id: "pan-phys-4",
          docId: "doc-photo",
          nameEn: "Two Recent Passport-Size Photographs (if non-e-KYC mode)",
          nameHi: "दो हालिया पासपोर्ट आकार की तस्वीरें (गैर-ई-केवाईसी मोड में)",
          type: "BEFORE_APPLYING",
          originalRequired: true,
          photocopyRequired: false,
          selfAttestationRequired: false,
          descriptionEn: "White background color photo (required for Form 93 physical / scan-based submission; Aadhaar e-KYC pulls Aadhaar photo).",
          descriptionHi: "सफेद पृष्ठभूमि वाली रंगीन फोटो (भौतिक/स्कैन फॉर्म 93 आवेदन हेतु; आधार ई-केवाईसी में आधार की फोटो ली जाती है)।",
          alternativesEn: ["Not needed separately when completing full Aadhaar OTP e-KYC mode"],
          alternativesHi: ["पूर्ण आधार OTP ई-केवाईसी मोड में अलग फोटो अपलोड आवश्यक नहीं"],
          howToObtainEn: "Obtain standard color prints from any photo studio.",
          howToObtainHi: "किसी भी फोटो स्टूडियो से रंगीन फोटो प्राप्त करें।",
        },
      ],
      tipsEn: [
        `Fee (India, Physical + e-PAN): ₹101 (paperless e-KYC/e-Sign) or ₹107 (physical documents: ₹91 base + 18% GST). e-PAN only: ₹66–₹72. Foreign dispatch: ₹1,011–₹1,017.`,
        "Form No. 93 (Rule 158, effective 1 April 2026) replaced legacy Form 49A for individual Indian citizens.",
        "If applying physically, sign across the left photo box and strictly inside the right signature box.",
      ],
      tipsHi: [
        `शुल्क (भारत, भौतिक + ई-पैन): ₹101 (पेपरलेस ई-केवाईसी/ई-साइन) या ₹107 (भौतिक दस्तावेज़: ₹91 मूल + 18% GST)। केवल ई-पैन: ₹66–₹72। विदेश: ₹1,011–₹1,017।`,
        "1 अप्रैल 2026 से व्यक्तिगत भारतीय नागरिकों के लिए फॉर्म 49A की जगह फॉर्म संख्या 93 (नियम 158) लागू है।",
        "भौतिक आवेदन में बाईं फोटो पर तिरछा और दाईं बॉक्स के अंदर साफ हस्ताक्षर करें।",
      ],
    };
  }

  if (serviceId === "passport") {
    const isTatkaal = answers["scheme_type"] === "tatkaal";
    const isMinor = answers["applicant_category"] === "minor_36";
    const isJumbo = answers["applicant_category"] === "adult_60";
    const isLostDamaged = answers["passport_type"] === "lost_damaged";
    const isReissue = answers["passport_type"] === "reissue" || isLostDamaged;

    const baseFee = isLostDamaged
      ? isJumbo
        ? 6000
        : 5000
      : isMinor
      ? 1750
      : isJumbo
      ? 3500
      : 2500;
    const totalFee = isTatkaal ? baseFee + 2500 : baseFee;

    return {
      serviceId,
      serviceNameEn: "Indian Passport",
      serviceNameHi: "भारतीय पासपोर्ट",
      scenarioTitleEn: `${isMinor ? "Minor (<18)" : isJumbo ? "Adult 60-Page Jumbo" : "Adult 36-Page"} • ${
        isLostDamaged ? "Lost/Damaged Replacement" : isReissue ? "Re-issue" : "Fresh"
      } (${isTatkaal ? "Tatkaal" : "Normal"})`,
      scenarioTitleHi: `${isMinor ? "नाबालिग (<18)" : isJumbo ? "वयस्क 60-पृष्ठ जम्बो" : "वयस्क 36-पृष्ठ"} • ${
        isLostDamaged ? "खोया/क्षतिग्रस्त प्रतिस्थापन" : isReissue ? "पुनर्निर्गम" : "नया"
      } (${isTatkaal ? "तत्काल" : "सामान्य"})`,
      governmentFee: totalFee,
      expectedTimelineEn: isTatkaal
        ? "Indicative: ~1–3 working days (Post-PV, subject to RPO approval)"
        : "Indicative: ~3 working days after clear PVR (Pre-PV: ~15–30+ working days overall; Post-PV faster)",
      expectedTimelineHi: isTatkaal
        ? "अनुमानित: ~1–3 कार्य दिवस (Post-PV, RPO स्वीकृति के अधीन)"
        : "अनुमानित: स्पष्ट PVR के बाद ~3 कार्य दिवस (Pre-PV: कुल ~15–30+ कार्य दिवस)",
      officialPortalUrl: "https://www.passportindia.gov.in",
      items: [
        {
          id: "pass-doc-1",
          docId: "doc-address-proof",
          nameEn: "Proof of Present Address (+ All Addresses from Past 1 Year)",
          nameHi: "वर्तमान पते का प्रमाण (+ विगत 1 वर्ष के सभी पते)",
          type: "MANDATORY",
          originalRequired: true,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn:
            "Proof of where you currently live (minimum 1-yr stay is NOT mandatory—you must disclose all other residences during the past 1 year).",
          descriptionHi:
            "वर्तमान निवास का प्रमाण (एक ही पते पर 1 वर्ष रहना अनिवार्य नहीं है, पर पिछले 1 वर्ष के अन्य सभी पते घोषित करना अनिवार्य है)।",
          alternativesEn: ["Aadhaar Card", "Bank Passbook with photo & seal", "Electricity/Water/Gas Bill", "Registered Rent Agreement", "Voter ID (EPIC)", "Spouse's Passport"],
          alternativesHi: ["आधार कार्ड", "फोटोयुक्त बैंक पासबुक", "बिजली/पानी/गैस बिल", "पंजीकृत किराया अनुबंध", "वोटर आईडी", "जीवनसाथी का पासपोर्ट"],
          howToObtainEn: "Use Aadhaar, utility bill, Voter ID, or nationalized bank passbook.",
          howToObtainHi: "आधार, बिजली बिल, वोटर आईडी या बैंक पासबुक का उपयोग करें।",
        },
        {
          id: "pass-doc-2",
          docId: "doc-dob-proof",
          nameEn: "Proof of Date of Birth (DOB)",
          nameHi: "जन्म तिथि का प्रमाण (DOB)",
          type: "MANDATORY",
          originalRequired: true,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn: "Birth Certificate is SOLE mandatory DOB proof if born on/after 1 Oct 2023. If born before 1 Oct 2023: Birth Cert, 10th/School Leaving Cert, PAN, DL, or Voter ID (note: Aadhaar alone is not listed as DOB proof for Passport).",
          descriptionHi: "1 अक्टू 2023 या बाद में जन्म होने पर केवल जन्म प्रमाण पत्र अनिवार्य है। उससे पहले जन्म होने पर जन्म प्रमाण पत्र, 10वीं/टीसी, पैन, डीएल या वोटर आईडी मान्य हैं (आधार अकेले पासपोर्ट DOB प्रमाण नहीं है)।",
          alternativesEn: ["Birth Certificate (Mandatory if born >= 1 Oct 2023)", "10th Pass / School Leaving Certificate (< Oct 2023 births)", "PAN Card (< Oct 2023 births)", "Driving Licence (< Oct 2023 births)", "Voter ID (< Oct 2023 births)"],
          alternativesHi: ["जन्म प्रमाण पत्र (>= 1 अक्टू 2023 जन्म हेतु अनिवार्य)", "10वीं प्रमाणपत्र / टीसी (< अक्टू 2023)", "पैन कार्ड (< अक्टू 2023)", "ड्राइविंग लाइसेंस (< अक्टू 2023)", "वोटर आईडी (< अक्टू 2023)"],
          howToObtainEn: "Obtain Birth Certificate via crsorgi.gov.in or use 10th Board Certificate.",
          howToObtainHi: "crsorgi.gov.in से जन्म प्रमाण पत्र या 10वीं की मार्कशीट उपयोग करें।",
        },
        ...(isMinor
          ? [
              {
                id: "pass-doc-minor",
                nameEn: "Parental Consent Annexure D (or Annexure C) + Parents' Passports",
                nameHi: "माता-पिता सहमति Annexure D (या Annexure C) व अभिभावक के पासपोर्ट",
                type: "MANDATORY" as const,
                originalRequired: true,
                photocopyRequired: true,
                selfAttestationRequired: true,
                descriptionEn:
                  "Annexure D signed by both parents (Annexure C if single parent/custody). No Police Verification is normally needed if either/both parents hold a valid passport.",
                descriptionHi:
                  "दोनों माता-पिता द्वारा हस्ताक्षरित Annexure D (एकल अभिभावक हेतु Annexure C)। माता-पिता के पास वैध पासपोर्ट होने पर सामान्यतः पुलिस सत्यापन नहीं होता।",
                alternativesEn: ["Annexure C (for single parent / court custody cases)"],
                alternativesHi: ["एकल अभिभावक / कोर्ट कस्टडी हेतु Annexure C"],
                howToObtainEn: "Download Annexure D/C from passportindia.gov.in.",
                howToObtainHi: "passportindia.gov.in से Annexure D/C डाउनलोड करें।",
              },
            ]
          : [
              {
                id: "pass-doc-3",
                docId: "doc-10th-cert",
                nameEn: "Non-ECR Eligibility Proof (10th Pass+, Age 50+, or Tax Payer)",
                nameHi: "नॉन-ईसीआर पात्रता प्रमाण (10वीं पास, 50+ आयु, या करदाता)",
                type: "CONDITIONAL" as const,
                originalRequired: true,
                photocopyRequired: true,
                selfAttestationRequired: true,
                descriptionEn:
                  "Qualifies passport for Non-ECR category (no separate Non-ECR stamp is stamped; ECR restriction is simply omitted).",
                descriptionHi:
                  "पासपोर्ट पर अलग 'Non-ECR' मुहर नहीं लगती, पात्र आवेदकों में ECR प्रतिबंध नहीं छपता।",
                alternativesEn: ["10th Pass / Higher Degree Certificate", "Age 50+ DOB Proof", "ITR Assessment with tax paid (not NIL return)"],
                alternativesHi: ["10वीं/उच्च शिक्षा प्रमाणपत्र", "50+ आयु प्रमाण", "वास्तविक आयकर भुगतान प्रमाण (NIL रिटर्न नहीं)"],
                howToObtainEn: "School/University certificate or DigiLocker.",
                howToObtainHi: "स्कूल/कॉलेज प्रमाणपत्र या डिजिलॉकर से।",
              },
            ]),
        ...(isReissue
          ? [
              {
                id: "pass-doc-reissue",
                nameEn: isLostDamaged
                  ? "FIR / Police Loss Report & Annexure F + Damaged Passport (if any)"
                  : "Existing Original Passport + Self-Attested First & Last Pages",
                nameHi: isLostDamaged
                  ? "पुलिस FIR / गुमशुदगी रिपोर्ट व Annexure F + क्षतिग्रस्त पासपोर्ट (यदि हो)"
                  : "मौजूदा मूल पासपोर्ट + प्रथम व अंतिम पृष्ठ की स्व-प्रमाणित प्रति",
                type: "MANDATORY" as const,
                originalRequired: true,
                photocopyRequired: true,
                selfAttestationRequired: true,
                descriptionEn: isLostDamaged
                  ? "Lost/damaged passport replacement requires FIR/lost report, Annexure F, and RPO clearance."
                  : "Surrender existing passport booklet for cancellation and endorsement.",
                descriptionHi: isLostDamaged
                  ? "खोए/क्षतिग्रस्त पासपोर्ट हेतु FIR/रिपोर्ट व Annexure F अनिवार्य है।"
                  : "पुराना पासपोर्ट रद्द करने हेतु मूल पुस्तिका जमा करनी होती है।",
                alternativesEn: ["Copy of old passport details if lost"],
                alternativesHi: ["खो जाने पर पुराने पासपोर्ट नंबर की प्रति"],
                howToObtainEn: "Local Police Station (FIR) / existing booklet.",
                howToObtainHi: "स्थानीय पुलिस स्टेशन (FIR) / मौजूदा पासपोर्ट।",
              },
            ]
          : []),
        {
          id: "pass-doc-4",
          nameEn: "Online Appointment Receipt (PSK / POPSK Slot Confirmation)",
          nameHi: "ऑनलाइन अपॉइंटमेंट रसीद (PSK / POPSK स्लॉट)",
          type: "BEFORE_APPLYING",
          originalRequired: true,
          photocopyRequired: false,
          selfAttestationRequired: false,
          descriptionEn: "SMS or printed ARN appointment confirmation generated on passportindia.gov.in.",
          descriptionHi: "passportindia.gov.in पर बना ARN अपॉइंटमेंट SMS या प्रिंटआउट।",
          alternativesEn: ["SMS on registered mobile accepted at PSK gate"],
          alternativesHi: ["पंजीकृत मोबाइल पर आया SMS भी प्रवेश हेतु मान्य है"],
          howToObtainEn: "Book after paying revised G.S.R. 516(E) fee on passportindia.gov.in.",
          howToObtainHi: "passportindia.gov.in पर संशोधित शुल्क भरने के बाद स्लॉट बुक करें।",
        },
      ],
      tipsEn: [
        `Fee under G.S.R. 516(E) (w.e.f. 1 July 2026): ₹${totalFee} (${isMinor ? "Minor 36p" : isJumbo ? "Adult 60p" : "Adult 36p"}${isTatkaal ? ", includes ₹2,500 Tatkaal" : ""}). Fresh apps for age ≤8 or >60 get 10% basic fee discount.`,
        "Police Verification may happen Pre-PV (before dispatch) or Post-PV (dispatched first, verified later)—depending on eligibility.",
        "Bring ALL originals + 2 self-attested copies; photos & biometrics are captured digitally at the PSK (loose photos only needed for babies/young children under 4).",
      ],
      tipsHi: [
        `G.S.R. 516(E) (1 जुलाई 2026) के तहत शुल्क: ₹${totalFee} (${isMinor ? "नाबालिग 36p" : isJumbo ? "वयस्क 60p" : "वयस्क 36p"}${isTatkaal ? ", ₹2,500 तत्काल सहित" : ""})। ≤8 व >60 आयु के नए आवेदकों को मूल शुल्क में 10% छूट मिलती है।`,
        "पात्रता अनुसार पुलिस सत्यापन प्री-पीवी (पहले) या पोस्ट-पीवी (जारी होने के बाद) हो सकता है।",
        "सभी मूल दस्तावेज़ व 2 स्व-प्रमाणित प्रतियां ले जाएं; फोटो व बायोमेट्रिक्स PSK में डिजिटल लिए जाते हैं।",
      ],
    };
  }

  if (serviceId === "aadhaar-update") {
    const field = answers["update_field"];
    const isDocUpdate = field === "doc_update";
    const isChild = field === "biometrics_child";
    const isMobile = field === "mobile_number";
    const isBiometricAdult = field === "biometrics_adult";
    const isNewOrPvc = field === "new_enrolment_or_pvc";
    const isAddress = field === "address_only" || (!field && !isChild && !isMobile && !isDocUpdate && !isBiometricAdult && !isNewOrPvc);

    const fee = isDocUpdate || isChild ? 0 : isBiometricAdult ? 125 : 75;

    return {
      serviceId,
      serviceNameEn: "Aadhaar Enrolment & Update",
      serviceNameHi: "आधार नामांकन व अपडेट",
      scenarioTitleEn: isDocUpdate
        ? "PoI / PoA Document Update (Free Online till 14 Jun 2027)"
        : isChild
        ? "Child Mandatory Biometric Update (MBU — Free Standalone)"
        : isMobile
        ? "Mobile Number / Email / Name / DOB Update (Aadhaar Centre)"
        : isBiometricAdult
        ? "Adult Biometric Update (₹125 at Aadhaar Centre)"
        : isNewOrPvc
        ? "New Aadhaar Enrolment (₹0) or PVC Card Order (₹75)"
        : "Demographic Address Update (myAadhaar Online or Centre)",
      scenarioTitleHi: isDocUpdate
        ? "PoI / PoA दस्तावेज़ अपडेट (14 जून 2027 तक ऑनलाइन निःशुल्क)"
        : isChild
        ? "बच्चों का अनिवार्य बायोमेट्रिक अपडेट (MBU — निःशुल्क)"
        : isMobile
        ? "मोबाइल / ईमेल / नाम / जन्मतिथि अपडेट (आधार केंद्र)"
        : isBiometricAdult
        ? "वयस्क बायोमेट्रिक अपडेट (आधार केंद्र पर ₹125)"
        : isNewOrPvc
        ? "नया आधार नामांकन (₹0) या पीवीसी कार्ड ऑर्डर (₹75)"
        : "जनसांख्यिकीय पता अपडेट (myAadhaar ऑनलाइन या केंद्र पर)",
      governmentFee: fee,
      expectedTimelineEn: "Indicative: up to ~30 days (many online requests process in 5–15 days, subject to verification)",
      expectedTimelineHi: "अनुमानित: ~30 दिन तक (कई ऑनलाइन अपडेट 5–15 दिनों में होते हैं, सत्यापन के अधीन)",
      officialPortalUrl: isAddress || isDocUpdate ? "https://myaadhaar.uidai.gov.in" : "https://appointments.uidai.gov.in",
      items: [
        {
          id: "aadh-doc-1",
          docId: "doc-aadhaar",
          nameEn: isNewOrPvc
            ? "Existing Aadhaar (for PVC Card) OR Enrolment PoI/PoA/PoDoB (for New Aadhaar)"
            : "12-Digit Aadhaar Number (or Enrolment ID Slip)",
          nameHi: isNewOrPvc
            ? "मौजूदा आधार (PVC हेतु) या नए नामांकन हेतु मूल PoI/PoA/PoDoB"
            : "12 अंकों का आधार नंबर (या EID पर्ची)",
          type: "MANDATORY",
          originalRequired: !isAddress && !isDocUpdate,
          photocopyRequired: false,
          selfAttestationRequired: false,
          descriptionEn:
            "Required to locate your record. Note: registered mobile OTP is required ONLY for online myAadhaar services—NOT for in-person centre updates.",
          descriptionHi:
            "पंजीकृत मोबाइल OTP केवल ऑनलाइन myAadhaar सेवाओं के लिए आवश्यक है—आधार केंद्र पर व्यक्तिगत अपडेट में पुराने OTP की जरूरत नहीं।",
          alternativesEn: ["Aadhaar Enrolment Slip (EID)", "Digital e-Aadhaar"],
          alternativesHi: ["आधार नामांकन पर्ची (EID)", "डिजिटल ई-आधार"],
          howToObtainEn: "Retrieve via myaadhaar.uidai.gov.in if misplaced.",
          howToObtainHi: "गुम होने पर myaadhaar.uidai.gov.in से प्राप्त करें।",
        },
        ...(isAddress || isDocUpdate
          ? [
              {
                id: "aadh-doc-2",
                docId: "doc-address-proof",
                nameEn: isDocUpdate
                  ? "Valid PoI & PoA Supporting Documents (UIDAI Approved List)"
                  : "Valid Proof of Address (PoA) / Head of Family (HoF) Consent",
                nameHi: isDocUpdate
                  ? "UIDAI मान्य पहचान (PoI) व पते (PoA) के दस्तावेज़"
                  : "मान्य पते का प्रमाण (PoA) / परिवार के मुखिया (HoF) की सहमति",
                type: "MANDATORY" as const,
                originalRequired: false,
                photocopyRequired: false,
                selfAttestationRequired: false,
                descriptionEn:
                  "Utility bills must be under 3 months old and in applicant's name (unless using HoF consent). Online Document Update is ₹0 till 14 June 2027.",
                descriptionHi:
                  "बिजली/पानी बिल 3 महीने से कम पुराने व आवेदक के नाम हों (या HoF सहमति उपयोग करें)। ऑनलाइन डॉक्यूमेंट अपडेट 14 जून 2027 तक ₹0 है।",
                alternativesEn: ["Indian Passport", "Voter ID (EPIC)", "Bank Passbook with photo & seal", "Electricity/Water/Gas Bill (<3 months)", "Registered Rent Agreement", "HoF Consent"],
                alternativesHi: ["पासपोर्ट", "वोटर आईडी", "बैंक पासबुक", "बिजली/पानी/गैस बिल (<3 माह)", "पंजीकृत किराया अनुबंध", "HoF सहमति"],
                howToObtainEn: "Upload scanned color originals on myaadhaar.uidai.gov.in or bring originals to ASK.",
                howToObtainHi: "myaadhaar.uidai.gov.in पर मूल प्रति स्कैन करें या आधार केंद्र पर मूल ले जाएं।",
              },
            ]
          : []),
        ...(isMobile || isBiometricAdult || isChild
          ? [
              {
                id: "aadh-doc-3",
                nameEn: "In-Person Visit to Authorized Aadhaar Enrolment / Update Centre",
                nameHi: "अधिकृत आधार नामांकन / अपडेट केंद्र पर व्यक्तिगत उपस्थिति",
                type: "MANDATORY" as const,
                originalRequired: true,
                photocopyRequired: false,
                selfAttestationRequired: false,
                descriptionEn: isMobile
                  ? "Biometric scan (fingerprint/iris) authenticates you at the centre—no document proof is required solely for linking a mobile number."
                  : "Biometric capture requires in-person visit at a bank branch, post office, or Aadhaar Seva Kendra.",
                descriptionHi: isMobile
                  ? "मोबाइल नंबर जोड़ने के लिए केंद्र पर केवल बायोमेट्रिक स्कैन होता है—किसी कागजी दस्तावेज़ की आवश्यकता नहीं।"
                  : "बायोमेट्रिक कैप्चर के लिए बैंक, डाकघर या आधार सेवा केंद्र पर स्वयं जाना अनिवार्य है।",
                alternativesEn: ["Book slot on appointments.uidai.gov.in or visit walk-in centre"],
                alternativesHi: ["appointments.uidai.gov.in पर स्लॉट बुक करें या वॉक-इन केंद्र जाएं"],
                howToObtainEn: "Locate centres at bhuvan.nrsc.gov.in/aadhaar or appointments.uidai.gov.in.",
                howToObtainHi: "appointments.uidai.gov.in पर निकटतम केंद्र खोजें।",
              },
            ]
          : []),
      ],
      tipsEn: [
        "UIDAI current fees: New Enrolment ₹0 | Online Doc Update ₹0 (till 14 Jun 2027; ₹75 at centre) | Demographic Update / PVC Card ₹75 | Adult Biometric Update ₹125.",
        "Demographic edits done AT THE SAME TIME as a paid biometric update are free (₹0 extra).",
        "Child MBU (ages 5–7 & 15–17, plus ages 7–15 temporarily waived till 30 Sep 2027) is ₹0 ONLY when done standalone.",
      ],
      tipsHi: [
        "UIDAI वर्तमान शुल्क: नया नामांकन ₹0 | ऑनलाइन डॉक्यूमेंट अपडेट ₹0 (14 जून 2027 तक; केंद्र पर ₹75) | जनसांख्यिकीय/PVC ₹75 | वयस्क बायोमेट्रिक ₹125।",
        "सशुल्क बायोमेट्रिक अपडेट के साथ जनसांख्यिकीय अपडेट कराने पर अतिरिक्त शुल्क नहीं लगता।",
        "बच्चों का MBU (5–7 व 15–17; तथा 7–15 वर्ष 30 सितं 2027 तक) एकल रूप में करने पर ₹0 है।",
      ],
    };
  }

  if (serviceId === "driving-licence") {
    const isLearner = answers["dl_stage"] !== "permanent_dl";
    const needsForm1A = answers["dl_age_category"] === "age_40_or_transport";

    if (isLearner) {
      return {
        serviceId,
        serviceNameEn: "Driving Licence & Learner's Licence",
        serviceNameHi: "ड्राइविंग लाइसेंस व लर्नर लाइसेंस",
        scenarioTitleEn: `Stage 1: Learner's Licence (LL) ${needsForm1A ? "• Form 1A Required" : "• Form 1"}`,
        scenarioTitleHi: `चरण 1: लर्नर लाइसेंस (LL) ${needsForm1A ? "• फॉर्म 1A अनिवार्य" : "• फॉर्म 1"}`,
        governmentFee: 200,
        feeDisplayEn: "₹200 central LL base (1 class) + state/card fee",
        feeDisplayHi: "₹200 केंद्रीय LL मूल (1 श्रेणी) + राज्य शुल्क",
        expectedTimelineEn: "Indicative (varies by state): Same day in e-KYC states to a few working days at RTO",
        expectedTimelineHi: "अनुमानित (राज्यानुसार भिन्न): e-KYC राज्यों में उसी दिन से कुछ कार्य दिवस",
        officialPortalUrl: "https://sarathi.parivahan.gov.in",
        items: [
          {
            id: "dl-llr-1",
            docId: "doc-dob-proof",
            nameEn: "Proof of Age (16+ Gearless ≤50cc w/ Consent; 18+ Geared/LMV)",
            nameHi: "आयु का प्रमाण (16+ बिना गियर ≤50cc सहमति सहित; 18+ गियर/LMV)",
            type: "MANDATORY",
            originalRequired: true,
            photocopyRequired: true,
            selfAttestationRequired: true,
            descriptionEn: "Birth Certificate, 10th Marksheet, Passport, PAN Card, or accepted age proof.",
            descriptionHi: "जन्म प्रमाण पत्र, 10वीं की मार्कशीट, पासपोर्ट या पैन कार्ड।",
            alternativesEn: ["Birth Certificate", "10th Pass / School Leaving Certificate", "Indian Passport", "PAN Card"],
            alternativesHi: ["जन्म प्रमाण पत्र", "10वीं प्रमाणपत्र / टीसी", "भारतीय पासपोर्ट", "पैन कार्ड"],
            howToObtainEn: "Use Birth Certificate or 10th school certificate.",
            howToObtainHi: "जन्म प्रमाण पत्र या 10वीं की मार्कशीट का उपयोग करें।",
          },
          {
            id: "dl-llr-2",
            docId: "doc-address-proof",
            nameEn: "Proof of Present Address (Jurisdictional RTO)",
            nameHi: "वर्तमान पते का प्रमाण (स्थानीय RTO अधिकार क्षेत्र)",
            type: "MANDATORY",
            originalRequired: true,
            photocopyRequired: true,
            selfAttestationRequired: true,
            descriptionEn: "Aadhaar, Voter ID, Passport, Utility Bill, or Ration Card matching your RTO district.",
            descriptionHi: "आधार, वोटर आईडी, पासपोर्ट, बिजली बिल या राशन कार्ड।",
            alternativesEn: ["Aadhaar Card", "Voter ID (EPIC)", "Indian Passport", "Electricity/Water Bill", "Registered Rent Agreement"],
            alternativesHi: ["आधार कार्ड", "वोटर आईडी", "पासपोर्ट", "बिजली/पानी बिल", "पंजीकृत किराया अनुबंध"],
            howToObtainEn: "Use Aadhaar or recent utility/bank statement.",
            howToObtainHi: "आधार कार्ड या हालिया बिल/बैंक पासबुक।",
          },
          {
            id: "dl-llr-3",
            nameEn: needsForm1A
              ? "Form 1A Medical Certificate (Signed by Registered Medical Practitioner)"
              : "Form 1 Self-Declaration of Physical Fitness",
            nameHi: needsForm1A
              ? "मेडिकल सर्टिफिकेट फॉर्म 1A (पंजीकृत डॉक्टर द्वारा हस्ताक्षरित)"
              : "शारीरिक स्वास्थ्य स्व-घोषणा (फॉर्म 1)",
            type: "MANDATORY",
            originalRequired: true,
            photocopyRequired: false,
            selfAttestationRequired: false,
            descriptionEn: needsForm1A
              ? "Mandatory under CMVR for applicants aged 40+ and all Transport/Commercial classes."
              : "Self-declaration submitted online on Sarathi for private applicants below age 40.",
            descriptionHi: needsForm1A
              ? "40+ आयु के आवेदकों और सभी कमर्शियल/ट्रांसपोर्ट लाइसेंस के लिए अनिवार्य।"
              : "40 वर्ष से कम आयु के निजी आवेदकों द्वारा सारथी पर ऑनलाइन स्व-घोषणा।",
            alternativesEn: ["No alternative where Form 1A is statutorily required"],
            alternativesHi: ["जहाँ फॉर्म 1A कानूनी रूप से अनिवार्य है वहां कोई विकल्प नहीं"],
            howToObtainEn: "Generate/download Form 1 / 1A template on sarathi.parivahan.gov.in.",
            howToObtainHi: "sarathi.parivahan.gov.in से फॉर्म 1 / 1A प्राप्त करें।",
          },
        ],
        tipsEn: [
          "Central CMVR Rule 32 LL fee is ₹200 per vehicle class (₹150 issue + ₹50 test); States may add smart-card/service fees (check Sarathi Fee Calculator).",
          "Learner's Licence is valid for 6 months; you must hold it at least 30 days before applying for Permanent DL.",
          "Online Aadhaar e-KYC home LL test availability depends on your State Transport Department.",
        ],
        tipsHi: [
          "CMVR नियम 32 केंद्रीय LL शुल्क ₹200 प्रति श्रेणी (₹150 + ₹50 टेस्ट) है; राज्य अपने स्मार्ट कार्ड/सेवा शुल्क जोड़ सकते हैं।",
          "लर्नर लाइसेंस 6 महीने तक वैध है; स्थायी DL टेस्ट के लिए इसे कम से कम 30 दिन रखना अनिवार्य है।",
          "घर बैठे ऑनलाइन आधार e-KYC LL परीक्षा की सुविधा आपके राज्य पर निर्भर करती है।",
        ],
      };
    }

    return {
      serviceId,
      serviceNameEn: "Driving Licence & Learner's Licence",
      serviceNameHi: "ड्राइविंग लाइसेंस व लर्नर लाइसेंस",
      scenarioTitleEn: `Stage 2: Permanent Driving Licence (DL) ${needsForm1A ? "• Form 1A (Age 40+ / Transport)" : "• Non-Transport"}`,
      scenarioTitleHi: `चरण 2: स्थायी ड्राइविंग लाइसेंस (DL) ${needsForm1A ? "• फॉर्म 1A (40+ / ट्रांसपोर्ट)" : "• निजी"}`,
      governmentFee: 500,
      feeDisplayEn: "₹500 central DL base (1 class) + state/card fee",
      feeDisplayHi: "₹500 केंद्रीय DL मूल (1 श्रेणी) + राज्य शुल्क",
      expectedTimelineEn: "Indicative (varies by state/RTO): ~15–30+ days after passing practical driving test",
      expectedTimelineHi: "अनुमानित (राज्यानुसार भिन्न): ड्राइविंग टेस्ट उत्तीर्ण करने के ~15–30+ दिन बाद",
      officialPortalUrl: "https://sarathi.parivahan.gov.in",
      items: [
        {
          id: "dl-perm-1",
          nameEn: "Valid Learner's Licence (Held ≥30 Days, Within 6-Month Validity)",
          nameHi: "वैध लर्नर लाइसेंस (कम से कम 30 दिन पुराना, 6 माह के भीतर)",
          type: "MANDATORY",
          originalRequired: true,
          photocopyRequired: true,
          selfAttestationRequired: false,
          descriptionEn: "Stage 1 LL issued via Sarathi must remain active and at least 30 days old on test date.",
          descriptionHi: "सारथी पर जारी LL कम से कम 30 दिन पुराना और सक्रिय होना अनिवार्य है।",
          alternativesEn: ["No alternative: Valid LL is a statutory prerequisite for fresh Permanent DL"],
          alternativesHi: ["कोई विकल्प नहीं: नए स्थायी DL के लिए वैध LL कानूनी रूप से अनिवार्य है"],
          howToObtainEn: "Apply for Stage 1 LL on sarathi.parivahan.gov.in.",
          howToObtainHi: "sarathi.parivahan.gov.in पर चरण 1 LL बनवाएं।",
        },
        {
          id: "dl-perm-2",
          docId: "doc-address-proof",
          nameEn: "Address Proof & Roadworthy Test Vehicle (RC, Insurance, PUC)",
          nameHi: "पते का प्रमाण और परीक्षण वाहन (RC, बीमा, PUC सहित)",
          type: "MANDATORY",
          originalRequired: true,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn: "Vehicle matching applied class (MCWG/LMV) + address proof + Form 1A if age 40+/Transport.",
          descriptionHi: "आवेदित श्रेणी का वाहन + पता प्रमाण + (40+/कमर्शियल होने पर) फॉर्म 1A।",
          alternativesEn: ["Aadhaar Card", "Voter ID", "Electricity Bill", "Driving School vehicle (if enrolled)"],
          alternativesHi: ["आधार कार्ड", "वोटर आईडी", "बिजली बिल", "ड्राइविंग स्कूल वाहन"],
          howToObtainEn: "Bring own insured/PUC vehicle or arrange through authorized driving school.",
          howToObtainHi: "वैध बीमा/PUC वाला वाहन या अधिकृत ड्राइविंग स्कूल का वाहन लाएं।",
        },
      ],
      tipsEn: [
        "Central CMVR Rule 32 DL fee is ₹500 per vehicle class (₹200 DL issue + ₹300 skill test); states may add smart-card/postal charges.",
        "Under Section 14 (2019 Amendment), non-transport DL validity is age-based: <30 yrs → until age 40; 30–<50 → 10 yrs; 50–<55 → until age 60; 55+ → 5 yrs (Transport: 5 yrs / Hazardous: 3 yrs).",
      ],
      tipsHi: [
        "CMVR नियम 32 केंद्रीय DL शुल्क ₹500 प्रति श्रेणी (₹200 जारी + ₹300 टेस्ट) है; राज्य स्मार्ट कार्ड/डाक शुल्क अलग जोड़ सकते हैं।",
        "मोटर वाहन (संशोधन) 2019 धारा 14 के तहत निजी DL वैधता: <30 वर्ष → 40 वर्ष तक; 30–50 → 10 वर्ष; 50–55 → 60 वर्ष तक; 55+ → 5 वर्ष (कमर्शियल: 5 वर्ष)।",
      ],
    };
  }

  if (serviceId === "voter-id") {
    const action = answers["voter_action"];
    const isForm8 = action === "form8_shifting";
    const isForm6A = action === "form6a_overseas";

    return {
      serviceId,
      serviceNameEn: "Voter ID (EPIC Card)",
      serviceNameHi: "मतदाता पहचान पत्र (EPIC)",
      scenarioTitleEn: isForm6A
        ? "Overseas Indian (NRI) Voter Registration (Form 6A)"
        : isForm8
        ? "Shift Residence / Correct Details / Replacement EPIC / PwD (Form 8)"
        : "New Voter Registration (Form 6 • Age 18+ or 17+ Advance)",
      scenarioTitleHi: isForm6A
        ? "प्रवासी भारतीय (NRI) मतदाता पंजीकरण (फॉर्म 6A)"
        : isForm8
        ? "निवास स्थानांतरण / सुधार / रिप्लेसमेंट EPIC / PwD (फॉर्म 8)"
        : "नया मतदाता पंजीकरण (फॉर्म 6 • 18+ या 17+ अग्रिम)",
      governmentFee: 0,
      expectedTimelineEn: "Indicative (no guarantee): Depends on ERO scrutiny, claims/objections & roll revision",
      expectedTimelineHi: "अनुमानित (कोई निश्चित गारंटी नहीं): ERO जांच, दावे/आपत्ति व मतदाता सूची चक्र पर निर्भर",
      officialPortalUrl: "https://voters.eci.gov.in",
      items: isForm6A
        ? [
            {
              id: "voter-6a-1",
              nameEn: "Valid Indian Passport (Visa Page + Address Page)",
              nameHi: "वैध भारतीय पासपोर्ट (वीज़ा पृष्ठ व पता पृष्ठ)",
              type: "MANDATORY",
              originalRequired: false,
              photocopyRequired: true,
              selfAttestationRequired: true,
              descriptionEn: "Mandatory for overseas electors under Form 6A; overseas voters vote in person with original passport.",
              descriptionHi: "फॉर्म 6A के तहत प्रवासी मतदाताओं हेतु अनिवार्य; मतदान के समय मूल पासपोर्ट साथ लाना होता है।",
              alternativesEn: ["No alternative to valid Indian Passport for Form 6A"],
              alternativesHi: ["फॉर्म 6A के लिए वैध भारतीय पासपोर्ट का कोई विकल्प नहीं"],
              howToObtainEn: "Renew or obtain Indian Passport via passportindia.gov.in.",
              howToObtainHi: "passportindia.gov.in से भारतीय पासपोर्ट प्राप्त/नवीनीकृत करें।",
            },
            {
              id: "voter-6a-2",
              docId: "doc-photo",
              nameEn: "Recent Color Passport Photograph",
              nameHi: "हालिया पासपोर्ट आकार की रंगीन तस्वीर",
              type: "MANDATORY",
              originalRequired: false,
              photocopyRequired: false,
              selfAttestationRequired: false,
              descriptionEn: "Clear white-background photograph uploaded online with Form 6A.",
              descriptionHi: "फॉर्म 6A के साथ अपलोड करने हेतु सफेद पृष्ठभूमि वाली स्पष्ट तस्वीर।",
              alternativesEn: ["Digital upload on voters.eci.gov.in"],
              alternativesHi: ["voters.eci.gov.in पर डिजिटल अपलोड"],
              howToObtainEn: "Standard passport-size digital photo.",
              howToObtainHi: "मानक पासपोर्ट आकार की डिजिटल फोटो।",
            },
          ]
        : [
            {
              id: "voter-doc-1",
              docId: "doc-dob-proof",
              nameEn: "Proof of Date of Birth / Age",
              nameHi: "जन्म तिथि / आयु का प्रमाण",
              type: "MANDATORY",
              originalRequired: false,
              photocopyRequired: false,
              selfAttestationRequired: true,
              descriptionEn: "Must meet one of 4 qualifying dates (1 Jan, 1 Apr, 1 Jul, 1 Oct); 17+ youth may file Form 6 in advance.",
              descriptionHi: "4 अर्हक तिथियों (1 जन, 1 अप्रै, 1 जुल, 1 अक्टू) में से किसी पर 18 वर्ष; 17+ युवा अग्रिम फॉर्म 6 भर सकते हैं।",
              alternativesEn: ["Birth Certificate", "Aadhaar Card", "10th/12th Certificate", "PAN Card", "Indian Passport", "Driving Licence"],
              alternativesHi: ["जन्म प्रमाण पत्र", "आधार कार्ड", "10वीं/12वीं प्रमाणपत्र", "पैन कार्ड", "पासपोर्ट", "ड्राइविंग लाइसेंस"],
              howToObtainEn: "Birth Certificate, 10th Certificate, Passport, or Aadhaar.",
              howToObtainHi: "जन्म प्रमाण पत्र, 10वीं प्रमाणपत्र, पासपोर्ट या आधार।",
            },
            {
              id: "voter-doc-2",
              docId: "doc-address-proof",
              nameEn: "Proof of Ordinary Residence",
              nameHi: "सामान्य निवास का प्रमाण",
              type: "MANDATORY",
              originalRequired: false,
              photocopyRequired: false,
              selfAttestationRequired: true,
              descriptionEn: "Confirms ordinary stay in the polling constituency (self/parents' utility bill >=1 yr, passbook, passport, Aadhaar, rent/sale deed).",
              descriptionHi: "निर्वाचन क्षेत्र में सामान्य निवास की पुष्टि (स्वयं/माता-पिता का बिल >=1 वर्ष, पासबुक, पासपोर्ट, आधार, किराया/रजिस्ट्री)।",
              alternativesEn: ["Electricity/Water/Gas Bill (>=1 yr)", "Aadhaar Card", "Current Bank Passbook", "Indian Passport", "Registered Rent/Sale Deed"],
              alternativesHi: ["बिजली/पानी/गैस बिल (>=1 वर्ष)", "आधार कार्ड", "बैंक पासबुक", "पासपोर्ट", "पंजीकृत किराया/बैनामा"],
              howToObtainEn: "Recent utility bill, bank passbook, or Aadhaar.",
              howToObtainHi: "उपयोगिता बिल, बैंक पासबुक या आधार।",
            },
            {
              id: "voter-doc-3",
              docId: "doc-photo",
              nameEn: "Recent Color Passport Photograph (Optional Aadhaar Form 6B / Relative EPIC)",
              nameHi: "पासपोर्ट आकार की रंगीन फोटो (आधार 6B व परिवार EPIC वैकल्पिक)",
              type: "MANDATORY",
              originalRequired: false,
              photocopyRequired: false,
              selfAttestationRequired: false,
              descriptionEn: "Upload clear white-background photo. Aadhaar furnishing is STRICTLY VOLUNTARY and relative's EPIC is optional.",
              descriptionHi: "सफेद पृष्ठभूमि फोटो अपलोड करें। आधार देना पूर्णतः स्वैच्छिक (voluntary) है और रिश्तेदार का EPIC भी वैकल्पिक है।",
              alternativesEn: ["Digital photo upload on voters.eci.gov.in"],
              alternativesHi: ["voters.eci.gov.in पर डिजिटल अपलोड"],
              howToObtainEn: "Clear digital headshot against light/white backdrop.",
              howToObtainHi: "सफेद पृष्ठभूमि के सामने स्पष्ट डिजिटल फोटो।",
            },
          ],
      tipsEn: [
        "All ECI voter services (Form 6, Form 6A, Form 6B, Form 8) carry ₹0 official fee on voters.eci.gov.in.",
        "Furnishing Aadhaar is strictly voluntary, and providing a relative's EPIC number is NOT compulsory.",
        "BLO verification and physical EPIC delivery depend on ERO schedules and roll revision cycles (not guaranteed in fixed days); e-EPIC can be downloaded digitally once issued.",
      ],
      tipsHi: [
        "ECI की सभी मतदाता सेवाएं (फॉर्म 6, 6A, 6B, 8) voters.eci.gov.in पर पूरी तरह निःशुल्क (₹0) हैं।",
        "आधार नंबर देना पूरी तरह स्वैच्छिक है, और रिश्तेदार का EPIC नंबर देना अनिवार्य नहीं है।",
        "BLO सत्यापन व भौतिक कार्ड डिलीवरी ERO और निर्वाचन नामावली चक्र पर निर्भर करती है; जारी होने पर आप e-EPIC ऑनलाइन डाउनलोड कर सकते हैं।",
      ],
    };
  }

  if (serviceId === "birth-certificate") {
    const place = answers["birth_place"];
    const delay = answers["birth_delay"];
    const isAbroad = place === "abroad";
    const isHome = place === "home";
    const isWithin21 = !delay || delay === "within_21_days";
    const is22to30 = delay === "days_22_to_30";
    const is31to1yr = delay === "days_31_to_1yr";
    const isOver1Yr = delay === "delayed_after_year";

    return {
      serviceId,
      serviceNameEn: "Birth Certificate",
      serviceNameHi: "जन्म प्रमाण पत्र",
      scenarioTitleEn: isAbroad
        ? "Birth Abroad to Indian Citizens (Embassy / Consulate)"
        : `${isHome ? "Home Birth" : "Hospital Birth"} • ${
            isOver1Yr
              ? "Delayed >1 Year (Magistrate Order)"
              : is31to1yr
              ? "31 Days – 1 Year (District Registrar Permission)"
              : is22to30
              ? "22 – 30 Days (Late Fee)"
              : "Within 21 Days (Ordinary Free Registration)"
          }`,
      scenarioTitleHi: isAbroad
        ? "विदेश में भारतीय माता-पिता के यहाँ जन्म (दूतावास पंजीकरण)"
        : `${isHome ? "घर पर जन्म" : "अस्पताल में जन्म"} • ${
            isOver1Yr
              ? "1 वर्ष से अधिक विलंबित (मजिस्ट्रेट आदेश)"
              : is31to1yr
              ? "31 दिन – 1 वर्ष (जिला रजिस्ट्रार अनुमति)"
              : is22to30
              ? "22 – 30 दिन (विलंब शुल्क)"
              : "21 दिनों के भीतर (निःशुल्क सामान्य पंजीकरण)"
          }`,
      governmentFee: 0,
      feeDisplayEn: isAbroad
        ? "Consular fee varies by Indian Mission"
        : isWithin21
        ? "₹0 within 21 days (copy fee varies by State)"
        : "Delayed / late fee varies by State",
      feeDisplayHi: isAbroad
        ? "भारतीय दूतावास अनुसार वाणिज्य दूतावास शुल्क"
        : isWithin21
        ? "21 दिन के भीतर ₹0 (प्रति शुल्क राज्यानुसार)"
        : "विलंब शुल्क राज्यानुसार भिन्न",
      expectedTimelineEn: "Varies by State & Municipality (no uniform timeline; verify on CRS / State portal)",
      expectedTimelineHi: "राज्य व नगर निकाय के अनुसार भिन्न (कोई एकल निश्चित समय-सीमा नहीं; पोर्टल जांचें)",
      officialPortalUrl: isAbroad ? "https://www.mea.gov.in" : "https://crsorgi.gov.in",
      items: isAbroad
        ? [
            {
              id: "birth-ab-1",
              nameEn: "Local Foreign Birth Certificate + Parents' Indian Passports",
              nameHi: "स्थानीय विदेशी जन्म प्रमाण पत्र + माता-पिता के भारतीय पासपोर्ट",
              type: "MANDATORY",
              originalRequired: true,
              photocopyRequired: true,
              selfAttestationRequired: true,
              descriptionEn: "First register locally abroad, then register consular birth at the Indian Embassy/Consulate under Citizenship Act rules (not domestic CRS).",
              descriptionHi: "पहले स्थानीय देश में व फिर भारतीय दूतावास/वाणिज्य दूतावास में नागरिकता नियमों के तहत पंजीकरण कराएं (घरेलू CRS पर नहीं)।",
              alternativesEn: ["No domestic CRS registration for births outside India"],
              alternativesHi: ["भारत से बाहर हुए जन्मों के लिए घरेलू CRS लागू नहीं होता"],
              howToObtainEn: "Contact nearest Indian Embassy/Consulate.",
              howToObtainHi: "निकटतम भारतीय दूतावास / वाणिज्य दूतावास से संपर्क करें।",
            },
          ]
        : [
            {
              id: "birth-doc-1",
              nameEn: isHome
                ? "Home Birth Declaration, Witness Statements & ASHA/Anganwadi/Ward Report"
                : "Institutional Hospital Birth Report / Discharge Slip (Form 1)",
              nameHi: isHome
                ? "घर पर जन्म घोषणा, गवाह विवरण व आशा/आंगनवाड़ी/वार्ड रिपोर्ट"
                : "अस्पताल जन्म सूचना प्रपत्र (फॉर्म 1) / डिस्चार्ज स्लिप",
              type: "MANDATORY",
              originalRequired: true,
              photocopyRequired: true,
              selfAttestationRequired: false,
              descriptionEn: isHome
                ? "Family must report home births to the local Registrar along with local health worker/ward verification."
                : "Hospitals typically submit institutional birth details to the Registrar; confirm parent & child details before entry.",
              descriptionHi: isHome
                ? "घर पर जन्म की सूचना स्थानीय स्वास्थ्य कार्यकर्ता/वार्ड सत्यापन सहित रजिस्ट्रार को देनी होती है।"
                : "अस्पताल संस्थान के जन्म की रिपोर्ट सीधे रजिस्ट्रार को भेजते हैं; नामों की वर्तनी जांच लें।",
              alternativesEn: ["Medical birth attendant declaration"],
              alternativesHi: ["प्रसव कराने वाले चिकित्साकर्मी की घोषणा"],
              howToObtainEn: isHome ? "Local ASHA/Anganwadi worker or Panchayat/Ward office." : "Hospital Medical Records Dept.",
              howToObtainHi: isHome ? "स्थानीय आशा/आंगनवाड़ी कार्यकर्ता या ग्राम पंचायत/वार्ड।" : "अस्पताल के मेडिकल रिकॉर्ड विभाग से।",
            },
            {
              id: "birth-doc-2",
              docId: "doc-aadhaar",
              nameEn: "Parents' Identity & Address Proof",
              nameHi: "माता-पिता का पहचान व पते का प्रमाण",
              type: "MANDATORY",
              originalRequired: true,
              photocopyRequired: true,
              selfAttestationRequired: true,
              descriptionEn: "Both parents' Aadhaar, Voter ID, or Passport.",
              descriptionHi: "माता और पिता दोनों के आधार, वोटर आईडी या पासपोर्ट।",
              alternativesEn: ["Aadhaar Card", "Indian Passport", "Voter ID (EPIC)"],
              alternativesHi: ["आधार कार्ड", "भारतीय पासपोर्ट", "मतदाता पहचान पत्र"],
              howToObtainEn: "Parents' valid government IDs.",
              howToObtainHi: "माता-पिता के वैध सरकारी पहचान पत्र।",
            },
            ...(isOver1Yr
              ? [
                  {
                    id: "birth-doc-3",
                    nameEn: "Non-Availability Certificate (NAC), Affidavit & SDM/Magistrate Order",
                    nameHi: "अनुपलब्धता प्रमाण पत्र (NAC), हलफनामा व SDM/मजिस्ट्रेट आदेश",
                    type: "MANDATORY" as const,
                    originalRequired: true,
                    photocopyRequired: true,
                    selfAttestationRequired: false,
                    descriptionEn:
                      "Under Sec. 13(3) RBD Act, births >1 year old require NAC from local registrar + affidavit/supporting proof + written Magistrate order.",
                    descriptionHi:
                      "धारा 13(3) के तहत 1 वर्ष से अधिक देरी पर NAC + हलफनामा/स्कूल-मेडिकल साक्ष्य + मजिस्ट्रेट का लिखित आदेश अनिवार्य है।",
                    alternativesEn: ["Supporting school leaving/hospital/immunization records for Magistrate review"],
                    alternativesHi: ["मजिस्ट्रेट जांच हेतु स्कूल/अस्पताल/टीकाकरण रिकॉर्ड"],
                    howToObtainEn: "Request NAC from local Municipal/CRS office, then apply to SDM/Magistrate.",
                    howToObtainHi: "स्थानीय नगर निगम से NAC लेकर SDM/मजिस्ट्रेट के समक्ष आवेदन करें।",
                  },
                ]
              : is31to1yr
              ? [
                  {
                    id: "birth-doc-3b",
                    nameEn: "Written Permission of District Registrar / Prescribed Officer + Affidavit",
                    nameHi: "जिला रजिस्ट्रार / निर्धारित अधिकारी की लिखित अनुमति + हलफनामा",
                    type: "MANDATORY" as const,
                    originalRequired: true,
                    photocopyRequired: true,
                    selfAttestationRequired: true,
                    descriptionEn: "Required under Sec. 13(2) RBD Act for births registered between 31 days and 1 year.",
                    descriptionHi: "31 दिन से 1 वर्ष के बीच पंजीकरण हेतु धारा 13(2) के तहत आवश्यक।",
                    alternativesEn: ["Prescribed state authority permission order"],
                    alternativesHi: ["राज्य-निर्धारित अधिकारी का अनुमति आदेश"],
                    howToObtainEn: "Local Municipal / District Registrar office.",
                    howToObtainHi: "स्थानीय नगरपालिका / जिला रजिस्ट्रार कार्यालय।",
                  },
                ]
              : []),
          ],
      tipsEn: [
        isWithin21
          ? "Statutory registration within 21 days is FREE (₹0) under the RBD Act, 1969 (certificate copy fees or late fees vary by State/Municipality)."
          : is22to30
          ? "22–30 day registration requires a prescribed state late fee at the local Registrar."
          : "Late fees, District Registrar permissions, Magistrate orders, and SLA timelines vary by State/Municipality—confirm on your local CRS/municipal portal.",
        "Adding a blank child's name (Sec. 14) is free within 1 year, carries state late fees up to 15 years, and beyond 15 years depends on state relaxation rules.",
      ],
      tipsHi: [
        isWithin21
          ? "RBD अधिनियम, 1969 के तहत 21 दिन के भीतर पंजीकरण निःशुल्क (₹0) है (प्रति शुल्क या विलंब शुल्क राज्य/नगर निकाय अनुसार भिन्न होते हैं)।"
          : is22to30
          ? "22–30 दिन के बीच स्थानीय रजिस्ट्रार के पास राज्य-निर्धारित विलंब शुल्क देय होता है।"
          : "विलंब शुल्क, जिला रजिस्ट्रार अनुमति, मजिस्ट्रेट आदेश और समय-सीमा राज्य/नगर निगम के अनुसार भिन्न होते हैं—स्थानीय पोर्टल पर जांचें।",
        "धारा 14 के तहत खाली छोड़ा गया नाम 1 वर्ष तक निःशुल्क, 15 वर्ष तक विलंब शुल्क के साथ और 15 वर्ष के बाद राज्य छूट नियमों के अधीन जुड़ता है।",
      ],
    };
  }

  if (serviceId === "income-certificate") {
    const isSalaried = answers["income_type"] === "salaried";
    return {
      serviceId,
      serviceNameEn: "Income Certificate",
      serviceNameHi: "आय प्रमाण पत्र",
      scenarioTitleEn: isSalaried
        ? "Income Certificate (Salaried / Form 16 / ITR)"
        : "Income Certificate (Agriculture / Self-Employed / Other)",
      scenarioTitleHi: isSalaried
        ? "आय प्रमाण पत्र (वेतनभोगी / फॉर्म 16 / ITR)"
        : "आय प्रमाण पत्र (कृषि / स्वरोज़गार / अन्य स्रोत)",
      governmentFee: 0,
      feeDisplayEn: "Varies by State (Free – ₹50+ • Check e-District)",
      feeDisplayHi: "राज्य अनुसार भिन्न (निःशुल्क – ₹50+ • ई-डिस्ट्रिक्ट देखें)",
      expectedTimelineEn: "Varies by State SLA (indicative ~7–21+ working days; verify on e-District)",
      expectedTimelineHi: "राज्य SLA के अनुसार भिन्न (अनुमानित ~7–21+ कार्य दिवस; ई-डिस्ट्रिक्ट जांचें)",
      officialPortalUrl: "https://services.india.gov.in",
      items: [
        {
          id: "inc-doc-1",
          nameEn: isSalaried ? "Salary Slips / Form 16 / ITR Acknowledgment" : "Self-Declaration Affidavit & Revenue/Land Records",
          nameHi: isSalaried ? "वेतन पर्ची / फॉर्म 16 / आयकर रिटर्न पावती" : "स्व-घोषणा हलफनामा और राजस्व/भूमि अभिलेख",
          type: "MANDATORY",
          originalRequired: true,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn: isSalaried
            ? "Employer-issued Form 16 / salary certificate or ITR-V."
            : "States annual gross household income from all sources; verified by Patwari/Revenue Inspector.",
          descriptionHi: isSalaried
            ? "नियोक्ता द्वारा जारी फॉर्म 16 / वेतन प्रमाण पत्र या ITR-V।"
            : "सभी स्रोतों से वार्षिक पारिवारिक आय घोषित करता है; पटवारी द्वारा सत्यापित।",
          alternativesEn: ["ITR-V", "Employer Salary Certificate", "Patwari / Village Revenue Report"],
          alternativesHi: ["आईटीआर पावती", "वेतन प्रमाण पत्र", "पटवारी / ग्राम राजस्व रिपोर्ट"],
          howToObtainEn: "Employer or local Tehsil Revenue Officer.",
          howToObtainHi: "नियोक्ता या स्थानीय तहसील राजस्व कार्यालय।",
        },
        {
          id: "inc-doc-2",
          docId: "doc-address-proof",
          nameEn: "Identity & Family Residence Proof (Ration Card / Family ID / Aadhaar)",
          nameHi: "पहचान व पारिवारिक निवास प्रमाण (राशन कार्ड / परिवार आईडी / आधार)",
          type: "MANDATORY",
          originalRequired: true,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn: "Establishes household composition and jurisdiction within issuing Tehsil/Circle.",
          descriptionHi: "परिवार की संरचना और संबंधित तहसील अधिकार क्षेत्र की पुष्टि करता है।",
          alternativesEn: ["Aadhaar Card", "Ration Card", "Voter ID", "State Family ID", "Electricity Bill"],
          alternativesHi: ["आधार कार्ड", "राशन कार्ड", "वोटर आईडी", "परिवार पहचान पत्र", "बिजली बिल"],
          howToObtainEn: "State Food & Civil Supplies or local utility records.",
          howToObtainHi: "खाद्य आपूर्ति विभाग या बिजली/निवास प्रमाण।",
        },
      ],
      tipsEn: [
        "Fees (free to ~₹50+) and processing times vary strictly by State/UT—verify exact fee & portal on services.india.gov.in or your State e-District.",
        "Report total household income; validity in most states is 6 months to 1 financial year.",
        "For Central EWS or OBC-NCL, separate land/asset or salary-exclusion rules apply beyond a general income certificate.",
      ],
      tipsHi: [
        "शुल्क (निःशुल्क से ₹50+ तक) व समय-सीमा राज्य अनुसार भिन्न होते हैं—सटीक विवरण अपने राज्य के ई-डिस्ट्रिक्ट पोर्टल पर देखें।",
        "पूरे परिवार की कुल आय घोषित करें; अधिकांश राज्यों में वैधता 6 महीने से 1 वित्तीय वर्ष होती है।",
        "केंद्रीय EWS या OBC-NCL के लिए अतिरिक्त भूमि/संपत्ति या वेतन-छूट नियम अलग से लागू होते हैं।",
      ],
    };
  }

  if (serviceId === "domicile-certificate") {
    return {
      serviceId,
      serviceNameEn: "Domicile / Residence Certificate",
      serviceNameHi: "मूल निवास / अधिवास प्रमाण पत्र",
      scenarioTitleEn: "State Domicile Certificate (Verify State Residency Years)",
      scenarioTitleHi: "राज्य मूल निवास प्रमाण पत्र (राज्य की निवास अवधि नियम जांचें)",
      governmentFee: 0,
      feeDisplayEn: "Varies by State (Free – ₹50+ + Stamp Fee)",
      feeDisplayHi: "राज्य अनुसार भिन्न (निःशुल्क – ₹50+ + स्टाम्प शुल्क)",
      expectedTimelineEn: "Varies by State SLA (indicative ~14–21+ working days; verify on e-District)",
      expectedTimelineHi: "राज्य SLA के अनुसार भिन्न (अनुमानित ~14–21+ कार्य दिवस; ई-डिस्ट्रिक्ट जांचें)",
      officialPortalUrl: "https://services.india.gov.in",
      items: [
        {
          id: "dom-doc-1",
          docId: "doc-address-proof",
          nameEn: "Multi-Year Continuous Residence Proofs (per State Threshold)",
          nameHi: "निर्धारित वर्षों का निरंतर निवास प्रमाण (राज्य नियम अनुसार)",
          type: "MANDATORY",
          originalRequired: true,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn: "Continuous stay tenure varies by state (commonly 3 to 15 years) via utility bills, land deeds, or electoral roll entries.",
          descriptionHi: "निरंतर निवास अवधि राज्य अनुसार भिन्न (आमतौर पर 3 से 15 वर्ष) होती है—बिल, भूमि अभिलेख या मतदाता सूची प्रस्तुत करें।",
          alternativesEn: ["Electricity/Water bills across years", "Registered Sale/Land Deed", "Voter Roll Entry", "Ration Card"],
          alternativesHi: ["विभिन्न वर्षों के बिजली/पानी बिल", "पंजीकृत भूमि/बैनामा", "मतदाता सूची", "राशन कार्ड"],
          howToObtainEn: "Utility board history or Tehsil land registry.",
          howToObtainHi: "बिजली विभाग की रसीदें या तहसील भू-अभिलेख।",
        },
        {
          id: "dom-doc-2",
          nameEn: "School/College Records in State & Identity Proof",
          nameHi: "राज्य में शिक्षा के प्रमाण पत्र व पहचान पत्र",
          type: "MANDATORY",
          originalRequired: true,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn: "Board marksheets/TC from schools in the state + Aadhaar/Voter ID/Affidavit (marriage cert if claiming spouse domicile).",
          descriptionHi: "राज्य स्थित स्कूल की मार्कशीट/TC + आधार/वोटर आईडी/हलफनामा (विवाह आधार पर विवाह प्रमाण पत्र)।",
          alternativesEn: ["10th/12th Marksheet in State", "School Bonafide/TC", "Aadhaar Card / Voter ID"],
          alternativesHi: ["राज्य से 10वीं/12वीं मार्कशीट", "स्कूल बोनाफाइड/TC", "आधार / वोटर आईडी"],
          howToObtainEn: "School/college administration.",
          howToObtainHi: "विद्यालय / महाविद्यालय प्रशासन से।",
        },
      ],
      tipsEn: [
        "State portal URLs, continuous-stay years (3–15 yrs), and stamp/processing fees vary by State/UT—verify via services.india.gov.in.",
        "Generally a citizen may hold domicile of only ONE Indian state at any time.",
      ],
      tipsHi: [
        "पोर्टल लिंक, निवास वर्षों की सीमा (3–15 वर्ष) व शुल्क हर राज्य में अलग होते हैं—services.india.gov.in पर अपने राज्य का पोर्टल देखें।",
        "सामान्यतः कोई भी नागरिक एक समय में भारत के केवल एक ही राज्य का मूल निवास रख सकता है।",
      ],
    };
  }

  if (serviceId === "caste-certificate") {
    const isScSt = answers["caste_category"] === "sc_st";
    return {
      serviceId,
      serviceNameEn: "Caste Certificate (SC / ST / OBC)",
      serviceNameHi: "जाति प्रमाण पत्र (SC / ST / OBC)",
      scenarioTitleEn: isScSt
        ? "SC / ST Caste Certificate (Lifetime Validity)"
        : "OBC — Non-Creamy Layer (NCL) Certificate (Annual Renewal)",
      scenarioTitleHi: isScSt
        ? "अनुसूचित जाति / जनजाति (SC/ST) प्रमाण पत्र (आजीवन वैध)"
        : "अन्य पिछड़ा वर्ग (OBC-NCL) प्रमाण पत्र (वार्षिक नवीनीकरण)",
      governmentFee: 0,
      feeDisplayEn: "Varies by State (Free – ₹50+ • Check e-District)",
      feeDisplayHi: "राज्य अनुसार भिन्न (निःशुल्क – ₹50+ • ई-डिस्ट्रिक्ट देखें)",
      expectedTimelineEn: "Varies by State SLA (indicative ~15–30+ working days; verify on e-District)",
      expectedTimelineHi: "राज्य SLA के अनुसार भिन्न (अनुमानित ~15–30+ कार्य दिवस; ई-डिस्ट्रिक्ट जांचें)",
      officialPortalUrl: "https://services.india.gov.in",
      items: [
        {
          id: "caste-doc-1",
          nameEn: "Paternal / Ancestral Community Proof & Genealogy (Vanshavali)",
          nameHi: "पिता / पैतृक समुदाय प्रमाण व वंशावली रिकॉर्ड",
          type: "MANDATORY",
          originalRequired: true,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn:
            "Father's/paternal relative's caste certificate or pre-cutoff revenue/settlement/school archive record per state rules.",
          descriptionHi:
            "पिता/पैतृक रिश्तेदार का जाति प्रमाण पत्र या कटऑफ पूर्व राजस्व/स्कूल अभिलेख (राज्य नियमों के अनुसार)।",
          alternativesEn: ["Father's/Paternal Uncle's Caste Certificate", "Pre-cutoff Revenue Land Record", "School Archive mentioning caste"],
          alternativesHi: ["पिता/चाचा का जाति प्रमाण पत्र", "कटऑफ पूर्व भू-राजस्व अभिलेख", "जाति दर्ज स्कूल रिकॉर्ड"],
          howToObtainEn: "Family archives or Tehsil Revenue Record Room.",
          howToObtainHi: "पारिवारिक दस्तावेज़ या तहसील अभिलेखागार।",
        },
        ...(!isScSt
          ? [
              {
                id: "caste-doc-2",
                docId: "doc-income-cert",
                nameEn: "OBC-NCL Parental Income (<₹8L Non-Salary/Agri) & Officer Status Proof",
                nameHi: "OBC-NCL माता-पिता की आय (<₹8L गैर-वेतन/कृषि) व पद स्थिति प्रमाण",
                type: "MANDATORY" as const,
                originalRequired: true,
                photocopyRequired: true,
                selfAttestationRequired: true,
                descriptionEn:
                  "Under DoPT rules, salary & agricultural income are excluded from the ₹8 Lakh ceiling (3-yr non-salary/agri check + Group A/Class I parent rules apply).",
                descriptionHi:
                  "DoPT नियमों में ₹8 लाख सीमा से वेतन व कृषि आय अलग रखी जाती है (अन्य स्रोतों से 3-वर्षीय आय व Group A / Class I पद नियम लागू)।",
                alternativesEn: ["State Income Certificate", "3-Year ITRs & Parent Service Certificate"],
                alternativesHi: ["राज्य आय प्रमाण पत्र", "3 वर्ष का ITR व सेवा प्रमाण पत्र"],
                howToObtainEn: "Apply for Income Certificate on State e-District portal + gather parent ITR/service records.",
                howToObtainHi: "ई-डिस्ट्रिक्ट से आय प्रमाण पत्र व माता-पिता के ITR/सेवा रिकॉर्ड लें।",
              },
            ]
          : []),
      ],
      tipsEn: [
        "State fees and SLAs vary by State/UT; confirm Central OBC-NCL vs State OBC format before submitting.",
        "SC/ST caste certificates do not expire, whereas OBC Non-Creamy Layer (NCL) status requires periodic/annual renewal.",
      ],
      tipsHi: [
        "शुल्क व समय-सीमा राज्य अनुसार भिन्न हैं; आवेदन से पहले केंद्रीय (Central) बनाम राज्य (State) प्रारूप की जांच करें।",
        "SC/ST प्रमाण पत्र आजीवन वैध होते हैं, जबकि OBC नॉन-क्रीमी लेयर (NCL) को प्रतिवर्ष/निर्धारित अवधि पर नवीनीकृत कराना होता है।",
      ],
    };
  }

  if (serviceId === "character-certificate") {
    const isVisa = answers["pcc_purpose"] === "visa_emigration";
    return {
      serviceId,
      serviceNameEn: "Character Certificate & Police Clearance (PCC)",
      serviceNameHi: "चरित्र प्रमाण पत्र व पुलिस क्लीयरेंस (PCC)",
      scenarioTitleEn: isVisa
        ? "Passport Seva PCC (Foreign Visa / Immigration / PR)"
        : "State Police Character Verification (Domestic / CCTNS)",
      scenarioTitleHi: isVisa
        ? "पासपोर्ट सेवा PCC (विदेशी वीज़ा / इमिग्रेशन / PR)"
        : "राज्य पुलिस चरित्र सत्यापन (घरेलू / CCTNS)",
      governmentFee: isVisa ? 500 : 0,
      feeDisplayEn: isVisa ? "₹500 (Passport Seva PCC)" : "Varies by State Police (often ₹100–₹500)",
      feeDisplayHi: isVisa ? "₹500 (पासपोर्ट सेवा PCC)" : "राज्य पुलिस अनुसार भिन्न (अक्सर ₹100–₹500)",
      expectedTimelineEn: isVisa
        ? "Indicative: Depends on PSK slot & police verification"
        : "Varies by State Police (indicative ~7–20+ working days)",
      expectedTimelineHi: isVisa
        ? "अनुमानित: PSK स्लॉट व पुलिस सत्यापन पर निर्भर"
        : "राज्य पुलिस अनुसार भिन्न (अनुमानित ~7–20+ कार्य दिवस)",
      officialPortalUrl: isVisa ? "https://www.passportindia.gov.in" : "https://digitalpolice.gov.in",
      items: isVisa
        ? [
            {
              id: "pcc-visa-1",
              nameEn: "Valid Original Indian Passport + Self-Attested Copies",
              nameHi: "वैध मूल भारतीय पासपोर्ट + स्व-प्रमाणित प्रतियां",
              type: "MANDATORY",
              originalRequired: true,
              photocopyRequired: true,
              selfAttestationRequired: true,
              descriptionEn: "Foreign visa/immigration PCC requires applying on passportindia.gov.in (₹500) and visiting a PSK/POPSK.",
              descriptionHi: "विदेशी वीज़ा/इमिग्रेशन PCC के लिए passportindia.gov.in (₹500) पर आवेदन व PSK जाना अनिवार्य है।",
              alternativesEn: ["No alternative: Valid Passport is required for Passport Seva PCC"],
              alternativesHi: ["कोई विकल्प नहीं: पासपोर्ट सेवा PCC हेतु वैध पासपोर्ट अनिवार्य है"],
              howToObtainEn: "Apply for Passport via passportindia.gov.in if not held.",
              howToObtainHi: "यदि पासपोर्ट नहीं है तो passportindia.gov.in पर आवेदन करें।",
            },
            {
              id: "pcc-visa-2",
              nameEn: "Visa / Employment Offer / Sponsor Letter & PSK Appointment",
              nameHi: "वीज़ा / नौकरी प्रस्ताव / स्पॉन्सर पत्र व PSK अपॉइंटमेंट",
              type: "CONDITIONAL",
              originalRequired: true,
              photocopyRequired: true,
              selfAttestationRequired: true,
              descriptionEn: "Embassy/employer request supporting PCC application at PSK.",
              descriptionHi: "PSK में PCC आवेदन के समर्थन हेतु दूतावास/नियोक्ता का पत्र।",
              alternativesEn: ["Present Address proof if address changed since passport issuance"],
              alternativesHi: ["पासपोर्ट के बाद पता बदलने पर वर्तमान पता प्रमाण"],
              howToObtainEn: "Sponsoring employer / foreign mission checklist.",
              howToObtainHi: "नियोक्ता या संबंधित दूतावास से।",
            },
          ]
        : [
            {
              id: "pcc-doc-1",
              docId: "doc-aadhaar",
              nameEn: "Identity and Present Address Verification Proof",
              nameHi: "पहचान व वर्तमान पते का सत्यापन दस्तावेज़",
              type: "MANDATORY",
              originalRequired: true,
              photocopyRequired: true,
              selfAttestationRequired: true,
              descriptionEn: "Aadhaar, Passport, or Voter ID matching applicant's current residence.",
              descriptionHi: "आवेदक के वर्तमान निवास से मेल खाता आधार, पासपोर्ट या वोटर आईडी।",
              alternativesEn: ["Aadhaar Card", "Indian Passport", "Voter ID (EPIC)", "Driving Licence"],
              alternativesHi: ["आधार कार्ड", "पासपोर्ट", "वोटर आईडी", "ड्राइविंग लाइसेंस"],
              howToObtainEn: "Valid government photo/address ID.",
              howToObtainHi: "वैध सरकारी पहचान व पता प्रमाण।",
            },
            {
              id: "pcc-doc-2",
              nameEn: "Two Local Neighborhood References + Photo (Per State Portal)",
              nameHi: "दो स्थानीय पड़ोसियों के संदर्भ व फोटो (राज्य पोर्टल अनुसार)",
              type: "MANDATORY",
              originalRequired: true,
              photocopyRequired: false,
              selfAttestationRequired: false,
              descriptionEn: "Required where specified by State Police CCTNS verification forms.",
              descriptionHi: "राज्य पुलिस CCTNS सत्यापन प्रपत्र के अनुसार आवश्यक विवरण।",
              alternativesEn: ["RWA / Ward confirmation or employer forwarding letter"],
              alternativesHi: ["RWA / वार्ड पुष्टि या नियोक्ता पत्र"],
              howToObtainEn: "Neighbors or employer.",
              howToObtainHi: "पड़ोसी या नियोक्ता से।",
            },
          ],
      tipsEn: [
        isVisa
          ? "Passport Seva PCC fee is ₹500 (+ gateway charges if any) and requires PSK/POPSK biometrics."
          : "Domestic Character Certificate fees vary across State Police CCTNS portals (often ₹100–₹500; verify on your state portal via digitalpolice.gov.in).",
        "Employers and embassies typically accept PCCs issued within the last 3 to 6 months.",
      ],
      tipsHi: [
        isVisa
          ? "पासपोर्ट सेवा PCC शुल्क ₹500 (+ गेटवे शुल्क यदि हो) है और इसके लिए PSK/POPSK में बायोमेट्रिक्स आवश्यक है।"
          : "घरेलू चरित्र प्रमाण पत्र शुल्क राज्य पुलिस CCTNS पोर्टल के अनुसार भिन्न होते हैं (आमतौर पर ₹100–₹500; अपने राज्य पोर्टल पर जांचें)।",
        "नियोक्ता व दूतावास आमतौर पर पिछले 3 से 6 महीनों के भीतर जारी PCC स्वीकार करते हैं।",
      ],
    };
  }

  // Default fallback for other services
  return {
    serviceId,
    serviceNameEn: "Verified Government Service",
    serviceNameHi: "सत्यापित सरकारी सेवा",
    scenarioTitleEn: "Standard Citizen Application Checklist",
    scenarioTitleHi: "मानक नागरिक आवेदन चेकलिस्ट",
    governmentFee: 50,
    expectedTimelineEn: "15–21 working days",
    expectedTimelineHi: "15–21 कार्य दिवस",
    officialPortalUrl: "https://services.india.gov.in",
    items: [
      {
        id: "gen-doc-1",
        nameEn: "Proof of Identity (Aadhaar / Voter ID)",
        nameHi: "पहचान का प्रमाण (आधार / मतदाता पहचान पत्र)",
        type: "MANDATORY",
        originalRequired: true,
        photocopyRequired: true,
        selfAttestationRequired: true,
        descriptionEn: "Primary proof confirming legal name and identity.",
        descriptionHi: "कानूनी नाम और पहचान की पुष्टि करने वाला प्राथमिक प्रमाण।",
        alternativesEn: ["Aadhaar Card", "Voter ID Card", "Passport", "Driving Licence"],
        alternativesHi: ["आधार कार्ड", "मतदाता पहचान पत्र", "पासपोर्ट", "ड्राइविंग लाइसेंस"],
        howToObtainEn: "Use your Aadhaar or Voter ID.",
        howToObtainHi: "अपने आधार या वोटर आईडी का प्रयोग करें।",
      },
      {
        id: "gen-doc-2",
        nameEn: "Proof of Current Residence",
        nameHi: "वर्तमान निवास का प्रमाण",
        type: "MANDATORY",
        originalRequired: true,
        photocopyRequired: true,
        selfAttestationRequired: true,
        descriptionEn: "Proof validating where you currently live.",
        descriptionHi: "आप वर्तमान में कहाँ रहते हैं, इसकी पुष्टि करने वाला प्रमाण।",
        alternativesEn: ["Electricity Bill", "Ration Card", "Bank Passbook", "Rent Agreement"],
        alternativesHi: ["बिजली का बिल", "राशन कार्ड", "बैंक पासबुक", "किराया समझौता"],
        howToObtainEn: "Electricity bill or registered bank passbook.",
        howToObtainHi: "बिजली का बिल या बैंक पासबुक।",
      },
      {
        id: "gen-doc-3",
        nameEn: "Passport Size Photographs (2 copies)",
        nameHi: "पासपोर्ट आकार की तस्वीरें (2 प्रतियां)",
        type: "BEFORE_APPLYING",
        originalRequired: true,
        photocopyRequired: false,
        selfAttestationRequired: false,
        descriptionEn: "Recent passport size photos with clear white background.",
        descriptionHi: "सफेद पृष्ठभूमि वाली हालिया पासपोर्ट आकार की तस्वीरें।",
        alternativesEn: ["None"],
        alternativesHi: ["कोई अन्य विकल्प नहीं"],
        howToObtainEn: "Local photo studio or color print.",
        howToObtainHi: "स्थानीय फोटो स्टूडियो से प्राप्त करें।",
      },
    ],
    tipsEn: [
      "Carry original documents for counter verification alongside self-attested photocopies.",
      "Check official portal guidelines for state-specific exemptions.",
    ],
    tipsHi: [
      "स्व-हस्ताक्षरित फोटोकॉपी के साथ काउंटर सत्यापन के लिए मूल दस्तावेज़ साथ रखें।",
      "राज्य-विशिष्ट छूट के लिए आधिकारिक पोर्टल दिशानिर्देश देखें।",
    ],
  };
}
