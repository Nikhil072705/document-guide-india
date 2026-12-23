export type VerificationStatus = "VERIFIED_RECENTLY" | "VERIFICATION_DUE" | "VERIFICATION_REQUIRED" | "SOURCE_UNAVAILABLE";

export type ServiceScope = "CENTRAL" | "STATE" | "LOCAL" | "CONCURRENT";

export type DocumentType = 
  | "IDENTITY_PROOF"
  | "ADDRESS_PROOF"
  | "DATE_OF_BIRTH_PROOF"
  | "PHOTOGRAPH"
  | "SIGNATURE"
  | "INCOME_PROOF"
  | "AFFIDAVIT"
  | "EXISTING_CERTIFICATE"
  | "EDUCATIONAL_PROOF"
  | "SUPPORTING_DOC";

export interface ServiceSource {
  sourceId: string;
  sourceUrl: string;
  sourceTitle: string;
  sourceAuthority: string;
  supportedInfo?: string;
  retrievedAt: string;
  verifiedAt: string;
  verifiedBy: string;
  sourceType: "GOVERNMENT_PORTAL" | "OFFICIAL_NOTIFICATION" | "CIRCULAR" | "DEPARTMENT_PDF";
}

export interface ServiceRequirement {
  id: string;
  serviceId: string;
  documentName: string;
  documentType: DocumentType;
  description: string;
  mandatory: boolean;
  originalRequired: boolean;
  photocopyRequired: boolean;
  selfAttestedRequired: boolean;
  digitalCopyAllowed: boolean;
  numberOfCopies: number;
  acceptableAlternatives?: string[];
  issuingAuthority?: string;
  howToObtain?: string;
  validityPeriod?: string;
  conditionDescription?: string;
  notes?: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  isOnline: boolean;
  location?: string;
  appointmentRequired: boolean;
  estimatedTime?: string;
  requiredDocuments?: string[];
}

export interface FeeLineItem {
  channelEn: string;
  channelHi: string;
  modeEn: string;
  modeHi: string;
  baseFee?: number;
  gstNoteEn?: string;
  gstNoteHi?: string;
  totalFeeEn: string;
  totalFeeHi: string;
}

export interface ServiceFees {
  governmentFee: number;
  feeDisplayEn?: string;
  feeDisplayHi?: string;
  serviceFee: number;
  paymentMethod: string;
  additionalChargesNote?: string;
  feeBreakdown?: FeeLineItem[];
  lastVerifiedAt: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  detailedDescription: string;
  category: string;
  authority: string;
  scope: ServiceScope;
  applicableStates?: string[];
  officialServiceUrl: string;
  officialInformationUrl: string;
  lastVerifiedAt: string;
  nextReviewDate: string;
  verificationStatus: VerificationStatus;
  processingTimeNote: string;
  trackingAvailable: boolean;
  deliveryMethod: string;
  fees: ServiceFees;
  sources: ServiceSource[];
  commonMistakes: string[];
  requirementsSummary: string[];
  eligibility?: {
    minAge?: number;
    maxAge?: number;
    citizenship?: string;
    residency?: string;
    conditions?: string[];
  };
  processSteps?: ProcessStep[];
  faqs?: Array<{
    questionEn: string;
    questionHi: string;
    answerEn: string;
    answerHi: string;
  }>;
  dependencyLinks?: Array<{
    documentName: string;
    serviceSlug: string;
    serviceName: string;
    reason: string;
  }>;
}
