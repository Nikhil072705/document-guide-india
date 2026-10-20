export type Language = "en" | "hi";

export interface TranslationDictionary {
  brand: {
    name: string;
    tagline: string;
    india: string;
    verifiedGuidance: string;
  };
  disclaimerBanner: {
    noticeLabel: string;
    text: string;
    notAffiliated: string;
    verifyText: string;
    readPolicy: string;
  };
  nav: {
    home: string;
    services: string;
    howItWorks: string;
    about: string;
    searchServices: string;
    findMyDocuments: string;
    adminPortal: string;
  };
  hero: {
    badge: string;
    headlinePart1: string;
    headlineHighlight: string;
    subtitle: string;
    searchPlaceholder: string;
    searchButton: string;
    popularLabel: string;
  };
  servicesPage: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    clear: string;
    allServices: string;
    allScopes: string;
    central: string;
    state: string;
    concurrent: string;
    allStates: string;
    showing: string;
    verifiedRecently: string;
    reviewDue: string;
    govtFee: string;
    free: string;
    expectedTimeline: string;
    officialPortal: string;
    startQuestionnaire: string;
    keyRequirements: string;
    noResults: string;
    resetFilters: string;
  };
  questionnaire: {
    modalTitle: string;
    stepOf: string;
    next: string;
    back: string;
    viewChecklist: string;
    close: string;
    checklistTitle: string;
    checklistSubtitle: string;
    readinessProgress: string;
    readyCount: string;
    requiredDocs: string;
    conditionalDocs: string;
    preparationTips: string;
    haveIt: string;
    needToObtain: string;
    needToUpdate: string;
    dontHaveItBtn: string;
    alternativeTitle: string;
    howToObtain: string;
    closeAlternative: string;
    proceedToOfficialPortal: string;
    printChecklist: string;
    startOver: string;
  };
  footer: {
    desc: string;
    coreServices: string;
    trustStandards: string;
    citizenNoticeTitle: string;
    citizenNoticeBody: string;
    rightsReserved: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    brand: {
      name: "DocumentGuide",
      tagline: "Verified Citizen Service Guidance",
      india: "India",
      verifiedGuidance: "Know what you need before you go.",
    },
    disclaimerBanner: {
      noticeLabel: "Independent Guidance Notice:",
      text: "DocumentGuide India is a citizen assistance platform and is",
      notAffiliated: "not affiliated with any government agency.",
      verifyText: "Always cross-check final requirements on the linked official government portal.",
      readPolicy: "Read Policy →",
    },
    nav: {
      home: "Home",
      services: "Services",
      howItWorks: "How It Works",
      about: "About & Trust",
      searchServices: "Search Services",
      findMyDocuments: "Find My Documents",
      adminPortal: "Admin Portal",
    },
    hero: {
      badge: "Zero-Guesswork Document Readiness for Indian Citizens",
      headlinePart1: "Know what you need",
      headlineHighlight: "before you go.",
      subtitle:
        "Never arrive at a government office or portal missing a photocopy, photo, or eligibility proof. Find verified requirements, real government fees, and official links in seconds.",
      searchPlaceholder: "What do you want to apply for? (e.g. Passport, PAN Card, DL...)",
      searchButton: "Find My Documents",
      popularLabel: "Popular:",
    },
    servicesPage: {
      title: "Government Services & Document Directory",
      subtitle:
        "Browse our curated catalog of verified Indian central and state government services. Select any service to generate your custom conditional document checklist.",
      searchPlaceholder: "Search by service name, abbreviation (PAN, DL, EPIC, PCC) or document name...",
      clear: "Clear",
      allServices: "All Services",
      allScopes: "All Administrative Scopes",
      central: "Central Jurisdiction",
      state: "State / UT Jurisdiction",
      concurrent: "Concurrent",
      allStates: "All States & UTs (All India)",
      showing: "Showing",
      verifiedRecently: "Verified recently",
      reviewDue: "Review due",
      govtFee: "Govt Fee:",
      free: "Free (₹0)",
      expectedTimeline: "Expected Timeline:",
      officialPortal: "Official Portal",
      startQuestionnaire: "Start Checklist Questionnaire",
      keyRequirements: "Key Requirements at a glance:",
      noResults: "No matching services found",
      resetFilters: "Reset Filters",
    },
    questionnaire: {
      modalTitle: "Personalized Document Questionnaire",
      stepOf: "Step",
      next: "Next Step →",
      back: "← Previous",
      viewChecklist: "Generate My Checklist →",
      close: "Close",
      checklistTitle: "Your Verified Document Checklist",
      checklistSubtitle: "Tailored specifically for your application scenario.",
      readinessProgress: "Document Readiness Progress",
      readyCount: "documents ready",
      requiredDocs: "Mandatory Documents",
      conditionalDocs: "Additional Requirements for your case",
      preparationTips: "Before Visiting / Applying Online",
      haveIt: "Have it",
      needToObtain: "Need to obtain",
      needToUpdate: "Need to update",
      dontHaveItBtn: "I don't have this document",
      alternativeTitle: "What if you don't have this document?",
      howToObtain: "How to obtain or acceptable alternatives:",
      closeAlternative: "Got it",
      proceedToOfficialPortal: "Go to Official Government Portal →",
      printChecklist: "Print / Save Checklist",
      startOver: "Start Over",
    },
    footer: {
      desc: "Empowering Indian citizens with clear, pre-verified document checklists, step-by-step processes, official fee schedules, and direct links to official government portals.",
      coreServices: "Core Services",
      trustStandards: "Trust & Transparency",
      citizenNoticeTitle: "Notice to Citizens",
      citizenNoticeBody:
        "DocumentGuide India is an independent educational guidance platform. It is NOT a government entity, nor does it represent or partner with any government department.",
      rightsReserved: "Independent civic utility platform.",
    },
  },
  hi: {
    brand: {
      name: "दस्तावेज़ गाइड",
      tagline: "सत्यापित नागरिक सेवा मार्गदर्शन",
      india: "भारत",
      verifiedGuidance: "जाने से पहले जानें कि आपको किन दस्तावेज़ों की ज़रूरत है।",
    },
    disclaimerBanner: {
      noticeLabel: "स्वतंत्र मार्गदर्शन सूचना:",
      text: "दस्तावेज़ गाइड भारत एक नागरिक सहायता मंच है और यह",
      notAffiliated: "किसी भी सरकारी एजेंसी से संबद्ध नहीं है।",
      verifyText: "हमेशा संबंधित आधिकारिक सरकारी पोर्टल पर अंतिम नियमों की पुष्टि करें।",
      readPolicy: "नीति पढ़ें →",
    },
    nav: {
      home: "मुख्य पृष्ठ",
      services: "सरकारी सेवाएं",
      howItWorks: "यह कैसे काम करता है",
      about: "हमारे बारे में व विश्वसनीयता",
      searchServices: "सेवाएं खोजें",
      findMyDocuments: "दस्तावेज़ खोजें",
      adminPortal: "व्यवस्थापक पोर्टल",
    },
    hero: {
      badge: "भारतीय नागरिकों के लिए बिना किसी उलझन के दस्तावेज़ तैयारी",
      headlinePart1: "जाने से पहले जानें",
      headlineHighlight: "कि आपको क्या चाहिए।",
      subtitle:
        "किसी सरकारी कार्यालय या पोर्टल पर पहुँचकर फोटोकॉपी, फोटो या पात्रता प्रमाण की कमी से वापस न लौटें। सत्यापित आवश्यकताएं, असली सरकारी शुल्क और आधिकारिक लिंक कुछ ही सेकंड में पाएं।",
      searchPlaceholder: "आप किस सेवा के लिए आवेदन करना चाहते हैं? (उदा. पासपोर्ट, पैन कार्ड, डीएल...)",
      searchButton: "दस्तावेज़ खोजें",
      popularLabel: "लोकप्रिय सेवाएं:",
    },
    servicesPage: {
      title: "सरकारी सेवाएं और दस्तावेज़ निर्देशिका",
      subtitle:
        "सत्यापित भारतीय केंद्रीय और राज्य सरकारी सेवाओं की सूची देखें। अपनी स्थिति के अनुसार व्यक्तिगत दस्तावेज़ चेकलिस्ट प्राप्त करने के लिए सेवा चुनें।",
      searchPlaceholder: "सेवा के नाम, संक्षिप्त नाम (PAN, DL, EPIC, PCC) या दस्तावेज़ से खोजें...",
      clear: "साफ़ करें",
      allServices: "सभी सेवाएं",
      allScopes: "सभी प्रशासनिक क्षेत्र",
      central: "केंद्रीय अधिकार क्षेत्र",
      state: "राज्य / केंद्र शासित प्रदेश",
      concurrent: "समवर्ती",
      allStates: "सभी राज्य व केंद्र शासित प्रदेश (अखिल भारतीय)",
      showing: "प्रदर्शित सेवाएं:",
      verifiedRecently: "हाल ही में सत्यापित",
      reviewDue: "समीक्षा नियत",
      govtFee: "सरकारी शुल्क:",
      free: "निःशुल्क (₹0)",
      expectedTimeline: "अनुमानित समय:",
      officialPortal: "आधिकारिक पोर्टल",
      startQuestionnaire: "चेकलिस्ट प्रश्नावली शुरू करें",
      keyRequirements: "मुख्य आवश्यकताएं एक नज़र में:",
      noResults: "कोई सेवा नहीं मिली",
      resetFilters: "फ़िल्टर रीसेट करें",
    },
    questionnaire: {
      modalTitle: "व्यक्तिगत दस्तावेज़ प्रश्नावली",
      stepOf: "चरण",
      next: "अगला चरण →",
      back: "← पिछला",
      viewChecklist: "मेरी चेकलिस्ट तैयार करें →",
      close: "बंद करें",
      checklistTitle: "आपकी सत्यापित दस्तावेज़ चेकलिस्ट",
      checklistSubtitle: "आपके विशिष्ट आवेदन परिदृश्य के अनुसार विशेष रूप से तैयार की गई।",
      readinessProgress: "दस्तावेज़ तैयारी प्रगति",
      readyCount: "दस्तावेज़ तैयार हैं",
      requiredDocs: "अनिवार्य दस्तावेज़",
      conditionalDocs: "आपकी स्थिति के अनुसार अतिरिक्त दस्तावेज़",
      preparationTips: "कार्यालय जाने / ऑनलाइन आवेदन से पूर्व ध्यान देने योग्य बातें",
      haveIt: "मेरे पास है",
      needToObtain: "प्राप्त करना है",
      needToUpdate: "अपडेट कराना है",
      dontHaveItBtn: "मेरे पास यह दस्तावेज़ नहीं है",
      alternativeTitle: "यदि आपके पास यह दस्तावेज़ नहीं है तो क्या करें?",
      howToObtain: "प्राप्त करने का तरीका या मान्य वैकल्पिक दस्तावेज़:",
      closeAlternative: "समझ गया",
      proceedToOfficialPortal: "आधिकारिक सरकारी पोर्टल पर जाएं →",
      printChecklist: "चेकलिस्ट प्रिंट / सेव करें",
      startOver: "पुनः शुरू करें",
    },
    footer: {
      desc: "भारतीय नागरिकों को स्पष्ट, पूर्व-सत्यापित दस्तावेज़ चेकलिस्ट, चरण-दर-चरण प्रक्रिया, आधिकारिक शुल्क और आधिकारिक सरकारी पोर्टलों के सीधे लिंक के साथ सशक्त बनाना।",
      coreServices: "प्रमुख सेवाएं",
      trustStandards: "विश्वसनीयता और पारदर्शिता",
      citizenNoticeTitle: "नागरिकों के लिए आवश्यक सूचना",
      citizenNoticeBody:
        "दस्तावेज़ गाइड भारत एक स्वतंत्र नागरिक मार्गदर्शन मंच है। यह कोई सरकारी संस्था नहीं है, और न ही किसी सरकारी विभाग का प्रतिनिधित्व करता है।",
      rightsReserved: "स्वतंत्र नागरिक जनहित मंच।",
    },
  },
};
