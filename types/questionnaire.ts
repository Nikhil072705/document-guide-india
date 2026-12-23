export interface QuestionOption {
  id: string;
  labelEn: string;
  labelHi: string;
  descriptionEn?: string;
  descriptionHi?: string;
}

export interface ServiceQuestion {
  id: string;
  serviceId: string;
  titleEn: string;
  titleHi: string;
  subtitleEn?: string;
  subtitleHi?: string;
  options: QuestionOption[];
}

export interface GeneratedDocItem {
  id: string;
  docId?: string;
  nameEn: string;
  nameHi: string;
  type: "MANDATORY" | "CONDITIONAL" | "BEFORE_APPLYING";
  originalRequired: boolean;
  photocopyRequired: boolean;
  selfAttestationRequired: boolean;
  descriptionEn: string;
  descriptionHi: string;
  alternativesEn: string[];
  alternativesHi: string[];
  howToObtainEn: string;
  howToObtainHi: string;
}

export interface ChecklistResult {
  serviceId: string;
  serviceNameEn: string;
  serviceNameHi: string;
  scenarioTitleEn: string;
  scenarioTitleHi: string;
  governmentFee: number;
  feeDisplayEn?: string;
  feeDisplayHi?: string;
  expectedTimelineEn: string;
  expectedTimelineHi: string;
  officialPortalUrl: string;
  items: GeneratedDocItem[];
  tipsEn: string[];
  tipsHi: string[];
}
