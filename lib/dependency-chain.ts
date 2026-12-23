import { DocumentType } from "@/types";

export type DocumentCategory = DocumentType;

export interface DocumentProviderService {
  serviceSlug: string;
  serviceNameEn: string;
  serviceNameHi: string;
  reasonEn: string;
  reasonHi: string;
  howToApplyEn: string;
  howToApplyHi: string;
  officialPortalUrl: string;
  priority: number;
}

export interface DocumentRegistryItem {
  id: string;
  nameEn: string;
  nameHi: string;
  category: DocumentCategory;
  descriptionEn: string;
  descriptionHi: string;
  issuingAuthorityEn: string;
  issuingAuthorityHi: string;
  officialHowToObtainEn: string;
  officialHowToObtainHi: string;
  acceptableAlternatives: Array<{
    docId?: string;
    nameEn: string;
    nameHi: string;
    conditionsEn?: string;
    conditionsHi?: string;
  }>;
  providedBy: DocumentProviderService[];
  requiredForServices: Array<{
    serviceSlug: string;
    reasonEn: string;
    reasonHi: string;
    mandatory: boolean;
  }>;
}

export interface DependencyChainNode {
  docId: string;
  docNameEn: string;
  docNameHi: string;
  category: DocumentCategory;
  reasonEn: string;
  reasonHi: string;
  depth: number;
  acceptableAlternatives: Array<{
    nameEn: string;
    nameHi: string;
    conditionsEn?: string;
    conditionsHi?: string;
  }>;
  providers: Array<{
    serviceSlug: string;
    serviceNameEn: string;
    serviceNameHi: string;
    reasonEn: string;
    reasonHi: string;
    howToApplyEn: string;
    howToApplyHi: string;
    officialPortalUrl: string;
    priority: number;
    isCircular?: boolean;
    childDependencies: DependencyChainNode[];
  }>;
}

/**
 * 1. STABLE DOCUMENT REGISTRY
 * Verified Central & State Government Document IDs and their legal provider services.
 */
