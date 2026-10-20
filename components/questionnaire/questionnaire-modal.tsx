"use client";

import React, { useState } from "react";
import {
  X,
  CheckCircle2,
  HelpCircle,
  ExternalLink,
  Printer,
  RotateCcw,
  ShieldCheck,
  FileText,
  Clock,
  IndianRupee,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { SERVICE_QUESTIONS, evaluateChecklist } from "@/lib/questionnaire-rules";
import { ChecklistResult, GeneratedDocItem } from "@/types/questionnaire";

interface QuestionnaireModalProps {
  serviceId: string | null;
  onClose: () => void;
}

type ReadinessStatus = "HAVE_IT" | "NEED_TO_OBTAIN" | "NEED_TO_UPDATE";

export function QuestionnaireModal({
  serviceId,
  onClose,
}: QuestionnaireModalProps) {
  const { language, t } = useLanguage();

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checklist, setChecklist] = useState<ChecklistResult | null>(null);
  const [readinessMap, setReadinessMap] = useState<Record<string, ReadinessStatus>>({});
  const [activeAlternativeDoc, setActiveAlternativeDoc] = useState<GeneratedDocItem | null>(null);

  const questions = serviceId ? SERVICE_QUESTIONS[serviceId] || [] : [];

  if (!serviceId) return null;

  const handleSelectOption = (questionId: string, optionId: string) => {
    const updatedAnswers = { ...answers, [questionId]: optionId };
    setAnswers(updatedAnswers);

    // If last question, generate checklist
    if (currentStep >= questions.length - 1) {
      const result = evaluateChecklist(serviceId, updatedAnswers);
      setChecklist(result);
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (checklist) {
      setChecklist(null);
    } else if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleStartOver = () => {
    setCurrentStep(0);
    setAnswers({});
    setChecklist(null);
    setReadinessMap({});
    setActiveAlternativeDoc(null);
  };

  const handlePrint = () => {
    window.print();
  };

  const toggleReadiness = (docId: string, status: ReadinessStatus) => {
    setReadinessMap((prev) => ({
      ...prev,
      [docId]: prev[docId] === status ? ("NEED_TO_OBTAIN" as ReadinessStatus) : status,
    }));
  };

  // Calculate readiness percentage
  const totalItems = checklist?.items.length || 0;
  const readyCount = checklist?.items.filter(
    (item) => readinessMap[item.id] === "HAVE_IT"
  ).length || 0;
  const percentageReady = totalItems > 0 ? Math.round((readyCount / totalItems) * 100) : 0;

  const currentQ = questions[currentStep];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="questionnaire-title"
    >
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-slate-50 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center">
              <FileText className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <h2 id="questionnaire-title" className="text-base font-bold text-slate-900 leading-tight">
                {checklist
                  ? language === "hi"
                    ? checklist.serviceNameHi
                    : checklist.serviceNameEn
                  : t.questionnaire.modalTitle}
              </h2>
              <span className="text-xs text-slate-500">
                {checklist
                  ? language === "hi"
                    ? checklist.scenarioTitleHi
                    : checklist.scenarioTitleEn
                  : `${t.questionnaire.stepOf} ${currentStep + 1} of ${Math.max(questions.length, 1)}`}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
            aria-label={t.questionnaire.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* STEP 1: QUESTION WIZARD (if checklist not yet generated) */}
          {!checklist && currentQ && (
            <div className="space-y-6">
              {/* Progress bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>{t.questionnaire.stepOf} {currentStep + 1} of {questions.length}</span>
                  <span>{Math.round(((currentStep + 1) / questions.length) * 100)}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-slate-900 transition-all duration-300 rounded-full"
                    style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question title */}
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-slate-950">
                  {language === "hi" ? currentQ.titleHi : currentQ.titleEn}
                </h3>
                {(currentQ.subtitleEn || currentQ.subtitleHi) && (
                  <p className="text-sm text-slate-600">
                    {language === "hi" ? currentQ.subtitleHi : currentQ.subtitleEn}
                  </p>
                )}
              </div>

              {/* Option Cards */}
              <div className="grid grid-cols-1 gap-3 pt-2">
                {currentQ.options.map((opt) => {
                  const isSelected = answers[currentQ.id] === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(currentQ.id, opt.id)}
                      className={`text-left p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        isSelected
                          ? "border-slate-900 bg-slate-50 shadow-xs"
                          : "border-slate-200 hover:border-slate-400 bg-white"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="font-semibold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                          <span>{language === "hi" ? opt.labelHi : opt.labelEn}</span>
                        </div>
                        {(opt.descriptionEn || opt.descriptionHi) && (
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {language === "hi" ? opt.descriptionHi : opt.descriptionEn}
                          </p>
                        )}
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: GENERATED CHECKLIST & READINESS TRACKER */}
          {checklist && (
            <div className="space-y-6">
              {/* Scenario & Meta Card */}
              <div className="bg-slate-900 text-white rounded-xl p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                      {t.questionnaire.checklistTitle}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                      {language === "hi" ? checklist.scenarioTitleHi : checklist.scenarioTitleEn}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs bg-slate-800 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 font-semibold flex items-center gap-1.5">
                      <IndianRupee className="w-3.5 h-3.5 text-amber-400" />
                      <span>
                        {checklist.governmentFee === 0
                          ? t.servicesPage.free
                          : `₹${checklist.governmentFee}`}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-300 border-t border-slate-800 pt-3">
                  <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>
                    {language === "hi"
                      ? checklist.expectedTimelineHi
                      : checklist.expectedTimelineEn}
                  </span>
                </div>
              </div>

              {/* Document Readiness Tracker (Section 11) */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <h4 className="font-bold text-sm text-slate-900">
                      {t.questionnaire.readinessProgress}
                    </h4>
                  </div>
                  <span className="text-xs font-bold text-slate-900">
                    {readyCount} / {totalItems} {t.questionnaire.readyCount} ({percentageReady}%)
                  </span>
                </div>

                <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 rounded-full ${
                      percentageReady === 100 ? "bg-emerald-600" : "bg-slate-900"
                    }`}
                    style={{ width: `${percentageReady}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500">
                  {percentageReady === 100
                    ? (language === "hi" ? "🎉 आपके पास सभी आवश्यक दस्तावेज़ तैयार हैं! आप आवेदन करने के लिए तैयार हैं।" : "🎉 You have all required documents! You are ready to apply.")
                    : (language === "hi" ? "अपनी आवेदन तैयारी को सत्यापित करने के लिए नीचे प्रत्येक दस्तावेज़ को चिह्नित करें।" : "Mark each document below to verify your application readiness.")}
                </p>
              </div>

              {/* Document Checklist Items */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                  {t.questionnaire.requiredDocs}
                </h4>

                <div className="space-y-3">
                  {checklist.items.map((item) => {
                    const status = readinessMap[item.id] || "NEED_TO_OBTAIN";
                    const isReady = status === "HAVE_IT";

                    return (
                      <div
                        key={item.id}
                        className={`p-4 rounded-xl border-2 transition-all space-y-3 ${
                          isReady
                            ? "bg-emerald-50/50 border-emerald-300"
                            : "bg-white border-slate-200"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-bold text-slate-900 text-sm sm:text-base">
                                {language === "hi" ? item.nameHi : item.nameEn}
                              </span>
                              {item.originalRequired && (
                                <span className="text-[10px] font-semibold bg-red-50 text-red-700 border border-red-200 px-1.5 py-0.5 rounded">
                                  {language === "hi" ? "मूल प्रति आवश्यक" : "Original Required"}
                                </span>
                              )}
                              {item.photocopyRequired && (
                                <span className="text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200 px-1.5 py-0.5 rounded">
                                  {language === "hi" ? "फोटोकॉपी आवश्यक" : "Photocopy Required"}
                                </span>
                              )}
                              {item.selfAttestationRequired && (
                                <span className="text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.5 rounded">
                                  {language === "hi" ? "स्व-प्रमाणित" : "Self-Attested"}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {language === "hi" ? item.descriptionHi : item.descriptionEn}
                            </p>
                          </div>
                        </div>

                        {/* Readiness Action Buttons & "I don't have this document" */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => toggleReadiness(item.id, "HAVE_IT")}
                              className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                                isReady
                                  ? "bg-emerald-700 text-white"
                                  : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{t.questionnaire.haveIt}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleReadiness(item.id, "NEED_TO_OBTAIN")}
                              className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                                status === "NEED_TO_OBTAIN" && !isReady
                                  ? "bg-amber-100 text-amber-900 font-semibold border border-amber-300"
                                  : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                              }`}
                            >
                              {t.questionnaire.needToObtain}
                            </button>
                          </div>

                          {/* "I don't have this document" Trigger (Section 12) */}
                          <button
                            type="button"
                            onClick={() => setActiveAlternativeDoc(item)}
                            className="text-xs text-blue-800 hover:text-blue-900 font-medium underline inline-flex items-center gap-1 cursor-pointer"
                          >
                            <HelpCircle className="w-3.5 h-3.5" />
                            <span>{t.questionnaire.dontHaveItBtn}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Pre-Application Tips */}
              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-2 text-xs text-amber-950">
                <h5 className="font-bold flex items-center gap-1.5 text-amber-900">
                  <ShieldCheck className="w-4 h-4 text-amber-700" />
                  <span>{t.questionnaire.preparationTips}</span>
                </h5>
                <ul className="space-y-1 list-disc list-inside text-amber-900">
                  {(language === "hi" ? checklist.tipsHi : checklist.tipsEn).map((tip, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Official Portal Call to Action */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handlePrint}
                    className="gap-1.5 text-xs text-slate-700 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>{t.questionnaire.printChecklist}</span>
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleStartOver}
                    className="gap-1.5 text-xs text-slate-600 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.questionnaire.startOver}</span>
                  </Button>
                </div>

                <a
                  href={checklist.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button className="w-full sm:w-auto gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs cursor-pointer">
                    <span>{t.questionnaire.proceedToOfficialPortal}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Button>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Controls (During Question Wizard) */}
        {!checklist && (
          <div className="flex items-center justify-between border-t border-slate-200 px-6 py-4 bg-slate-50 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="text-xs cursor-pointer"
            >
              {t.questionnaire.back}
            </Button>
            <span className="text-xs text-slate-500">
              {language === "hi" ? "आगे बढ़ने के लिए ऊपर एक विकल्प चुनें" : "Select an option above to proceed"}
            </span>
          </div>
        )}
      </div>

      {/* "I DON'T HAVE THIS DOCUMENT" ALTERNATIVE DRAWER (Section 12) */}
      {activeAlternativeDoc && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-slate-950/80 p-4"
          role="dialog"
          aria-labelledby="alt-dialog-title"
        >
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-300 p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  {language === "hi" ? "दस्तावेज़ सहायता मार्गदर्शन" : "Missing Document Guidance"}
                </span>
                <h3 id="alt-dialog-title" className="text-lg font-bold text-slate-950 mt-1">
                  {language === "hi"
                    ? activeAlternativeDoc.nameHi
                    : activeAlternativeDoc.nameEn}
                </h3>
              </div>
              <button
                onClick={() => setActiveAlternativeDoc(null)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">
                  {t.questionnaire.howToObtain}
                </h4>
                <p className="bg-slate-50 p-3 rounded-lg border border-slate-200 leading-relaxed">
                  {language === "hi"
                    ? activeAlternativeDoc.howToObtainHi
                    : activeAlternativeDoc.howToObtainEn}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-slate-900 mb-1">
                  {language === "hi" ? "आधिकारिक रूप से मान्य वैकल्पिक दस्तावेज़:" : "Official Acceptable Alternatives:"}
                </h4>
                <ul className="space-y-1.5 list-disc list-inside bg-slate-50 p-3 rounded-lg border border-slate-200">
                  {(language === "hi"
                    ? activeAlternativeDoc.alternativesHi
                    : activeAlternativeDoc.alternativesEn
                  ).map((alt, i) => (
                    <li key={i} className="leading-snug">
                      {alt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Button
              onClick={() => setActiveAlternativeDoc(null)}
              className="w-full text-xs font-semibold cursor-pointer"
            >
              {t.questionnaire.closeAlternative}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
