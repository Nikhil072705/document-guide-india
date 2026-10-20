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
      subtitleEn: "Select the option that best matches your requirement.",
      subtitleHi: "अपनी आवश्यकता के अनुसार सही विकल्प चुनें।",
      options: [
        {
          id: "instant_epan",
          labelEn: "Instant e-PAN (Free, 10 Minutes)",
          labelHi: "तत्काल ई-पैन (निःशुल्क, 10 मिनट)",
          descriptionEn: "Paperless digital PAN card using Aadhaar e-KYC. Cost: ₹0.",
          descriptionHi: "आधार ई-केवाईसी के माध्यम से पेपरलेस डिजिटल पैन कार्ड। शुल्क: ₹0।",
        },
        {
          id: "physical_pan",
          labelEn: "New Physical PAN Card (Plastic Card Delivered)",
          labelHi: "नया भौतिक पैन कार्ड (घर पर प्लास्टिक कार्ड डिलीवरी)",
          descriptionEn: "Printed PVC card delivered by Speed Post. Cost: ₹107.",
          descriptionHi: "स्पीड पोस्ट द्वारा घर पर प्लास्टिक कार्ड भेजा जाएगा। शुल्क: ₹107।",
        },
        {
          id: "reprint_correction",
          labelEn: "Correction in PAN or Reprint Lost Card",
          labelHi: "पैन में सुधार या खोए हुए कार्ड का पुनर्मुद्रण (Reprint)",
          descriptionEn: "Update existing details or get duplicate card. Cost: ₹50.",
          descriptionHi: "मौजूदा विवरण अपडेट करें या डुप्लीकेट कार्ड प्राप्त करें। शुल्क: ₹50।",
        },
      ],
    },
    {
      id: "aadhaar_linked",
      serviceId: "pan-card",
      titleEn: "Is your mobile number linked to your Aadhaar card?",
      titleHi: "क्या आपका मोबाइल नंबर आपके आधार कार्ड से लिंक है?",
      subtitleEn: "This determines whether you can complete the process online via OTP.",
      subtitleHi: "इससे यह तय होता है कि आप ओटीपी के ज़रिए प्रक्रिया ऑनलाइन पूरी कर सकते हैं या नहीं।",
      options: [
        {
          id: "yes_linked",
          labelEn: "Yes, active and receives OTP",
          labelHi: "हाँ, सक्रिय है और ओटीपी आता है",
          descriptionEn: "You can complete verification paperless in 5 minutes.",
          descriptionHi: "आप 5 मिनट में बिना किसी कागजी दस्तावेज़ के सत्यापन कर सकते हैं।",
        },
        {
          id: "not_linked",
          labelEn: "No or Not sure",
          labelHi: "नहीं या पक्का पता नहीं",
          descriptionEn: "Physical documents or biometric assistance at CSC center required.",
          descriptionHi: "सीएससी केंद्र पर भौतिक दस्तावेज़ या बायोमेट्रिक सत्यापन आवश्यक होगा।",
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
          descriptionEn: "Never held an Indian passport before.",
          descriptionHi: "पहले कभी भारतीय पासपोर्ट नहीं बनवाया है।",
        },
        {
          id: "reissue",
          labelEn: "Re-issue / Renewal of Expired Passport",
          labelHi: "पासपोर्ट नवीनीकरण (Re-issue)",
          descriptionEn: "Passport expired, validity exhaustion, or pages full.",
          descriptionHi: "पासपोर्ट की वैधता समाप्त हो गई है या पन्ने भर गए हैं।",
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
          labelEn: "Normal Scheme (Standard timeline)",
          labelHi: "सामान्य योजना (Normal Scheme)",
          descriptionEn: "15–30 days post police verification. Fee: ₹1,500.",
          descriptionHi: "पुलिस सत्यापन के बाद 15–30 दिन। शुल्क: ₹1,500।",
        },
        {
          id: "tatkaal",
          labelEn: "Tatkaal Scheme (Urgent / Express)",
          labelHi: "तत्काल योजना (Tatkaal Scheme - आपातकालीन)",
          descriptionEn: "Dispatched within 1–3 days. Fee: ₹3,500 (₹1,500 online + ₹2,000 at PSK).",
          descriptionHi: "1–3 दिनों में भेजा जाता है। शुल्क: ₹3,500।",
        },
      ],
    },
  ],

  "aadhaar-update": [
    {
      id: "update_field",
      serviceId: "aadhaar-update",
      titleEn: "What details do you want to update in your Aadhaar?",
      titleHi: "आप अपने आधार में कौन सा विवरण अपडेट करना चाहते हैं?",
      options: [
        {
          id: "address_only",
          labelEn: "Address / Residence only",
          labelHi: "केवल पता (Address)",
          descriptionEn: "Can be done 100% online from home via myAadhaar portal. Fee: ₹50.",
          descriptionHi: "myAadhaar पोर्टल से घर बैठे 100% ऑनलाइन किया जा सकता है। शुल्क: ₹50।",
        },
        {
          id: "mobile_number",
          labelEn: "Mobile Number or Email",
          labelHi: "मोबाइल नंबर या ईमेल",
          descriptionEn: "Requires biometric fingerprint scan at Aadhaar Seva Kendra. Fee: ₹50.",
          descriptionHi: "आधार सेवा केंद्र पर फिंगरप्रिंट स्कैन आवश्यक है। शुल्क: ₹50।",
        },
        {
          id: "name_dob_gender",
          labelEn: "Name / Date of Birth / Gender",
          labelHi: "नाम / जन्म तिथि / लिंग",
          descriptionEn: "Requires certified supporting government proof and in-person visit. Fee: ₹50.",
          descriptionHi: "प्रमाणित सरकारी दस्तावेज़ और केंद्र पर जाना आवश्यक है। शुल्क: ₹50।",
        },
        {
          id: "biometrics_child",
          labelEn: "Mandatory Child Biometric Update (Age 5 or 15)",
          labelHi: "बच्चों का अनिवार्य बायोमेट्रिक अपडेट (उम्र 5 या 15 वर्ष)",
          descriptionEn: "Mandatory update under UIDAI guidelines. Fee: ₹0 (FREE).",
          descriptionHi: "UIDAI नियमों के तहत अनिवार्य अपडेट। शुल्क: ₹0 (निःशुल्क)।",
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
          labelEn: "Learner's Licence (Stage 1 - LLR)",
          labelHi: "लर्नर लाइसेंस (चरण 1 - LLR)",
          descriptionEn: "Valid for 6 months. Online traffic sign test. Fee: ₹150–200.",
          descriptionHi: "6 महीने के लिए मान्य। ऑनलाइन ट्रैफिक संकेत परीक्षा। शुल्क: ₹150–200।",
        },
        {
          id: "permanent_dl",
          labelEn: "Permanent Driving Licence (Stage 2 - DL)",
          labelHi: "स्थायी ड्राइविंग लाइसेंस (चरण 2 - Permanent DL)",
          descriptionEn: "Requires active LLR held for min 30 days and RTO driving test.",
          descriptionHi: "कम से कम 30 दिन पुराना वैध LLR और आरटीओ ड्राइविंग टेस्ट अनिवार्य।",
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
          labelEn: "New Voter Registration (Form 6)",
          labelHi: "नया मतदाता पंजीकरण (फॉर्म 6)",
          descriptionEn: "For citizens who have turned 18 or never registered. Cost: ₹0 (Free).",
          descriptionHi: "18 वर्ष की आयु पूरी करने वाले या नए नागरिकों के लिए। शुल्क: ₹0 (निःशुल्क)।",
        },
        {
          id: "form8_shifting",
          labelEn: "Shifting Residence or Correction (Form 8)",
          labelHi: "पता बदलना या सुधार (फॉर्म 8)",
          descriptionEn: "Transfer voter card to a new constituency or correct name. Cost: ₹0.",
          descriptionHi: "नए विधानसभा क्षेत्र में स्थानांतरण या नाम सुधार। शुल्क: ₹0।",
        },
      ],
    },
  ],

  "birth-certificate": [
    {
      id: "birth_delay",
      serviceId: "birth-certificate",
      titleEn: "When did the birth occur?",
      titleHi: "जन्म कब हुआ था?",
      options: [
        {
          id: "within_21_days",
          labelEn: "Within 21 days of birth",
          labelHi: "जन्म के 21 दिनों के भीतर",
          descriptionEn: "Standard municipal registration. Cost: Free / ₹20.",
          descriptionHi: "मानक नगरपालिका पंजीकरण। शुल्क: निःशुल्क / ₹20।",
        },
        {
          id: "delayed_after_year",
          labelEn: "Delayed registration (More than 1 year ago)",
          labelHi: "विलंबित पंजीकरण (1 वर्ष से अधिक पुराना)",
          descriptionEn: "Requires Sub-Divisional Magistrate (SDM) delayed order and affidavit.",
          descriptionHi: "उप-विभागीय मजिस्ट्रेट (SDM) का आदेश और हलफनामा अनिवार्य।",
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
          descriptionEn: "Form 16 or latest 3 months salary slips required.",
          descriptionHi: "फॉर्म 16 या पिछले 3 महीनों की वेतन पर्ची आवश्यक।",
        },
        {
          id: "business_agriculture",
          labelEn: "Agriculture / Self-employed / Daily Wage",
          labelHi: "कृषि / स्वरोज़गार / दैनिक वेतनभोगी",
          descriptionEn: "Requires Patwari report and notarized self-declaration affidavit.",
          descriptionHi: "पटवारी रिपोर्ट और नोटरीकृत स्व-घोषणा हलफनामा आवश्यक।",
        },
      ],
    },
  ],

  "domicile-certificate": [
    {
      id: "domicile_duration",
      serviceId: "domicile-certificate",
      titleEn: "How long have you continuously resided in the state?",
      titleHi: "आप राज्य में लगातार कितने समय से रह रहे हैं?",
      options: [
        {
          id: "more_than_threshold",
          labelEn: "More than prescribed years (e.g., 3 to 15 years as per state rule)",
          labelHi: "निर्धारित वर्षों से अधिक (राज्य नियम अनुसार 3 से 15 वर्ष)",
          descriptionEn: "Requires continuous residence proof (utility bills/land record).",
          descriptionHi: "लगातार निवास का प्रमाण (बिजली बिल / भूमि रिकॉर्ड) आवश्यक।",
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
          descriptionEn: "Requires paternal blood relative caste certificate prior to 1950 cutoff.",
          descriptionHi: "पिता या पैतृक रक्त संबंधी का जाति प्रमाण पत्र आवश्यक।",
        },
        {
          id: "obc_ncl",
          labelEn: "Other Backward Class (OBC) - Non-Creamy Layer",
          labelHi: "अन्य पिछड़ा वर्ग (OBC) - नॉन-क्रीमी लेयर",
          descriptionEn: "Requires caste proof + latest 3-year family income proof for reservation.",
          descriptionHi: "जाति प्रमाण + आरक्षण लाभ हेतु परिवार की 3 वर्षों की आय का प्रमाण।",
        },
      ],
    },
  ],

  "character-certificate": [
    {
      id: "pcc_purpose",
      serviceId: "character-certificate",
      titleEn: "What is the purpose of police verification?",
      titleHi: "पुलिस सत्यापन का उद्देश्य क्या है?",
      options: [
        {
          id: "employment",
          labelEn: "Government or Corporate Employment",
          labelHi: "सरकारी या कॉर्पोरेट नौकरी हेतु",
          descriptionEn: "Police inquiry with beat officer visit to registered home address.",
          descriptionHi: "पंजीकृत घर के पते पर बीट अधिकारी द्वारा पुलिस जांच।",
        },
        {
          id: "visa_emigration",
          labelEn: "Passport / Foreign Visa / Immigration",
          labelHi: "पासपोर्ट / विदेशी वीज़ा / उत्प्रवास हेतु",
          descriptionEn: "Issued through Police Commissionerate / Regional Passport Office.",
          descriptionHi: "पुलिस कमिश्नरेट या क्षेत्रीय पासपोर्ट कार्यालय के माध्यम से जारी।",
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
    const isInstant = answers["pan_type"] === "instant_epan";
    const isReprint = answers["pan_type"] === "reprint_correction";

    if (isInstant) {
      return {
        serviceId,
        serviceNameEn: "PAN Card",
        serviceNameHi: "पैन कार्ड",
        scenarioTitleEn: "Instant e-PAN via Aadhaar e-KYC",
        scenarioTitleHi: "आधार ई-केवाईसी के माध्यम से तत्काल ई-पैन",
        governmentFee: 0,
        expectedTimelineEn: "10 minutes (Digital PDF download)",
        expectedTimelineHi: "10 मिनट (डिजिटल पीडीएफ डाउनलोड)",
        officialPortalUrl: "https://www.incometax.gov.in",
        items: [
          {
            id: "pan-doc-1",
            nameEn: "Aadhaar Card",
            nameHi: "आधार कार्ड",
            type: "MANDATORY",
            originalRequired: false,
            photocopyRequired: false,
            selfAttestationRequired: false,
            descriptionEn: "Must have your complete date of birth (DD/MM/YYYY) and correct name spelling.",
            descriptionHi: "इसमें आपकी पूर्ण जन्म तिथि (DD/MM/YYYY) और सही नाम होना चाहिए।",
            alternativesEn: ["None for Instant e-PAN mode. Aadhaar is strictly mandatory."],
            alternativesHi: ["तत्काल ई-पैन के लिए आधार अनिवार्य है। कोई अन्य विकल्प नहीं।"],
            howToObtainEn: "Download digital e-Aadhaar from myaadhaar.uidai.gov.in if lost.",
            howToObtainHi: "खो जाने पर myaadhaar.uidai.gov.in से डिजिटल ई-आधार डाउनलोड करें।",
          },
          {
            id: "pan-doc-2",
            nameEn: "Active Mobile Phone linked with Aadhaar",
            nameHi: "आधार से लिंक सक्रिय मोबाइल फोन",
            type: "MANDATORY",
            originalRequired: false,
            photocopyRequired: false,
            selfAttestationRequired: false,
            descriptionEn: "Must be active right now to receive a 6-digit one-time password (OTP).",
            descriptionHi: "6 अंकों का वन-टाइम पासवर्ड (ओटीपी) प्राप्त करने के लिए सक्रिय होना आवश्यक है।",
            alternativesEn: ["Apply via Physical PAN mode if phone is not linked."],
            alternativesHi: ["यदि फोन लिंक नहीं है तो भौतिक पैन कार्ड मोड के माध्यम से आवेदन करें।"],
            howToObtainEn: "Visit any Aadhaar Seva Kendra to link your phone number.",
            howToObtainHi: "अपना फोन नंबर लिंक करने के लिए किसी भी आधार सेवा केंद्र पर जाएं।",
          },
        ],
        tipsEn: [
          "Do NOT upload any physical scanned document in this mode.",
          "Check that your name on Aadhaar matches your official school certificates.",
          "Once generated, e-PAN is 100% legally equivalent to a plastic card under Section 139A of IT Act.",
        ],
        tipsHi: [
          "इस मोड में कोई भी भौतिक स्कैन किया हुआ दस्तावेज़ अपलोड न करें।",
          "जांच लें कि आधार पर आपका नाम स्कूल प्रमाणपत्रों से मेल खाता है।",
          "आयकर अधिनियम की धारा 139A के तहत ई-पैन प्लास्टिक कार्ड के समान कानूनी रूप से 100% मान्य है।",
        ],
      };
    }

    if (isReprint) {
      return {
        serviceId,
        serviceNameEn: "PAN Card",
        serviceNameHi: "पैन कार्ड",
        scenarioTitleEn: "Reprint of Lost PAN Card / Minor Correction",
        scenarioTitleHi: "खोए हुए पैन कार्ड का पुनर्मुद्रण / मामूली सुधार",
        governmentFee: 50,
        expectedTimelineEn: "7–12 working days by Speed Post",
        expectedTimelineHi: "स्पीड पोस्ट द्वारा 7–12 कार्य दिवस",
        officialPortalUrl: "https://www.tin-nsdl.com",
        items: [
          {
            id: "pan-rep-1",
            nameEn: "Existing 10-Character PAN Number",
            nameHi: "मौजूदा 10 अंकों का पैन नंबर",
            type: "MANDATORY",
            originalRequired: false,
            photocopyRequired: false,
            selfAttestationRequired: false,
            descriptionEn: "Your permanent 10-character alphanumeric PAN number (e.g. ABCDE1234F).",
            descriptionHi: "आपका स्थायी 10-अंकीय अक्षरांकीय पैन नंबर।",
            alternativesEn: ["Previous ITR acknowledgment or bank statement showing PAN."],
            alternativesHi: ["पिछला आईटीआर पावती या बैंक स्टेटमेंट जिसमें पैन दर्ज हो।"],
            howToObtainEn: "Check your salary slip, Form 16, or bank passbook for your PAN.",
            howToObtainHi: "अपनी वेतन पर्ची, फॉर्म 16 या बैंक पासबुक में अपना पैन नंबर देखें।",
          },
          {
            id: "pan-rep-2",
            nameEn: "Aadhaar Card for e-KYC Verification",
            nameHi: "ई-केवाईसी सत्यापन के लिए आधार कार्ड",
            type: "MANDATORY",
            originalRequired: false,
            photocopyRequired: false,
            selfAttestationRequired: false,
            descriptionEn: "Used to authenticate dispatch address.",
            descriptionHi: "डिलीवरी पते के सत्यापन हेतु उपयोग किया जाता है।",
            alternativesEn: ["Voter ID, Passport, or Driving Licence"],
            alternativesHi: ["मतदाता पहचान पत्र, पासपोर्ट, या ड्राइविंग लाइसेंस"],
            howToObtainEn: "Download digital copy from UIDAI.",
            howToObtainHi: "UIDAI से डिजिटल प्रति डाउनलोड करें।",
          },
        ],
        tipsEn: [
          "Reprint request on NSDL portal costs exactly ₹50 for delivery within India.",
          "Ensure your postal address on Aadhaar is current, as the card will be delivered there.",
        ],
        tipsHi: [
          "भारत में डिलीवरी के लिए NSDL पोर्टल पर पुनर्मुद्रण शुल्क ठीक ₹50 है।",
          "सुनिश्चित करें कि आधार पर आपका डाक पता सही है, क्योंकि कार्ड वहीं भेजा जाएगा।",
        ],
      };
    }

    // Default: New Physical PAN Card
    return {
      serviceId,
      serviceNameEn: "PAN Card",
      serviceNameHi: "पैन कार्ड",
      scenarioTitleEn: "New Physical PAN Card (Plastic PVC Card)",
      scenarioTitleHi: "नया भौतिक पैन कार्ड (प्लास्टिक पीवीसी कार्ड)",
      governmentFee: 107,
      expectedTimelineEn: "15–20 working days by Speed Post",
      expectedTimelineHi: "स्पीड पोस्ट द्वारा 15–20 कार्य दिवस",
      officialPortalUrl: "https://www.tin-nsdl.com",
      items: [
        {
          id: "pan-phys-1",
          nameEn: "Proof of Identity (POI)",
          nameHi: "पहचान का प्रमाण (POI)",
          type: "MANDATORY",
          originalRequired: false,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn: "Government-issued identity document showing clear name and photo.",
          descriptionHi: "स्पष्ट नाम और फोटो दर्शाने वाला सरकार द्वारा जारी पहचान दस्तावेज़।",
          alternativesEn: ["Aadhaar Card", "Voter ID Card", "Passport", "Driving Licence", "Arm's Licence"],
          alternativesHi: ["आधार कार्ड", "मतदाता पहचान पत्र", "पासपोर्ट", "ड्राइविंग लाइसेंस"],
          howToObtainEn: "Use your Aadhaar Card as the simplest POI.",
          howToObtainHi: "सबसे सरल पहचान प्रमाण के रूप में अपने आधार कार्ड का उपयोग करें।",
        },
        {
          id: "pan-phys-2",
          nameEn: "Proof of Address (POA)",
          nameHi: "पते का प्रमाण (POA)",
          type: "MANDATORY",
          originalRequired: false,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn: "Proof of your current residence where the card will be couriered.",
          descriptionHi: "आपके वर्तमान निवास का प्रमाण जहाँ कार्ड कूरियर किया जाएगा।",
          alternativesEn: ["Aadhaar Card", "Electricity Bill (< 3 months old)", "Bank Passbook with photo", "Rent Agreement"],
          alternativesHi: ["आधार कार्ड", "बिजली बिल (< 3 महीने पुराना)", "फोटोयुक्त बैंक पासबुक"],
          howToObtainEn: "Aadhaar Card or recent electricity/water bill in your name.",
          howToObtainHi: "आधार कार्ड या आपके नाम पर हालिया बिजली/पानी का बिल।",
        },
        {
          id: "pan-phys-3",
          nameEn: "Proof of Date of Birth (DOB)",
          nameHi: "जन्म तिथि का प्रमाण (DOB)",
          type: "MANDATORY",
          originalRequired: false,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn: "Document showing exact Day, Month, and Year of birth.",
          descriptionHi: "जन्म का सटीक दिन, महीना और वर्ष दर्शाने वाला दस्तावेज़।",
          alternativesEn: ["Birth Certificate", "10th Standard School Marksheet", "Passport", "Aadhaar with full DOB"],
          alternativesHi: ["जन्म प्रमाण पत्र", "10वीं कक्षा की मार्कशीट", "पासपोर्ट", "पूर्ण जन्मतिथि वाला आधार"],
          howToObtainEn: "10th Marksheet or official Birth Certificate.",
          howToObtainHi: "10वीं की मार्कशीट या आधिकारिक जन्म प्रमाण पत्र।",
        },
        {
          id: "pan-phys-4",
          nameEn: "Two Recent Passport-Size Photographs",
          nameHi: "दो हालिया पासपोर्ट आकार की तस्वीरें",
          type: "BEFORE_APPLYING",
          originalRequired: true,
          photocopyRequired: false,
          selfAttestationRequired: false,
          descriptionEn: "White background, 3.5cm x 2.5cm, color, front facing.",
          descriptionHi: "सफेद पृष्ठभूमि, 3.5 सेमी x 2.5 सेमी, रंगीन, सामने का चेहरा।",
          alternativesEn: ["None"],
          alternativesHi: ["कोई अन्य विकल्प नहीं"],
          howToObtainEn: "Any photo studio or digital printing shop.",
          howToObtainHi: "किसी भी फोटो स्टूडियो या डिजिटल प्रिंटिंग शॉप से लें।",
        },
      ],
      tipsEn: [
        "Government Fee is ₹107 (₹93 + 18% GST) on official NSDL or UTIITSL portal.",
        "Sign across one photograph on the left box, and sign neatly inside the right box without touching the outer lines.",
      ],
      tipsHi: [
        "आधिकारिक NSDL या UTIITSL पोर्टल पर सरकारी शुल्क ₹107 (₹93 + 18% GST) है।",
        "बाएं बॉक्स में फोटो पर तिरछा हस्ताक्षर करें, और दाएं बॉक्स के अंदर बिना बाहरी रेखाओं को छुए हस्ताक्षर करें।",
      ],
    };
  }

  if (serviceId === "passport") {
    const isTatkaal = answers["scheme_type"] === "tatkaal";
    return {
      serviceId,
      serviceNameEn: "Indian Passport",
      serviceNameHi: "भारतीय पासपोर्ट",
      scenarioTitleEn: isTatkaal ? "Tatkaal Express Passport Application" : "Standard Normal Passport Application",
      scenarioTitleHi: isTatkaal ? "तत्काल एक्सप्रेस पासपोर्ट आवेदन" : "मानक सामान्य पासपोर्ट आवेदन",
      governmentFee: isTatkaal ? 3500 : 1500,
      expectedTimelineEn: isTatkaal ? "1–3 working days post-verification" : "15–30 working days",
      expectedTimelineHi: isTatkaal ? "सत्यापन के बाद 1–3 कार्य दिवस" : "15–30 कार्य दिवस",
      officialPortalUrl: "https://www.passportindia.gov.in",
      items: [
        {
          id: "pass-doc-1",
          nameEn: "Proof of Present Address (Past 1 Year)",
          nameHi: "वर्तमान पते का प्रमाण (विगत 1 वर्ष)",
          type: "MANDATORY",
          originalRequired: true,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn: "Must clearly show your name and the address where you currently reside.",
          descriptionHi: "इसमें आपका नाम और वह पता स्पष्ट होना चाहिए जहाँ आप वर्तमान में रह रहे हैं।",
          alternativesEn: ["Aadhaar Card", "Active Bank Passbook with photo & bank seal", "Electricity Bill in your name", "Registered Rent Agreement", "Spouse's Passport with matching address"],
          alternativesHi: ["आधार कार्ड", "बैंक पासबुक (फोटो व मुहर सहित)", "बिजली का बिल", "पंजीकृत किराया समझौता"],
          howToObtainEn: "Aadhaar Card or nationalized bank passbook.",
          howToObtainHi: "आधार कार्ड या राष्ट्रीयकृत बैंक की पासबुक।",
        },
        {
          id: "pass-doc-2",
          nameEn: "Proof of Date of Birth (DOB)",
          nameHi: "जन्म तिथि का प्रमाण (DOB)",
          type: "MANDATORY",
          originalRequired: true,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn: "Birth certificate issued by Municipal Corporation or Matriculation pass certificate.",
          descriptionHi: "नगर निगम द्वारा जारी जन्म प्रमाण पत्र या 10वीं कक्षा का उत्तीर्ण प्रमाण पत्र।",
          alternativesEn: ["Birth Certificate (CRS/Registrar)", "10th Marksheet / School Leaving Certificate", "PAN Card", "Aadhaar Card"],
          alternativesHi: ["जन्म प्रमाण पत्र", "10वीं की मार्कशीट", "पैन कार्ड", "आधार कार्ड"],
          howToObtainEn: "School Board Certificate or Civil Registration System portal.",
          howToObtainHi: "स्कूल बोर्ड प्रमाण पत्र या नागरिक पंजीकरण प्रणाली पोर्टल।",
        },
        {
          id: "pass-doc-3",
          nameEn: "Non-ECR Proof (Higher Education / 10th Pass)",
          nameHi: "नॉन-ईसीआर प्रमाण (10वीं पास या उच्च शिक्षा)",
          type: "CONDITIONAL",
          originalRequired: true,
          photocopyRequired: true,
          selfAttestationRequired: true,
          descriptionEn: "Exempts you from Emigration Check at airports. 10th standard or higher degree certificate.",
          descriptionHi: "हवाई अड्डों पर इमिग्रेशन चेक से छूट देता है। 10वीं पास या उच्च डिग्री प्रमाण पत्र।",
          alternativesEn: ["10th Standard Pass Certificate", "Graduation Degree", "Income Tax assessment proof of past year"],
          alternativesHi: ["10वीं का पास प्रमाणपत्र", "स्नातक डिग्री", "पिछले वर्ष का आयकर रिटर्न"],
          howToObtainEn: "School or University passing certificate.",
          howToObtainHi: "स्कूल या विश्वविद्यालय का उत्तीर्ण प्रमाणपत्र।",
        },
        {
          id: "pass-doc-4",
          nameEn: "Online Appointment Receipt (Printout)",
          nameHi: "ऑनलाइन अपॉइंटमेंट रसीद (प्रिंटआउट)",
          type: "BEFORE_APPLYING",
          originalRequired: true,
          photocopyRequired: false,
          selfAttestationRequired: false,
          descriptionEn: "Confirmation of appointment date and time at Passport Seva Kendra (PSK).",
          descriptionHi: "पासपोर्ट सेवा केंद्र (PSK) पर अपॉइंटमेंट तिथि और समय की पुष्टि रसीद।",
          alternativesEn: ["SMS on mobile is also accepted at the entry gate"],
          alternativesHi: ["प्रवेश द्वार पर मोबाइल पर आया एसएमएस भी स्वीकार किया जाता है"],
          howToObtainEn: "Book slot on passportindia.gov.in after paying official fee.",
          howToObtainHi: "सरकारी शुल्क जमा करने के बाद passportindia.gov.in पर स्लॉट बुक करें।",
        },
      ],
      tipsEn: [
        "Carry all ORIGINAL documents along with 2 self-attested photocopies of each to the PSK.",
        "You do NOT need to bring loose passport photos; photograph and biometrics are taken digitally at Counter A inside the PSK.",
        "Police verification will be initiated automatically following your PSK visit.",
      ],
      tipsHi: [
        "पीएसके में सभी मूल दस्तावेज़ों के साथ प्रत्येक की 2 स्व-हस्ताक्षरित फोटोकॉपी ले जाएं।",
        "आपको अलग से पासपोर्ट फोटो ले जाने की आवश्यकता नहीं है; पीएसके के अंदर काउंटर A पर डिजिटल फोटो ली जाती है।",
        "आपके पीएसके जाने के बाद पुलिस सत्यापन स्वतः शुरू हो जाएगा।",
      ],
    };
  }

  if (serviceId === "aadhaar-update") {
    const isAddress = answers["update_field"] === "address_only";
    const isChild = answers["update_field"] === "biometrics_child";
    const isMobile = answers["update_field"] === "mobile_number";

    return {
      serviceId,
      serviceNameEn: "Aadhaar Details & Biometrics Update",
      serviceNameHi: "आधार विवरण और बायोमेट्रिक्स अपडेट",
      scenarioTitleEn: isAddress
        ? "Online Address Update (Paperless)"
        : isChild
        ? "Child Mandatory Biometric Update (Age 5 or 15)"
        : "In-Person Demographic & Mobile Update",
      scenarioTitleHi: isAddress
        ? "ऑनलाइन पता अपडेट (पेपरलेस)"
        : isChild
        ? "बच्चों का अनिवार्य बायोमेट्रिक अपडेट (आयु 5 या 15 वर्ष)"
        : "व्यक्तिगत बायोमेट्रिक व मोबाइल अपडेट",
      governmentFee: isChild ? 0 : 50,
      expectedTimelineEn: "5–15 working days",
      expectedTimelineHi: "5–15 कार्य दिवस",
      officialPortalUrl: isAddress ? "https://myaadhaar.uidai.gov.in" : "https://appointments.uidai.gov.in",
      items: [
        {
          id: "aadh-doc-1",
          nameEn: "Existing 12-Digit Aadhaar Number",
          nameHi: "मौजूदा 12 अंकों का आधार नंबर",
          type: "MANDATORY",
          originalRequired: false,
          photocopyRequired: false,
          selfAttestationRequired: false,
          descriptionEn: "Your registered 12-digit UIDAI number.",
          descriptionHi: "आपका पंजीकृत 12 अंकों का UIDAI नंबर।",
          alternativesEn: ["Aadhaar Enrollment Slip (EID)"],
          alternativesHi: ["आधार नामांकन पर्ची (EID)"],
          howToObtainEn: "Retrieve online via UIDAI portal if card is misplaced.",
          howToObtainHi: "कार्ड खो जाने पर UIDAI पोर्टल से ऑनलाइन प्राप्त करें।",
        },
        ...(isAddress
          ? [
              {
                id: "aadh-doc-2",
                nameEn: "Valid Proof of Address (POA)",
                nameHi: "मान्य पते का प्रमाण (POA)",
                type: "MANDATORY" as const,
                originalRequired: false,
                photocopyRequired: false,
                selfAttestationRequired: false,
                descriptionEn: "Must be in the applicant's name and less than 3 months old for utility bills.",
                descriptionHi: "आवेदक के नाम पर होना चाहिए और उपयोगिता बिलों के लिए 3 महीने से कम पुराना होना चाहिए।",
                alternativesEn: ["Electricity/Water Bill (< 3 months)", "Bank Passbook with photo & seal", "Rent Agreement", "Voter ID", "Passport", "Head of Family (HoF) consent"],
                alternativesHi: ["बिजली/पानी का बिल (< 3 महीने)", "बैंक पासबुक", "किराया समझौता", "मतदाता पहचान पत्र", "परिवार के मुखिया (HoF) की सहमति"],
                howToObtainEn: "Recent utility bill or bank statement.",
                howToObtainHi: "हालिया उपयोगिता बिल या बैंक विवरण।",
              },
            ]
          : []),
        ...(isMobile
          ? [
              {
                id: "aadh-doc-3",
                nameEn: "Physical Visit to Aadhaar Seva Kendra",
                nameHi: "आधार सेवा केंद्र पर व्यक्तिगत उपस्थिति",
                type: "MANDATORY" as const,
                originalRequired: true,
                photocopyRequired: false,
                selfAttestationRequired: false,
                descriptionEn: "Fingerprint/Iris authentication is mandatory by law to link a new mobile number.",
                descriptionHi: "नया मोबाइल नंबर जोड़ने के लिए कानूनन फिंगरप्रिंट/आइरिस प्रमाणीकरण अनिवार्य है।",
                alternativesEn: ["No document required for mobile update, only biometrics"],
                alternativesHi: ["मोबाइल अपडेट के लिए किसी दस्तावेज़ की आवश्यकता नहीं, केवल बायोमेट्रिक्स"],
                howToObtainEn: "Walk in to any bank branch, post office, or ASK.",
                howToObtainHi: "किसी भी बैंक शाखा, डाकघर या आधार सेवा केंद्र पर जाएं।",
              },
            ]
          : []),
      ],
      tipsEn: [
        "Government fee for demographic update is strictly ₹50. Do not pay extra to unauthorized agents.",
        "Address can be updated completely online from home at myaadhaar.uidai.gov.in.",
        "Mandatory biometric update for children aged 5-7 and 15-17 is 100% FREE by government order.",
      ],
      tipsHi: [
        "डेमोग्राफिक अपडेट के लिए सरकारी शुल्क केवल ₹50 है। किसी भी अनधिकृत एजेंट को अतिरिक्त भुगतान न करें।",
        "myaadhaar.uidai.gov.in पर घर बैठे पूरी तरह ऑनलाइन पता अपडेट किया जा सकता है।",
        "5-7 और 15-17 वर्ष के बच्चों के लिए अनिवार्य बायोमेट्रिक अपडेट सरकारी आदेश के अनुसार 100% निःशुल्क है।",
      ],
    };
  }

  // Default fallback for other MVP services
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