export const DOCUMENT_REGISTRY: Record<string, DocumentRegistryItem> = {
  "doc-aadhaar": {
    id: "doc-aadhaar",
    nameEn: "Aadhaar Card",
    nameHi: "आधार कार्ड",
    category: "IDENTITY_PROOF",
    descriptionEn: "12-digit Unique Identification Number with demographic and biometric data.",
    descriptionHi: "12-अंकीय विशिष्ट पहचान संख्या जिसमें जनसांख्यिकीय और बायोमेट्रिक विवरण शामिल हैं।",
    issuingAuthorityEn: "Unique Identification Authority of India (UIDAI)",
    issuingAuthorityHi: "भारतीय विशिष्ट पहचान प्राधिकरण (UIDAI)",
    officialHowToObtainEn: "Enrol or download password-protected e-Aadhaar PDF from myaadhaar.uidai.gov.in using registered mobile OTP.",
    officialHowToObtainHi: "पंजीकृत मोबाइल नंबर पर प्राप्त ओटीपी के माध्यम से myaadhaar.uidai.gov.in से ई-आधार पीडीएफ डाउनलोड करें।",
    acceptableAlternatives: [
      { nameEn: "Voter ID Card (EPIC)", nameHi: "मतदाता पहचान पत्र (EPIC)", conditionsEn: "Accepted where Aadhaar is optional (not interchangeable for Aadhaar-based e-KYC)", conditionsHi: "जहां आधार वैकल्पिक हो (आधार ई-केवाईसी का स्थान नहीं ले सकता)" },
      { nameEn: "Indian Passport", nameHi: "भारतीय पासपोर्ट", conditionsEn: "Valid unexpired passport accepted for PAN, DL & Voter ID", conditionsHi: "पैन, डीएल और वोटर आईडी के लिए वैध पासपोर्ट मान्य" },
    ],
    providedBy: [
      {
        serviceSlug: "aadhaar-update",
        serviceNameEn: "Aadhaar Details & Biometrics Update",
        serviceNameHi: "आधार विवरण व बायोमेट्रिक्स अपडेट",
        reasonEn: "Enrol for new Aadhaar or download certified digital e-Aadhaar from UIDAI.",
        reasonHi: "नया आधार बनवाएं या UIDAI से प्रमाणित डिजिटल ई-आधार डाउनलोड करें।",
        howToApplyEn: "Visit nearest Aadhaar Seva Kendra or login to myaadhaar.uidai.gov.in.",
        howToApplyHi: "निकटतम आधार सेवा केंद्र पर जाएं या myaadhaar.uidai.gov.in पर लॉगिन करें।",
        officialPortalUrl: "https://myaadhaar.uidai.gov.in",
        priority: 1,
      },
    ],
    requiredForServices: [
      { serviceSlug: "pan-card", reasonEn: "Required only for Instant e-PAN (adults 18+); standard Form 93 also accepts Passport, Voter ID, or Driving Licence.", reasonHi: "केवल तत्काल ई-पैन (18+ वयस्क) के लिए अनिवार्य; सामान्य फॉर्म 93 में पासपोर्ट, वोटर आईडी या ड्राइविंग लाइसेंस भी मान्य हैं।", mandatory: false },
      { serviceSlug: "passport", reasonEn: "Widely accepted for ID/Address under Passport Seva, alongside Voter ID, Driving Licence, or bank/utility proofs.", reasonHi: "पासपोर्ट सेवा में पहचान/पते के प्रमाण के रूप में मान्य, साथ ही वोटर आईडी, डीएल या बैंक/यूटिलिटी प्रमाण भी विकल्प हैं।", mandatory: false },
      { serviceSlug: "voter-id", reasonEn: "Voluntary linkage under Form 6B and optional option among ECI address/age proofs (not compulsory).", reasonHi: "फॉर्म 6B में स्वैच्छिक लिंकिंग तथा ईसीआई आयु/निवास प्रमाण के विकल्पों में शामिल (अनिवार्य नहीं)।", mandatory: false },
      { serviceSlug: "income-certificate", reasonEn: "Commonly requested on State e-District portals; alternate state-approved IDs apply per Revenue Department rules.", reasonHi: "राज्य ई-डिस्ट्रिक्ट पोर्टल पर सामान्यतः मांगा जाता है; राज्य राजस्व विभाग के अनुसार अन्य वैध पहचान पत्र भी मान्य हैं।", mandatory: false },
      { serviceSlug: "birth-certificate", reasonEn: "One of the accepted parental identity proofs at local Registrar / CRS centres (alternative IDs may apply locally).", reasonHi: "स्थानीय रजिस्ट्रार / सीआरएस केंद्र पर माता-पिता की पहचान के लिए मान्य प्रमाणों में से एक।", mandatory: false },
      { serviceSlug: "domicile-certificate", reasonEn: "Accepted applicant/parent identity proof on State e-District portals alongside other state-notified IDs.", reasonHi: "राज्य ई-डिस्ट्रिक्ट पोर्टल पर अन्य राज्य-अधिसूचित पहचान पत्रों के साथ मान्य।", mandatory: false },
    ],
  },

  "doc-aadhaar-mobile": {
    id: "doc-aadhaar-mobile",
    nameEn: "Active Mobile Number Linked to Aadhaar",
    nameHi: "आधार से लिंक सक्रिय मोबाइल नंबर",
    category: "SUPPORTING_DOC",
    descriptionEn: "Working SIM registered in UIDAI records capable of receiving one-time SMS passwords (OTP).",
    descriptionHi: "UIDAI रिकॉर्ड में पंजीकृत सक्रिय सिम कार्ड जिस पर ओटीपी संदेश प्राप्त हो सके।",
    issuingAuthorityEn: "Telecom Service Provider / UIDAI",
    issuingAuthorityHi: "दूरसंचार सेवा प्रदाता / UIDAI",
    officialHowToObtainEn: "Visit any authorized Aadhaar Seva Kendra (ASK) with your Aadhaar number and biometrics to link or update your mobile number. No documentary proof required.",
    officialHowToObtainHi: "मोबाइल नंबर लिंक या अपडेट कराने के लिए बायोमेट्रिक सत्यापन हेतु निकटतम आधार सेवा केंद्र पर जाएं। किसी दस्तावेज़ की आवश्यकता नहीं है।",
    acceptableAlternatives: [
      { nameEn: "Apply via Physical Verification / Counter Mode", nameHi: "भौतिक सत्यापन / काउंटर मोड से आवेदन", conditionsEn: "Requires physical document submission", conditionsHi: "भौतिक दस्तावेज़ जमा करने की आवश्यकता होती है" },
    ],
    providedBy: [
      {
        serviceSlug: "aadhaar-update",
        serviceNameEn: "Aadhaar Details & Biometrics Update",
        serviceNameHi: "आधार विवरण व बायोमेट्रिक्स अपडेट",
        reasonEn: "Linking your phone number enables instant online e-KYC authentication.",
        reasonHi: "मोबाइल नंबर लिंक करने से ऑनलाइन तत्काल ई-केवाईसी सत्यापन संभव होता है।",
        howToApplyEn: "Visit nearest Aadhaar Seva Kendra for in-person biometric authentication (₹75 standalone demographic/mobile update; free if bundled with mandatory/₹125 biometric update).",
        howToApplyHi: "इन-पर्सन बायोमेट्रिक सत्यापन के लिए निकटतम आधार सेवा केंद्र पर जाएं (केवल जनसांख्यिकीय/मोबाइल अपडेट: ₹75; बायोमेट्रिक अपडेट के साथ निःशुल्क)।",
        officialPortalUrl: "https://appointments.uidai.gov.in",
        priority: 1,
      },
    ],
    requiredForServices: [
      { serviceSlug: "pan-card", reasonEn: "Instant e-PAN (adults 18+ only) issues OTP strictly to Aadhaar-registered mobile.", reasonHi: "तत्काल ई-पैन (केवल 18+ वयस्क) केवल आधार पंजीकृत मोबाइल पर ओटीपी भेजता है।", mandatory: false },
      { serviceSlug: "aadhaar-update", reasonEn: "Required only for OTP-based online services on myAadhaar; in-person ASK updates do not require an existing linked mobile.", reasonHi: "केवल myAadhaar पोर्टल पर ओटीपी आधारित ऑनलाइन सेवाओं के लिए आवश्यक; आधार सेवा केंद्र (ASK) पर बायोमेट्रिक अपडेट बिना लिंक्ड मोबाइल के भी संभव है।", mandatory: false },
    ],
  },

  "doc-address-proof": {
    id: "doc-address-proof",
    nameEn: "Proof of Present Address",
    nameHi: "वर्तमान निवास का आधिकारिक प्रमाण",
    category: "ADDRESS_PROOF",
    descriptionEn: "Statutory proof confirming current physical residence in the relevant jurisdiction.",
    descriptionHi: "संबंधित अधिकार क्षेत्र में वर्तमान भौतिक निवास की पुष्टि करने वाला वैधानिक प्रमाण।",
    issuingAuthorityEn: "Central / State Revenue / Municipal / Utility Authority",
    issuingAuthorityHi: "केंद्र / राज्य राजस्व / नगरपालिका / जनोपयोगी प्राधिकरण",
    officialHowToObtainEn: "Obtain an updated Aadhaar card, registered utility bill (under 3 months), Voter ID, or State Domicile Certificate.",
    officialHowToObtainHi: "अद्यतन आधार कार्ड, पंजीकृत बिजली/पानी बिल (3 माह से कम पुराना), वोटर कार्ड या मूल निवास प्रमाण पत्र प्राप्त करें।",
    acceptableAlternatives: [
      { nameEn: "Aadhaar Card with current address", nameHi: "वर्तमान पते वाला आधार कार्ड", conditionsEn: "Accepted by Passport Seva, ECI, Parivahan & most State portals when address is current", conditionsHi: "वर्तमान पता अद्यतन होने पर पासपोर्ट, ईसीआई, परिवहन व राज्य पोर्टलों पर मान्य" },
      { nameEn: "Voter ID Card (EPIC)", nameHi: "मतदाता पहचान पत्र (EPIC)", conditionsEn: "Accepted address proof across Passport, PAN Form 93 & DL", conditionsHi: "पासपोर्ट, पैन फॉर्म 93 व डीएल में पता प्रमाण के रूप में मान्य" },
      { nameEn: "Electricity / Water / Gas / Telephone Bill", nameHi: "बिजली / पानी / गैस / टेलीफोन बिल", conditionsEn: "Check agency age limit (e.g., recent/under 3 months depending on authority)", conditionsHi: "संबंधित प्राधिकरण के अनुसार नवीनतम अवधि (जैसे 3 माह के भीतर) की जांच करें" },
      { nameEn: "Registered Rent Agreement", nameHi: "पंजीकृत किराया अनुबंध", conditionsEn: "Passport Seva generally requires >1 year registered agreement; ECI & State rules may vary", conditionsHi: "पासपोर्ट हेतु 1 वर्ष से अधिक पंजीकृत अनुबंध सामान्यतः आवश्यक; ईसीआई व राज्य नियम भिन्न हो सकते हैं" },
      { nameEn: "Bank Passbook with photo & branch seal", nameHi: "फोटो व बैंक मुहर सहित बैंक पासबुक", conditionsEn: "Scheduled commercial / PSU bank (check specific authority acceptance)", conditionsHi: "अनुसूचित / सार्वजनिक क्षेत्र बैंक (संबंधित पोर्टल पर पात्रता जांचें)" },
    ],
    providedBy: [
      {
        serviceSlug: "aadhaar-update",
        serviceNameEn: "Aadhaar Details & Biometrics Update",
        serviceNameHi: "आधार विवरण व बायोमेट्रिक्स अपडेट",
        reasonEn: "Update your Aadhaar address (online via myAadhaar with valid proof / HoF consent or at ASK) for wide acceptance where permitted.",
        reasonHi: "वैध प्रमाण या परिवार के मुखिया (HoF) की सहमति से आधार में पता अपडेट करें (जहां मान्य हो वहां उपयोग के लिए)।",
        howToApplyEn: "Upload valid UIDAI-listed address proof or HoF request on myaadhaar.uidai.gov.in (Document Update free till 14 June 2027; ₹75 for demographic update).",
        howToApplyHi: "myaadhaar.uidai.gov.in पर UIDAI-सूचीबद्ध पता प्रमाण अपलोड करें (ऑनलाइन डॉक्यूमेंट अपडेट 14 जून 2027 तक निःशुल्क; जनसांख्यिकीय अपडेट ₹75)।",
        officialPortalUrl: "https://myaadhaar.uidai.gov.in",
        priority: 1,
      },
      {
        serviceSlug: "voter-id",
        serviceNameEn: "Voter ID (EPIC Card)",
        serviceNameHi: "मतदाता पहचान पत्र (EPIC)",
        reasonEn: "Registering or shifting voter card to current residence gives statutory address proof for passport and civic services.",
        reasonHi: "वर्तमान पते पर वोटर कार्ड बनवाने से पासपोर्ट और अन्य नागरिक सेवाओं के लिए वैधानिक पता प्रमाण मिलता है।",
        howToApplyEn: "Submit Form 6 or Form 8 online at voters.eci.gov.in with ordinary stay proof (Free of cost).",
        howToApplyHi: "voters.eci.gov.in पर फॉर्म 6 या फॉर्म 8 ऑनलाइन निःशुल्क जमा करें।",
        officialPortalUrl: "https://voters.eci.gov.in",
        priority: 2,
      },
      {
        serviceSlug: "domicile-certificate",
        serviceNameEn: "Domicile / Residence Certificate",
        serviceNameHi: "मूल निवास / अधिवास प्रमाण पत्र",
        reasonEn: "Revenue department issued certificate legally validating long-term continuous stay in the state.",
        reasonHi: "राज्य में दीर्घकालिक निरंतर निवास को कानूनी रूप से प्रमाणित करने वाला राजस्व विभाग का प्रमाण पत्र।",
        howToApplyEn: "Apply through your State e-District portal or local Tehsil / Sub-Divisional Magistrate office.",
        howToApplyHi: "अपने राज्य के ई-डिस्ट्रिक्ट पोर्टल या तहसील कार्यालय के माध्यम से आवेदन करें।",
        officialPortalUrl: "https://serviceonline.gov.in",
        priority: 3,
      },
    ],
    requiredForServices: [
      { serviceSlug: "passport", reasonEn: "Mandatory: Passport dispatch and police verification require current address proof.", reasonHi: "अनिवार्य: पासपोर्ट वितरण और पुलिस सत्यापन के लिए वर्तमान पते का प्रमाण आवश्यक है।", mandatory: true },
      { serviceSlug: "driving-licence", reasonEn: "Determines jurisdictional RTO responsible for driving test.", reasonHi: "ड्राइविंग टेस्ट के लिए अधिकार क्षेत्र वाले आरटीओ का निर्धारण करता है।", mandatory: true },
      { serviceSlug: "character-certificate", reasonEn: "Required for local police beat officer inquiry visit.", reasonHi: "स्थानीय पुलिस बीट अधिकारी के सत्यापन दौरे के लिए आवश्यक।", mandatory: true },
      { serviceSlug: "voter-id", reasonEn: "Required to assign correct polling booth and assembly constituency.", reasonHi: "सही मतदान केंद्र और विधानसभा क्षेत्र आवंटित करने के लिए आवश्यक।", mandatory: true },
      { serviceSlug: "aadhaar-update", reasonEn: "Proof of address required to update residential address in UIDAI records.", reasonHi: "UIDAI रिकॉर्ड में पता बदलने के लिए मान्य पते का प्रमाण आवश्यक।", mandatory: false },
      { serviceSlug: "domicile-certificate", reasonEn: "Continuous residential utility bills/records required to prove long-term stay.", reasonHi: "दीर्घकालिक निवास सिद्ध करने के लिए आवासीय रिकॉर्ड आवश्यक।", mandatory: true },
      { serviceSlug: "income-certificate", reasonEn: "Local residential proof required for Patwari revenue field verification.", reasonHi: "पटवारी द्वारा राजस्व सत्यापन के लिए स्थानीय निवास प्रमाण आवश्यक।", mandatory: true },
    ],
  },

  "doc-dob-proof": {
    id: "doc-dob-proof",
    nameEn: "Proof of Date of Birth / Age",
    nameHi: "जन्म तिथि / आयु का आधिकारिक प्रमाण",
    category: "DATE_OF_BIRTH_PROOF",
    descriptionEn: "Government-recognized document proving legal date of birth.",
    descriptionHi: "कानूनी जन्म तिथि प्रमाणित करने वाला सरकारी मान्यता प्राप्त दस्तावेज़।",
    issuingAuthorityEn: "Registrar of Births & Deaths / Education Board / UIDAI",
    issuingAuthorityHi: "जन्म-मृत्यु रजिस्ट्रार / शिक्षा बोर्ड / UIDAI",
    officialHowToObtainEn: "Obtain official birth certificate from municipal corporation/panchayat or use 10th standard board certificate.",
    officialHowToObtainHi: "नगर निगम या पंचायत से आधिकारिक जन्म प्रमाण पत्र प्राप्त करें या 10वीं बोर्ड प्रमाणपत्र का उपयोग करें।",
    acceptableAlternatives: [
      { nameEn: "Birth Certificate issued by Registrar", nameHi: "रजिस्ट्रार द्वारा जारी जन्म प्रमाण पत्र", conditionsEn: "Primary statutory DOB proof; mandatory sole DOB proof for Passport applicants born on or after 1 Oct 2023", conditionsHi: "प्राथमिक वैधानिक जन्म प्रमाण; 1 अक्टू 2023 या बाद में जन्मे पासपोर्ट आवेदकों के लिए एकमात्र अनिवार्य प्रमाण" },
      { nameEn: "10th Standard / Matriculation Certificate", nameHi: "10वीं कक्षा / मैट्रिकुलेशन प्रमाणपत्र", conditionsEn: "Must state DOB; accepted for Voter ID, DL, PAN & Passport (born before 1 Oct 2023)", conditionsHi: "जन्म तिथि अंकित हो; वोटर आईडी, डीएल, पैन व पासपोर्ट (1 अक्टू 2023 से पूर्व जन्म) में मान्य" },
      { nameEn: "Aadhaar Card with verified DOB", nameHi: "सत्यापित जन्म तिथि वाला आधार कार्ड", conditionsEn: "Accepted for Voter ID, DL & PAN Form 93 (NOT accepted as standalone DOB proof for Passport)", conditionsHi: "वोटर आईडी, डीएल व पैन फॉर्म 93 में मान्य (पासपोर्ट के लिए स्वतंत्र DOB प्रमाण नहीं)" },
      { nameEn: "PAN Card", nameHi: "पैन कार्ड", conditionsEn: "Accepted as age/DOB proof for Driving Licence, Voter ID (Form 6) & Passport (if born before 1 Oct 2023)", conditionsHi: "डीएल, वोटर आईडी (फॉर्म 6) व पासपोर्ट (1 अक्टू 2023 से पूर्व जन्म) में आयु प्रमाण के रूप में मान्य" },
    ],
    providedBy: [
      {
        serviceSlug: "birth-certificate",
        serviceNameEn: "Birth Certificate",
        serviceNameHi: "जन्म प्रमाण पत्र",
        reasonEn: "Statutory birth record under the Registration of Births and Deaths Act, 1969, widely accepted across central and state authorities.",
        reasonHi: "जन्म एवं मृत्यु पंजीकरण अधिनियम 1969 के तहत जारी वैधानिक जन्म प्रमाण पत्र, जो केंद्र व राज्य प्राधिकरणों में मान्य है।",
        howToApplyEn: "Register via crsorgi.gov.in / local Municipal or Gram Panchayat Registrar (free within 21 days; statutory/local rules for delayed cases).",
        howToApplyHi: "crsorgi.gov.in या स्थानीय नगर निगम / ग्राम पंचायत रजिस्ट्रार से पंजीकरण करें (21 दिन के भीतर निःशुल्क; विलंबित मामलों में वैधानिक/स्थानीय नियम लागू)।",
        officialPortalUrl: "https://crsorgi.gov.in",
        priority: 1,
      },
      {
        serviceSlug: "pan-card",
        serviceNameEn: "PAN Card",
        serviceNameHi: "पैन कार्ड",
        reasonEn: "PAN displays standardized date of birth and serves as photo age proof for transport authorities.",
        reasonHi: "पैन कार्ड पर मानक जन्म तिथि अंकित होती है और यह परिवहन प्राधिकरणों के लिए मान्य आयु प्रमाण है।",
        howToApplyEn: "Adults 18+ can use Instant e-PAN on incometax.gov.in; Form 93 via Protean or UTIITSL handles all citizens including minors.",
        howToApplyHi: "18+ वयस्क incometax.gov.in पर तत्काल ई-पैन या सभी नागरिक (नाबालिग सहित) Protean / UTIITSL पर फॉर्म 93 से आवेदन कर सकते हैं।",
        officialPortalUrl: "https://onlineservices.proteantech.in",
        priority: 2,
      },
    ],
    requiredForServices: [
      { serviceSlug: "passport", reasonEn: "Strictly mandatory under Passport Rules 1980.", reasonHi: "पासपोर्ट नियम 1980 के तहत सख्ती से अनिवार्य।", mandatory: true },
      { serviceSlug: "driving-licence", reasonEn: "Verifies minimum statutory driving age (16 for gearless, 18 for geared).", reasonHi: "ड्राइविंग के लिए न्यूनतम कानूनी आयु (बिना गियर 16, गियर सहित 18) सत्यापित करता है।", mandatory: true },
      { serviceSlug: "voter-id", reasonEn: "Verifies completed 18 years on qualifying dates for Form 6.", reasonHi: "फॉर्म 6 के लिए 18 वर्ष की आयु पूरी होने की पुष्टि करता है।", mandatory: true },
    ],
  },

  "doc-income-cert": {
    id: "doc-income-cert",
    nameEn: "State Income Certificate",
    nameHi: "राज्य आय प्रमाण पत्र",
    category: "INCOME_PROOF",
    descriptionEn: "Official government document certifying gross annual household income from all sources.",
    descriptionHi: "सभी स्रोतों से कुल वार्षिक पारिवारिक आय को प्रमाणित करने वाला आधिकारिक सरकारी दस्तावेज़।",
    issuingAuthorityEn: "Tehsildar / Sub-Divisional Magistrate / Revenue Department",
    issuingAuthorityHi: "तहसीलदार / उप-विभागीय मजिस्ट्रेट / राजस्व विभाग",
    officialHowToObtainEn: "Apply online on State e-District / ServicePlus portal with salary slip, ITR acknowledgment, or patwari report.",
    officialHowToObtainHi: "वेतन पर्ची, आईटीआर या पटवारी रिपोर्ट के साथ राज्य ई-डिस्ट्रिक्ट पोर्टल पर आवेदन करें।",
    acceptableAlternatives: [
      { nameEn: "Latest 3 Years ITR-V with Form 16", nameHi: "फॉर्म 16 सहित पिछले 3 वर्षों का ITR-V", conditionsEn: "For salaried / corporate employees in certain schemes", conditionsHi: "कुछ योजनाओं में वेतनभोगी कर्मचारियों के लिए" },
    ],
    providedBy: [
      {
        serviceSlug: "income-certificate",
        serviceNameEn: "Income Certificate",
        serviceNameHi: "आय प्रमाण पत्र",
        reasonEn: "Revenue department certificate required to claim fee waivers, scholarships, and affirmative reservations.",
        reasonHi: "फीस छूट, छात्रवृत्ति और आरक्षण लाभ प्राप्त करने के लिए राजस्व विभाग का प्रमाण पत्र आवश्यक है।",
        howToApplyEn: "Submit family income declaration on state e-District or ServiceOnline portal (fee varies by State/UT and CSC channel).",
        howToApplyHi: "राज्य ई-डिस्ट्रिक्ट या ServiceOnline पोर्टल पर आय घोषणा जमा करें (शुल्क राज्य/केंद्रशासित प्रदेश और सीएससी के अनुसार भिन्न)।",
        officialPortalUrl: "https://serviceonline.gov.in",
        priority: 1,
      },
    ],
    requiredForServices: [
      { serviceSlug: "caste-certificate", reasonEn: "Mandatory for OBC Non-Creamy Layer (NCL) certificate to verify income below ₹8 Lakh ceiling.", reasonHi: "ओबीसी नॉन-क्रीमी लेयर के लिए ₹8 लाख की आय सीमा के सत्यापन हेतु अनिवार्य।", mandatory: true },
    ],
  },

  "doc-learner-licence": {
    id: "doc-learner-licence",
    nameEn: "Learner's Driving Licence (LLR)",
    nameHi: "लर्नर ड्राइविंग लाइसेंस (LLR)",
    category: "EXISTING_CERTIFICATE",
    descriptionEn: "Provisional 6-month driving permit issued by MoRTH following an online traffic sign test.",
    descriptionHi: "यातायात नियमों की ऑनलाइन परीक्षा उत्तीर्ण करने पर MoRTH द्वारा जारी 6 महीने का अनंतिम परमिट।",
    issuingAuthorityEn: "Licensing Authority, Regional Transport Office (RTO / DTO)",
    issuingAuthorityHi: "लाइसेंसिंग प्राधिकरण, क्षेत्रीय परिवहन कार्यालय (RTO)",
    officialHowToObtainEn: "Apply on sarathi.parivahan.gov.in, take online traffic sign test from home, and download digital learner permit.",
    officialHowToObtainHi: "sarathi.parivahan.gov.in पर आवेदन करें, ऑनलाइन परीक्षा दें और डिजिटल लर्नर परमिट डाउनलोड करें।",
    acceptableAlternatives: [],
    providedBy: [],
    requiredForServices: [
      { serviceSlug: "driving-licence", reasonEn: "Central Motor Vehicles Rules mandate holding a valid LLR (minimum 30 days) within the same Parivahan/RTO workflow before the permanent DL skill test.", reasonHi: "केंद्रीय मोटर वाहन नियमों के तहत स्थायी डीएल टेस्ट से पहले इसी परिवहन/आरटीओ प्रक्रिया के चरण 1 में कम से कम 30 दिन पुराना वैध LLR होना अनिवार्य है।", mandatory: true },
    ],
  },

  "doc-paternal-caste-record": {
    id: "doc-paternal-caste-record",
    nameEn: "Paternal Relative Caste Certificate or Pre-Cutoff Revenue Record",
    nameHi: "पिता/पैतृक रिश्तेदार का जाति प्रमाण पत्र या कटऑफ पूर्व राजस्व रिकॉर्ड",
    category: "SUPPORTING_DOC",
    descriptionEn: "Statutory proof establishing lineage from a recognized community in the state before presidential cutoff year.",
    descriptionHi: "राष्ट्रपति के कटऑफ वर्ष से पूर्व राज्य में मान्यता प्राप्त समुदाय से वंश संबंध सिद्ध करने वाला वैधानिक प्रमाण।",
    issuingAuthorityEn: "State Revenue Department / District Magistrate / Land Records",
    issuingAuthorityHi: "राज्य राजस्व विभाग / जिला मजिस्ट्रेट / भू-अभिलेख",
    officialHowToObtainEn: "Retrieve certified copy of father/grandfather's caste certificate or registered land revenue (Khatauni/Khasra) record.",
    officialHowToObtainHi: "पिता या दादा के जाति प्रमाण पत्र की प्रमाणित प्रति या भू-राजस्व रिकॉर्ड (खतौनी/खसरा) प्राप्त करें।",
    acceptableAlternatives: [
      { nameEn: "School leaving certificate of father mentioning caste", nameHi: "जाति दर्ज स्कूल लीविंग सर्टिफिकेट (पिता)", conditionsEn: "Issued by recognized government institution", conditionsHi: "सरकारी संस्थान द्वारा जारी" },
    ],
    providedBy: [],
    requiredForServices: [
      { serviceSlug: "caste-certificate", reasonEn: "Foundational lineage evidence obtained from family/Tehsil/Patwari revenue records to verify hereditary caste status.", reasonHi: "वंशानुगत जाति स्थिति के सत्यापन हेतु पारिवारिक या तहसील/पटवारी राजस्व अभिलेखों से प्राप्त मूल साक्ष्य।", mandatory: true },
    ],
  },

  "doc-10th-cert": {
    id: "doc-10th-cert",
    nameEn: "10th Standard Passing Certificate / Marksheet",
    nameHi: "10वीं कक्षा का उत्तीर्ण प्रमाण पत्र / अंकतालिका",
    category: "EDUCATIONAL_PROOF",
    descriptionEn: "Secondary school examination certificate issued by CBSE, ICSE, or recognized State Education Board.",
    descriptionHi: "CBSE, ICSE या मान्यता प्राप्त राज्य बोर्ड द्वारा जारी माध्यमिक परीक्षा प्रमाण पत्र।",
    issuingAuthorityEn: "State or Central Secondary Education Board",
    issuingAuthorityHi: "राज्य या केंद्रीय माध्यमिक शिक्षा बोर्ड",
    officialHowToObtainEn: "Obtain from your school or download verified digital copy from DigiLocker portal/app.",
    officialHowToObtainHi: "अपने स्कूल से प्राप्त करें या डिजिलॉकर (DigiLocker) ऐप से सत्यापित डिजिटल प्रति डाउनलोड करें।",
    acceptableAlternatives: [
      { nameEn: "Higher Education Degree / Diploma", nameHi: "उच्च शिक्षा डिग्री / डिप्लोमा", conditionsEn: "Valid for Non-ECR status", conditionsHi: "नॉन-ईसीआर दर्जे के लिए मान्य" },
    ],
    providedBy: [],
    requiredForServices: [
      { serviceSlug: "passport", reasonEn: "Qualifies applicant for Non-ECR (Emigration Check Not Required) passport stamp.", reasonHi: "आवेदक को नॉन-ईसीआर पासपोर्ट प्राप्त करने के योग्य बनाता है।", mandatory: false },
      { serviceSlug: "driving-licence", reasonEn: "Accepted as date of birth proof and educational qualification.", reasonHi: "जन्म तिथि और शैक्षिक योग्यता के प्रमाण के रूप में स्वीकृत।", mandatory: false },
    ],
  },

  "doc-photo": {
    id: "doc-photo",
    nameEn: "Recent Passport-size Photograph",
    nameHi: "हालिया पासपोर्ट आकार की रंगीन तस्वीर",
    category: "PHOTOGRAPH",
    descriptionEn: "Front-facing color photograph with clear white background, neutral expression, and visible ears.",
    descriptionHi: "सफेद पृष्ठभूमि, स्पष्ट चेहरे और दोनों कान दिखने वाली हालिया रंगीन तस्वीर।",
    issuingAuthorityEn: "Commercial Studio / Self-Captured Digital Print",
    issuingAuthorityHi: "व्यावसायिक स्टूडियो / डिजिटल प्रिंट",
    officialHowToObtainEn: "Get 4–6 color prints taken against plain white backdrop without glare or colored spectacles.",
    officialHowToObtainHi: "सादे सफेद बैकग्राउंड में बिना चश्मे या चमक के 4-6 रंगीन फोटो तैयार करवाएं।",
    acceptableAlternatives: [],
    providedBy: [],
    requiredForServices: [
      { serviceSlug: "voter-id", reasonEn: "Printed on physical voter identity card.", reasonHi: "वोटर आईडी कार्ड पर मुद्रित की जाती है।", mandatory: true },
      { serviceSlug: "character-certificate", reasonEn: "Affixed to physical police verification report.", reasonHi: "पुलिस सत्यापन रिपोर्ट पर लगाई जाती है।", mandatory: true },
    ],
  },
};

