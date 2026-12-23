"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  HelpCircle,
  ExternalLink,
  Printer,
  RotateCcw,
  ShieldCheck,
  Clock,
  IndianRupee,
  Share2,
  Check,
  Save,
  AlertTriangle,
  MinusCircle,
  FileCheck2,
  Building2,
  ArrowRight,
  ChevronRight,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { SERVICE_QUESTIONS, evaluateChecklist } from "@/lib/questionnaire-rules";
import { ChecklistResult, GeneratedDocItem } from "@/types/questionnaire";
import {
  ReadinessStatus,
  loadSavedChecklist,
  saveChecklist,
  resetSavedChecklist,
} from "@/lib/checklist-storage";
import { DocumentDependencyChain } from "@/components/dependencies/document-dependency-chain";
import { mapItemToStableDocId } from "@/lib/dependency-chain";

interface InteractiveChecklistProps {
  serviceId: string;
  serviceName: string;
  officialPortalUrl: string;
  governmentFee?: number;
  initialOpenQuestionnaire?: boolean;
  onNavigateToService?: (slug: string) => void;
  className?: string;
}

export function InteractiveChecklist({
  serviceId,
  serviceName,
  officialPortalUrl,
  governmentFee = 0,
  initialOpenQuestionnaire = false,
  onNavigateToService,
  className = "",
}: InteractiveChecklistProps) {
  const { language, t } = useLanguage();

  const questions = useMemo(() => {
    return SERVICE_QUESTIONS[serviceId] || [];
  }, [serviceId]);

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checklist, setChecklist] = useState<ChecklistResult | null>(null);
  const [readinessMap, setReadinessMap] = useState<Record<string, ReadinessStatus>>({});
  const [activeMissingDoc, setActiveMissingDoc] = useState<GeneratedDocItem | null>(null);
  const [copied, setCopied] = useState(false);
  const [saveState, setSaveState] = useState<"idle" | "restored" | "saved" | "reset">("idle");
  const [isEditingQuestions, setIsEditingQuestions] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // 1. Auto-Restore on Mount (Guest Mode) — deferred cleanly for hydration & React 19 effect lint compliance
  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      if (!active) return;
      setIsMounted(true);
      setCurrentStep(0);
      setActiveMissingDoc(null);
      setIsEditingQuestions(false);
      const saved = loadSavedChecklist(serviceId);

      if (saved && Object.keys(saved.answers).length > 0) {
        setAnswers(saved.answers);
        setReadinessMap(saved.readinessMap || {});
        const evaluated = evaluateChecklist(serviceId, saved.answers);
        setChecklist(evaluated);
        setSaveState("restored");
      } else {
        setAnswers({});
        setReadinessMap(saved?.readinessMap || {});
        const defaultEvaluated = evaluateChecklist(serviceId, {});
        setChecklist(defaultEvaluated);
        setSaveState(
          saved?.readinessMap && Object.keys(saved.readinessMap).length > 0
            ? "restored"
            : "idle"
        );
        if (initialOpenQuestionnaire && questions.length > 0) {
          setIsEditingQuestions(true);
        }
      }
    }, 0);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [serviceId, initialOpenQuestionnaire, questions.length]);

  const saveStatus =
    saveState === "restored"
      ? language === "hi"
        ? "✓ गेस्ट मोड से चेकलिस्ट बहाल की गई"
        : "✓ Restored from Guest Mode"
      : saveState === "saved"
      ? language === "hi"
        ? "✓ गेस्ट मोड में सुरक्षित (निजी)"
        : "✓ Saved locally in Guest Mode (Private)"
      : saveState === "reset"
      ? language === "hi"
        ? "चेकलिस्ट रीसेट हो गई"
        : "Checklist reset"
      : "";

  // 2. Auto-Save on Changes (Guest Mode)
  const persistChanges = (
    updatedAnswers: Record<string, string>,
    updatedReadiness: Record<string, ReadinessStatus>
  ) => {
    if (!isMounted) return;
    const ok = saveChecklist(serviceId, updatedAnswers, updatedReadiness);
    if (ok) {
      setSaveState("saved");
    }
  };

  // Handle Question Selection
  const handleSelectOption = (questionId: string, optionId: string) => {
    const updatedAnswers = { ...answers, [questionId]: optionId };
    setAnswers(updatedAnswers);

    if (currentStep >= questions.length - 1) {
      const result = evaluateChecklist(serviceId, updatedAnswers);
      setChecklist(result);
      setIsEditingQuestions(false);
      persistChanges(updatedAnswers, readinessMap);
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  // Toggle Document Readiness Status (HAVE_IT -> NEED_TO_OBTAIN -> NOT_APPLICABLE)
  const setDocStatus = (docId: string, status: ReadinessStatus) => {
    const updated = {
      ...readinessMap,
      [docId]: status,
    };
    setReadinessMap(updated);
    persistChanges(answers, updated);
  };

  // Reset Checklist
  const handleReset = () => {
    const msg =
      language === "hi"
        ? "क्या आप इस चेकलिस्ट की प्रगति रीसेट करना चाहते हैं?"
        : "Are you sure you want to reset your checklist progress for this service?";
    if (typeof window !== "undefined" && window.confirm(msg)) {
      resetSavedChecklist(serviceId);
      setAnswers({});
      setReadinessMap({});
      setCurrentStep(0);
      setActiveMissingDoc(null);
      const freshChecklist = evaluateChecklist(serviceId, {});
      setChecklist(freshChecklist);
      setIsEditingQuestions(false);
      setSaveState("reset");
    }
  };

  // Print / PDF Export
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  // Copy Summary to Clipboard
  const handleCopySummary = () => {
    if (!checklist) return;

    const readyItems = checklist.items.filter(
      (item) => readinessMap[item.id] === "HAVE_IT"
    );
    const pendingItems = checklist.items.filter(
      (item) => readinessMap[item.id] !== "HAVE_IT" && readinessMap[item.id] !== "NOT_APPLICABLE"
    );

    const summaryText =
      language === "hi"
        ? `📋 दस्तावेज गाइड भारत - चेकलिस्ट सारांश\nसेवा: ${checklist.serviceNameHi}\nपरिदृश्य: ${checklist.scenarioTitleHi}\nसरकारी शुल्क: ₹${checklist.governmentFee}\nअनुमानित समय: ${checklist.expectedTimelineHi}\n\n✅ तैयार दस्तावेज (${readyItems.length}):\n${readyItems.map((i) => `• ${i.nameHi}`).join("\n") || "कोई नहीं"}\n\n⏳ प्राप्त करने हेतु शेष दस्तावेज (${pendingItems.length}):\n${pendingItems.map((i) => `• ${i.nameHi}`).join("\n") || "सभी तैयार हैं!"}\n\nआधिकारिक पोर्टल: ${checklist.officialPortalUrl}`
        : `📋 DocumentGuide India - Document Checklist Summary\nService: ${checklist.serviceNameEn}\nScenario: ${checklist.scenarioTitleEn}\nGovernment Fee: ₹${checklist.governmentFee}\nExpected Timeline: ${checklist.expectedTimelineEn}\n\n✅ Documents Ready (${readyItems.length}):\n${readyItems.map((i) => `• ${i.nameEn}`).join("\n") || "None marked ready"}\n\n⏳ Documents Still Needed (${pendingItems.length}):\n${pendingItems.map((i) => `• ${i.nameEn}`).join("\n") || "All ready!"}\n\nOfficial Portal: ${checklist.officialPortalUrl}`;

    if (navigator?.clipboard) {
      navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  // Compute progress
  const totalItems = checklist?.items.length || 0;
  const readyCount = checklist?.items.filter(
    (item) => readinessMap[item.id] === "HAVE_IT"
  ).length || 0;
  const percentageReady = totalItems > 0 ? Math.round((readyCount / totalItems) * 100) : 0;

  const currentQ = questions[currentStep];

  return (
    <div className={`space-y-6 ${className}`}>
      {/* =========================================================================
          PRINT-ONLY EXPORT TEMPLATE (Visible only in @media print)
          ========================================================================= */}
      {checklist && (
        <div className="hidden print:block print-clean p-6 bg-white text-black space-y-6">
          <div className="border-b-2 border-black pb-4 flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-black tracking-tight">
                {language === "hi" ? "दस्तावेज़ गाइड भारत (DocumentGuide India)" : "DocumentGuide India"}
              </h1>
              <p className="text-xs text-gray-700 font-medium">
                {language === "hi"
                  ? "नागरिक दस्तावेज़ तैयारी चेकलिस्ट • स्वतंत्र नागरिक मार्गदर्शन"
                  : "Citizen Document Preparation Checklist • Independent Civic Guidance"}
              </p>
            </div>
            <div className="text-right text-xs text-gray-700">
              <p>
                {language === "hi" ? "तारीख: " : "Generated: "}
                {new Date().toLocaleDateString()}
              </p>
              <p className="font-bold">
                {language === "hi" ? "स्थिति: सत्यापित आधिकारिक दिशानिर्देश" : "Status: Verified Official Guidelines"}
              </p>
            </div>
          </div>

          <div className="border border-gray-300 rounded-lg p-4 bg-gray-50 space-y-2">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-black">
                {language === "hi" ? checklist.serviceNameHi : checklist.serviceNameEn}
              </h2>
              <span className="font-bold text-sm text-right">
                {language === "hi" ? "सरकारी शुल्क: " : "Govt Fee: "}
                {checklist.feeDisplayEn
                  ? language === "hi"
                    ? checklist.feeDisplayHi || checklist.feeDisplayEn
                    : checklist.feeDisplayEn
                  : checklist.governmentFee === 0
                  ? language === "hi"
                    ? "निःशुल्क (₹0)"
                    : "Free (₹0)"
                  : `₹${checklist.governmentFee}`}
              </span>
            </div>
            <p className="text-xs text-gray-800">
              <strong>{language === "hi" ? "परिदृश्य:" : "Scenario:"}</strong>{" "}
              {language === "hi" ? checklist.scenarioTitleHi : checklist.scenarioTitleEn}
            </p>
            <p className="text-xs text-gray-800">
              <strong>{language === "hi" ? "अनुमानित समय-सीमा:" : "Expected Timeline:"}</strong>{" "}
              {language === "hi" ? checklist.expectedTimelineHi : checklist.expectedTimelineEn}
            </p>
            <p className="text-xs text-gray-800">
              <strong>{language === "hi" ? "तैयारी प्रगति:" : "Readiness Progress:"}</strong>{" "}
              {language === "hi"
                ? `${totalItems} में से ${readyCount} दस्तावेज़ तैयार (${percentageReady}%)`
                : `${readyCount} of ${totalItems} documents prepared (${percentageReady}%)`}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider border-b border-gray-300 pb-1">
              {language === "hi" ? "आवश्यक दस्तावेज़ चेकलिस्ट" : "Required Document Checklist"}
            </h3>

            <table className="w-full text-xs border border-gray-300 border-collapse">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-300">
                  <th className="p-2 text-left w-24">{language === "hi" ? "स्थिति" : "Status"}</th>
                  <th className="p-2 text-left">{language === "hi" ? "दस्तावेज़ व विवरण" : "Document Name & Requirements"}</th>
                  <th className="p-2 text-left w-32">{language === "hi" ? "आवश्यक प्रारूप" : "Format Needed"}</th>
                  <th className="p-2 text-left w-48">{language === "hi" ? "मान्य विकल्प" : "Acceptable Alternatives"}</th>
                </tr>
              </thead>
              <tbody>
                {checklist.items.map((item, idx) => {
                  const status = readinessMap[item.id] || "NEED_TO_OBTAIN";
                  const statusLabel =
                    status === "HAVE_IT"
                      ? language === "hi"
                        ? "[ ✓ ] तैयार है"
                        : "[ ✓ ] Prepared"
                      : status === "NOT_APPLICABLE"
                      ? language === "hi"
                        ? "[ — ] लागू नहीं"
                        : "[ — ] N/A"
                      : language === "hi"
                      ? "[   ] प्राप्त करना है"
                      : "[   ] Need to Obtain";

                  return (
                    <tr key={idx} className="border-b border-gray-200 break-inside-avoid">
                      <td className="p-2 font-mono font-bold align-top">{statusLabel}</td>
                      <td className="p-2 align-top space-y-1">
                        <span className="font-bold text-black block">
                          {language === "hi" ? item.nameHi : item.nameEn}
                        </span>
                        <p className="text-[11px] text-gray-600">
                          {language === "hi" ? item.descriptionHi : item.descriptionEn}
                        </p>
                        <p className="text-[10px] text-gray-500">
                          <strong>{language === "hi" ? "कैसे प्राप्त करें:" : "How to get:"}</strong>{" "}
                          {language === "hi" ? item.howToObtainHi : item.howToObtainEn}
                        </p>
                      </td>
                      <td className="p-2 align-top text-[11px]">
                        {item.originalRequired && <div>• {language === "hi" ? "मूल प्रति" : "Original"}</div>}
                        {item.photocopyRequired && <div>• {language === "hi" ? "फोटोकॉपी" : "Photocopy"}</div>}
                        {item.selfAttestationRequired && <div>• {language === "hi" ? "स्व-प्रमाणित" : "Self-Attested"}</div>}
                        {!item.originalRequired && !item.photocopyRequired && (
                          <div>• {language === "hi" ? "डिजिटल / ऑनलाइन" : "Digital / Online"}</div>
                        )}
                      </td>
                      <td className="p-2 align-top text-[10px] text-gray-600">
                        {(language === "hi" ? item.alternativesHi : item.alternativesEn).join(", ") ||
                          (language === "hi" ? "कोई नहीं" : "None")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="border border-gray-300 rounded-lg p-3 bg-gray-50 space-y-1.5 text-xs">
            <h4 className="font-bold text-black">
              {language === "hi" ? "महत्वपूर्ण सावधानियां और निर्देश:" : "Important Precautions & Instructions:"}
            </h4>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              {(language === "hi" ? checklist.tipsHi : checklist.tipsEn).map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-gray-300 text-[10px] text-gray-600 flex justify-between gap-4">
            <p>
              {language === "hi" ? "आधिकारिक पोर्टल पर आवेदन करें: " : "Apply at official portal: "}
              <strong>{checklist.officialPortalUrl}</strong>
            </p>
            <p>
              {language === "hi"
                ? "दस्तावेज़ गाइड भारत एक स्वतंत्र शैक्षिक मार्गदर्शन सेवा है, सरकारी पोर्टल नहीं।"
                : "DocumentGuide India is an independent educational service. Not an official government portal."}
            </p>
          </div>
        </div>
      )}

      {/* =========================================================================
          SCREEN INTERACTIVE CHECKLIST VIEW
          ========================================================================= */}
      <div className="print:hidden space-y-6">
        {/* Questionnaire Modal / Inline Wizard when customizing answers */}
        {isEditingQuestions && questions.length > 0 && (
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl space-y-5 border border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  {language === "hi" ? "चेकलिस्ट कस्टमाइज़ करें" : "Personalize Your Checklist"}
                </span>
                <h3 className="text-xl font-bold mt-1">
                  {language === "hi" ? currentQ?.titleHi : currentQ?.titleEn}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsEditingQuestions(false)}
                className="text-slate-400 hover:text-white p-1 rounded cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-400">
                <span>
                  {t.questionnaire.stepOf} {currentStep + 1} of {questions.length}
                </span>
                <span>{Math.round(((currentStep + 1) / questions.length) * 100)}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all duration-300 rounded-full"
                  style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 gap-2.5 pt-2">
              {currentQ?.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOption(currentQ.id, opt.id)}
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    answers[currentQ.id] === opt.id
                      ? "border-amber-400 bg-slate-800 text-white"
                      : "border-slate-700 bg-slate-800/60 hover:bg-slate-800 text-slate-200"
                  }`}
                >
                  <div className="space-y-0.5">
                    <span className="font-bold text-sm block">
                      {language === "hi" ? opt.labelHi : opt.labelEn}
                    </span>
                    {(opt.descriptionEn || opt.descriptionHi) && (
                      <p className="text-xs text-slate-400">
                        {language === "hi" ? opt.descriptionHi : opt.descriptionEn}
                      </p>
                    )}
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center pt-2 text-xs">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  if (currentStep > 0) setCurrentStep((p) => p - 1);
                  else setIsEditingQuestions(false);
                }}
                className="text-slate-300 hover:text-white cursor-pointer"
              >
                {t.questionnaire.back}
              </Button>
              <span className="text-slate-400 text-xs">
                {language === "hi" ? "विकल्प चुनते ही स्वतः अगला प्रश्न आएगा" : "Selecting an option auto-advances"}
              </span>
            </div>
          </div>
        )}

        {/* Main Checklist Card & Readiness Tracker */}
        {checklist && (
          <div className="bg-white border-2 border-slate-200 rounded-2xl shadow-xs overflow-hidden">
            {/* Header Banner */}
            <div className="bg-slate-900 text-white p-5 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                      {t.questionnaire.checklistTitle}
                    </span>
                    <span className="text-xs bg-slate-800 text-emerald-400 border border-slate-700 px-2 py-0.5 rounded flex items-center gap-1">
                      <Save className="w-3 h-3" />
                      <span>{saveStatus || (language === "hi" ? "गेस्ट मोड सुरक्षित" : "Guest Mode Active")}</span>
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white mt-1">
                    {language === "hi" ? checklist.scenarioTitleHi : checklist.scenarioTitleEn}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {questions.length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setCurrentStep(0);
                        setIsEditingQuestions(true);
                      }}
                      className="text-xs bg-slate-800 hover:bg-slate-700 text-white border-slate-700 cursor-pointer"
                    >
                      <span>{language === "hi" ? "परिदृश्य बदलें" : "Customize Scenario"}</span>
                    </Button>
                  )}
                </div>
              </div>

              {/* Snapshot Info Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-3 text-xs text-slate-300">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 font-semibold text-white">
                    <IndianRupee className="w-3.5 h-3.5 text-amber-400" />
                    <span>
                      {checklist.feeDisplayEn
                        ? language === "hi"
                          ? checklist.feeDisplayHi || checklist.feeDisplayEn
                          : checklist.feeDisplayEn
                        : checklist.governmentFee === 0
                        ? t.servicesPage.free
                        : `₹${checklist.governmentFee}`}
                    </span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{language === "hi" ? checklist.expectedTimelineHi : checklist.expectedTimelineEn}</span>
                  </span>
                </div>

                <div className="text-[11px] text-slate-400">
                  {language === "hi" ? "निजी गेस्ट मोड • कोई पंजीकरण आवश्यक नहीं" : "Private Guest Mode • No login required"}
                </div>
              </div>
            </div>

            {/* Document Readiness Progress Bar */}
            <div className="p-5 sm:p-6 bg-slate-50 border-b border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{t.questionnaire.readinessProgress}</span>
                </span>
                <span className="font-bold text-slate-900">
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

              <p className="text-[11px] text-slate-500">
                {percentageReady === 100
                  ? language === "hi"
                    ? "🎉 बहुत बढ़िया! आपके पास सभी आवश्यक दस्तावेज़ तैयार हैं।"
                    : "🎉 Excellent! You have prepared all required documents."
                  : language === "hi"
                  ? "प्रत्येक दस्तावेज़ की तैयारी स्थिति को नीचे चिह्नित करें।"
                  : "Mark each document below to verify your application readiness."}
              </p>
            </div>

            {/* Document List */}
            <div className="p-5 sm:p-6 space-y-3">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {t.questionnaire.requiredDocs} ({checklist.items.length})
              </h4>

              <div className="space-y-3">
                {checklist.items.map((item) => {
                  const status = readinessMap[item.id] || "NEED_TO_OBTAIN";
                  const isReady = status === "HAVE_IT";
                  const isNA = status === "NOT_APPLICABLE";

                  return (
                    <div
                      key={item.id}
                      className={`p-4 rounded-xl border-2 transition-all space-y-3 ${
                        isReady
                          ? "bg-emerald-50/50 border-emerald-300"
                          : isNA
                          ? "bg-slate-50 border-slate-200 opacity-70"
                          : "bg-white border-slate-200"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-slate-950 text-sm sm:text-base">
                              {language === "hi" ? item.nameHi : item.nameEn}
                            </span>
                            {item.originalRequired && (
                              <span className="text-[10px] font-semibold bg-red-50 text-red-700 border border-red-200 px-1.5 py-0.5 rounded">
                                {language === "hi" ? "मूल प्रति आवश्यक" : "Original Required"}
                              </span>
                            )}
                            {item.photocopyRequired && (
                              <span className="text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200 px-1.5 py-0.5 rounded">
                                {language === "hi" ? "फोटोकॉपी" : "Photocopy"}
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

                          <div className="text-[11px] text-slate-500 pt-0.5">
                            <strong className="text-slate-700">
                              {language === "hi" ? "प्राप्त करने का तरीका: " : "How to obtain: "}
                            </strong>
                            <span>{language === "hi" ? item.howToObtainHi : item.howToObtainEn}</span>
                          </div>
                        </div>

                        {/* Status Badges */}
                        <div className="shrink-0 flex items-center gap-1.5">
                          {isReady && (
                            <span className="text-xs font-bold text-emerald-700 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                              <Check className="w-3.5 h-3.5" />
                              <span>{language === "hi" ? "तैयार है" : "Ready"}</span>
                            </span>
                          )}
                          {isNA && (
                            <span className="text-xs font-medium text-slate-600 bg-slate-200 px-2 py-0.5 rounded-full">
                              {language === "hi" ? "लागू नहीं" : "Not Applicable"}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Interactive Readiness Buttons & Prerequisite Trigger */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setDocStatus(item.id, isReady ? "NEED_TO_OBTAIN" : "HAVE_IT")}
                            className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                              isReady
                                ? "bg-emerald-700 text-white shadow-xs"
                                : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{t.questionnaire.haveIt}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setDocStatus(item.id, "NEED_TO_OBTAIN")}
                            className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                              status === "NEED_TO_OBTAIN" && !isReady
                                ? "bg-amber-100 text-amber-900 font-semibold border border-amber-300"
                                : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                            }`}
                          >
                            <span>{t.questionnaire.needToObtain}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setDocStatus(item.id, isNA ? "NEED_TO_OBTAIN" : "NOT_APPLICABLE")}
                            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                              isNA
                                ? "bg-slate-300 text-slate-900 font-semibold"
                                : "text-slate-500 hover:bg-slate-100"
                            }`}
                          >
                            <span>{language === "hi" ? "लागू नहीं" : "N/A"}</span>
                          </button>
                        </div>

                        {/* "I don't have this document" Drawer Trigger */}
                        <button
                          type="button"
                          onClick={() => setActiveMissingDoc(item)}
                          className="text-xs text-blue-700 hover:text-blue-900 font-semibold underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
                          <span>{t.questionnaire.dontHaveItBtn}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Pre-Application Precautions Box */}
            <div className="mx-5 sm:mx-6 mb-5 bg-amber-50/80 border border-amber-200 rounded-xl p-4 text-xs space-y-1.5">
              <span className="font-bold text-amber-950 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-600" />
                <span>{t.questionnaire.preparationTips}</span>
              </span>
              <ul className="list-disc list-inside space-y-1 text-amber-900">
                {(language === "hi" ? checklist.tipsHi : checklist.tipsEn).map((tip, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Toolbar (Print, Copy, Reset, Go to Portal) */}
            <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePrint}
                  className="gap-1.5 text-xs text-slate-700 bg-white cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{t.questionnaire.printChecklist}</span>
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopySummary}
                  className="gap-1.5 text-xs text-slate-700 bg-white cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-semibold">
                        {language === "hi" ? "कॉपी हो गया!" : "Copied!"}
                      </span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{language === "hi" ? "सारांश कॉपी करें" : "Copy Summary"}</span>
                    </>
                  )}
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleReset}
                  className="gap-1.5 text-xs text-slate-500 hover:text-red-700 cursor-pointer"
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
                <Button className="w-full sm:w-auto gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs cursor-pointer shadow-xs">
                  <span>{t.questionnaire.proceedToOfficialPortal}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Button>
              </a>
            </div>
          </div>
        )}

        {/* Missing Document Guidance & Dependency Chain Modal */}
        {activeMissingDoc && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 overflow-y-auto"
            role="dialog"
            aria-labelledby="missing-doc-title"
          >
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-300 p-6 space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    {language === "hi" ? "लापता दस्तावेज़ समाधान" : "Missing Document Resolution"}
                  </span>
                  <h3 id="missing-doc-title" className="text-lg font-bold text-slate-950 mt-1">
                    {language === "hi" ? activeMissingDoc.nameHi : activeMissingDoc.nameEn}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveMissingDoc(null)}
                  className="p-1 rounded-md text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Reusable Document Dependency Chain Component */}
              <DocumentDependencyChain
                serviceSlug={serviceId}
                targetDocId={activeMissingDoc.docId}
                targetDocName={activeMissingDoc.nameEn}
                originServiceSlug={serviceId}
                originServiceName={serviceName}
                onNavigateToService={(slug) => {
                  setActiveMissingDoc(null);
                  if (onNavigateToService) onNavigateToService(slug);
                }}
                onClose={() => setActiveMissingDoc(null)}
              />

              <div className="pt-2 border-t border-slate-100">
                <Button
                  onClick={() => setActiveMissingDoc(null)}
                  className="w-full text-xs font-semibold cursor-pointer"
                >
                  {t.questionnaire.closeAlternative}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