/**
 * 2. RECURSIVE DEPENDENCY RESOLVER WITH CYCLE DETECTION
 * Traverses document requirements down to provider services and their child dependencies.
 */
export function resolveDocumentDependencyChain(
  docId: string,
  originServiceSlug: string,
  maxDepth = 2,
  currentDepth = 1,
  visitedServices: Set<string> = new Set()
): DependencyChainNode | null {
  const doc = DOCUMENT_REGISTRY[docId];
  if (!doc) return null;

  // Clone visited set for this traversal path to detect cycles along branch
  const currentPathVisited = new Set(visitedServices);
  currentPathVisited.add(originServiceSlug);

  const providerNodes: DependencyChainNode["providers"] = [];

  for (const provider of doc.providedBy) {
    const isCycle = currentPathVisited.has(provider.serviceSlug);

    const childDependencies: DependencyChainNode[] = [];

    // If no cycle and depth permits, resolve child prerequisites for the provider service
    if (!isCycle && currentDepth < maxDepth) {
      const childDocs = getPrerequisiteDocsForService(provider.serviceSlug);
      for (const childDocId of childDocs) {
        if (childDocId !== docId) {
          const nextVisited = new Set(currentPathVisited);
          nextVisited.add(provider.serviceSlug);

          const childNode = resolveDocumentDependencyChain(
            childDocId,
            provider.serviceSlug,
            maxDepth,
            currentDepth + 1,
            nextVisited
          );
          if (childNode) {
            childDependencies.push(childNode);
          }
        }
      }
    }

    providerNodes.push({
      serviceSlug: provider.serviceSlug,
      serviceNameEn: provider.serviceNameEn,
      serviceNameHi: provider.serviceNameHi,
      reasonEn: provider.reasonEn,
      reasonHi: provider.reasonHi,
      howToApplyEn: provider.howToApplyEn,
      howToApplyHi: provider.howToApplyHi,
      officialPortalUrl: provider.officialPortalUrl,
      priority: provider.priority,
      isCircular: isCycle,
      childDependencies,
    });
  }

  return {
    docId: doc.id,
    docNameEn: doc.nameEn,
    docNameHi: doc.nameHi,
    category: doc.category,
    reasonEn: doc.descriptionEn,
    reasonHi: doc.descriptionHi,
    depth: currentDepth,
    acceptableAlternatives: doc.acceptableAlternatives.map((alt) => ({
      nameEn: alt.nameEn,
      nameHi: alt.nameHi,
      conditionsEn: alt.conditionsEn,
      conditionsHi: alt.conditionsHi,
    })),
    providers: providerNodes,
  };
}

/**
 * Helper to get primary document IDs required by a service
 */
export function getPrerequisiteDocsForService(serviceSlug: string): string[] {
  const result: string[] = [];
  for (const doc of Object.values(DOCUMENT_REGISTRY)) {
    const isReq = doc.requiredForServices.some((r) => r.serviceSlug === serviceSlug);
    if (isReq) {
      result.push(doc.id);
    }
  }
  return result;
}

/**
 * Resolves all dependency chains for a given service
 */
export function resolveServiceDependencyChains(
  serviceSlug: string,
  maxDepth = 2
): DependencyChainNode[] {
  const requiredDocIds = getPrerequisiteDocsForService(serviceSlug);
  const chains: DependencyChainNode[] = [];

  for (const docId of requiredDocIds) {
    const chain = resolveDocumentDependencyChain(docId, serviceSlug, maxDepth, 1);
    if (chain) {
      chains.push(chain);
    }
  }

  return chains;
}

/**
 * Fuzzy / Alias mapper to map generated checklist doc items or raw strings to stable doc IDs
 */
export function mapItemToStableDocId(item: { id?: string; nameEn?: string; nameHi?: string }): string | null {
  if (item.id && DOCUMENT_REGISTRY[item.id]) {
    return item.id;
  }

  const name = `${(item.nameEn || "").toLowerCase()} ${(item.nameHi || "").toLowerCase()}`;

  if (name.includes("mobile") || name.includes("phone") || name.includes("ओटीपी") || name.includes("फोन")) {
    return "doc-aadhaar-mobile";
  }
  if (name.includes("aadhaar") || name.includes("aadhar") || name.includes("आधार")) {
    return "doc-aadhaar";
  }
  if (name.includes("address") || name.includes("residence") || name.includes("निवास") || name.includes("पता")) {
    return "doc-address-proof";
  }
  if (name.includes("birth") || name.includes("dob") || name.includes("age") || name.includes("जन्म") || name.includes("आयु")) {
    return "doc-dob-proof";
  }
  if (name.includes("income") || name.includes("salary") || name.includes("आय")) {
    return "doc-income-cert";
  }
  if (name.includes("learner") || name.includes("llr") || name.includes("लर्नर")) {
    return "doc-learner-licence";
  }
  if (name.includes("caste") || name.includes("paternal") || name.includes("जाति")) {
    return "doc-paternal-caste-record";
  }
  if (name.includes("10th") || name.includes("matric") || name.includes("marksheet") || name.includes("10वीं")) {
    return "doc-10th-cert";
  }
  if (name.includes("photo") || name.includes("तस्वीर") || name.includes("फोटो")) {
    return "doc-photo";
  }

  return null;
}
