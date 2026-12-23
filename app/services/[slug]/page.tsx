"use client";

import React, { useState, Suspense } from "react";
import { useParams, useSearchParams, notFound } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  Building2,
  ExternalLink,
  Clock,
  IndianRupee,
  AlertTriangle,
  ChevronRight,
  FileCheck2,
  HelpCircle,
  ArrowRight,
  RotateCcw,
  Layers,
  MapPin,
  CheckCircle2,
  FileText,
  Sparkles,
} from "lucide-react";
import { MVP_SERVICES } from "@/lib/sample-services";
import { TrustBadge } from "@/components/ui/trust-badge";
import { SourceBadge } from "@/components/ui/source-badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { QuestionnaireModal } from "@/components/questionnaire/questionnaire-modal";
import { InteractiveChecklist } from "@/components/checklist/interactive-checklist";
import { DocumentDependencyChain } from "@/components/dependencies/document-dependency-chain";

function ServiceDetailInner() {
  const params = useParams();
  const searchParams = useSearchParams();
  const slug = params?.slug as string;
  const { language, t } = useLanguage();

  const [isQuestionnaireModalOpen, setIsQuestionnaireModalOpen] = useState(false);

  // Return to origin service if navigated from dependency chain
  const returnTo = searchParams.get("returnTo");
  const originDoc = searchParams.get("originDoc");

  const service = MVP_SERVICES.find((s) => s.slug === slug);
  const originService = returnTo ? MVP_SERVICES.find((s) => s.slug === returnTo) : null;

  if (!service) {
    notFound();
  }

  const scrollToSection = (elementId: string) => {
    if (typeof document !== "undefined") {
      const el = document.getElementById(elementId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10 print:p-0 print:m-0 print:max-w-none print:space-y-0">
      {/* Questionnaire Modal (Available for full-screen / quick-launch) */}
      {isQuestionnaireModalOpen && (
        <QuestionnaireModal
          serviceId={service.id}
          onClose={() => setIsQuestionnaireModalOpen(false)}
          hidePrintView
        />
      )}

      {/* Return to origin banner when navigated via Document Dependency Chain */}
      {originService && (
        <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-xs animate-in fade-in duration-300 print:hidden">
          <div className="flex items-center gap-2.5 text-blue-950">
            <RotateCcw className="w-4 h-4 text-blue-700 shrink-0" />
            <span>
              {language === "hi" ? "आप" : "You were exploring prerequisite requirements for"}{" "}
              <strong className="font-bold underline">{originService.name}</strong>
              {originDoc ? ` (${language === "hi" ? "लापता दस्तावेज़" : "Missing Document"}: ${originDoc})` : ""}.
            </span>
          </div>
          <Link
            href={`/services/${originService.slug}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs transition-colors shrink-0"
          >
            <span>{language === "hi" ? `← ${originService.name} चेकलिस्ट पर लौटें` : `← Return to ${originService.name}`}</span>
          </Link>
        </div>
      )}

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 print:hidden">
        <Link href="/" className="hover:text-slate-900 transition-colors">
          {t.nav.home}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/services" className="hover:text-slate-900 transition-colors">
          {t.nav.services}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 font-semibold truncate">{service.name}</span>
      </nav>

      {/* Service Header Card */}
      <header className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-5 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded border border-slate-200">
              {service.scope} Jurisdiction
            </span>
            <span className="text-xs text-slate-600 font-medium capitalize">
              {service.category}
            </span>
          </div>

          <TrustBadge status={service.verificationStatus} lastVerifiedAt={service.lastVerifiedAt} />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            {service.name}
          </h1>
          <p className="text-base text-slate-700 leading-relaxed max-w-3xl">
            {service.detailedDescription}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-600 pt-1">
          <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="font-medium text-slate-900">{service.authority}</span>
        </div>

        {/* Primary CTA Bar */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              onClick={() => scrollToSection("interactive-checklist-section")}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold gap-2 cursor-pointer shadow-md"
            >
              <FileCheck2 className="w-4 h-4 text-amber-400" />
              <span>{language === "hi" ? "इंटरैक्टिव चेकलिस्ट देखें" : "View Interactive Checklist"}</span>
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => setIsQuestionnaireModalOpen(true)}
              className="gap-2 text-slate-700 hover:text-slate-900 border-slate-300 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>{t.servicesPage.startQuestionnaire}</span>
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={service.officialServiceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-800 hover:text-blue-900 font-semibold inline-flex items-center gap-1.5"
            >
              <span>{t.servicesPage.officialPortal}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Snapshot Grid (Fees, Timeline, Delivery) */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 print:hidden" aria-label="Service Overview">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-1">
          <span className="text-slate-500 text-xs flex items-center gap-1.5 font-medium">
            <IndianRupee className="w-3.5 h-3.5 text-slate-400" />
            {language === "hi" ? "आधिकारिक सरकारी शुल्क" : "Official Government Fee"}
          </span>
          <span className={service.fees.feeDisplayEn ? "text-sm sm:text-base font-bold text-slate-950 block leading-snug" : "text-2xl font-bold text-slate-950 block"}>
            {service.fees.feeDisplayEn
              ? language === "hi"
                ? service.fees.feeDisplayHi || service.fees.feeDisplayEn
                : service.fees.feeDisplayEn
              : service.fees.governmentFee === 0
              ? t.servicesPage.free
              : `₹${service.fees.governmentFee}`}
          </span>
          {service.fees.additionalChargesNote && (
            <p className="text-[11px] text-slate-500">{service.fees.additionalChargesNote}</p>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-1">
          <span className="text-slate-500 text-xs flex items-center gap-1.5 font-medium">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            {language === "hi" ? "अनुमानित समय-सीमा" : "Expected Timeline"}
          </span>
          <span className="text-base font-bold text-slate-950 block">
            {service.processingTimeNote.split(".")[0]}
          </span>
          <p className="text-[11px] text-slate-500">
            {language === "hi" ? "विभागीय सत्यापन के अधीन" : "Subject to departmental verification"}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-1">
          <span className="text-slate-500 text-xs flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            {language === "hi" ? "वितरण माध्यम" : "Delivery Method"}
          </span>
          <span className="text-sm font-semibold text-slate-900 block">
            {service.deliveryMethod}
          </span>
          <p className="text-[11px] text-slate-500">
            {service.trackingAvailable
              ? language === "hi"
                ? "ऑनलाइन ट्रैकिंग उपलब्ध"
                : "Online tracking available"
              : language === "hi"
              ? "काउंटर से प्राप्ति"
              : "Counter collection"}
          </p>
        </div>
      </section>

      {/* Channel & GST Fee Breakdown Schedule (when multiple channels/modes exist) */}
      {service.fees.feeBreakdown && service.fees.feeBreakdown.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-3 print:hidden" aria-label="Fee Breakdown Schedule">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-950 flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-slate-700" />
                <span>
                  {language === "hi"
                    ? "आधिकारिक शुल्क तालिका (चैनल, मोड व GST अनुसार)"
                    : "Official Fee Breakdown by Channel, Mode & GST"}
                </span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">{service.fees.paymentMethod}</p>
            </div>
            <span className="text-[11px] text-slate-500 shrink-0">
              {language === "hi" ? "अंतिम सत्यापन: " : "Fee verified: "}
              {service.fees.lastVerifiedAt.split("T")[0]}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                  <th className="py-2.5 px-3 font-semibold">{language === "hi" ? "आवेदन चैनल / श्रेणी" : "Channel & Address"}</th>
                  <th className="py-2.5 px-3 font-semibold">{language === "hi" ? "आवेदन प्रकार व पात्रता" : "Mode & Eligibility"}</th>
                  <th className="py-2.5 px-3 font-semibold">{language === "hi" ? "प्रोसेसिंग व GST" : "Processing & GST"}</th>
                  <th className="py-2.5 px-3 font-semibold">{language === "hi" ? "कुल देय शुल्क" : "Total Fee"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {service.fees.feeBreakdown.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-50/60">
                    <td className="py-2.5 px-3 font-semibold text-slate-900 align-top">
                      {language === "hi" ? row.channelHi : row.channelEn}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700 align-top">
                      {language === "hi" ? row.modeHi : row.modeEn}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 align-top">
                      {(language === "hi" ? row.gstNoteHi : row.gstNoteEn) || "—"}
                    </td>
                    <td className="py-2.5 px-3 font-bold text-slate-950 align-top whitespace-nowrap">
                      {language === "hi" ? row.totalFeeHi : row.totalFeeEn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* State / Local Jurisdiction Variation Notice */}
      {(service.scope === "STATE" || service.scope === "CONCURRENT") && (
        <section className="bg-amber-50/80 border border-amber-200 rounded-xl p-4 text-xs text-amber-950 flex items-start gap-3 print:hidden">
          <MapPin className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold block">
              {language === "hi"
                ? "राज्य व स्थानीय निकाय भिन्नता सूचना (पुष्टि आवश्यक)"
                : "State & Local Authority Variation Notice (Verify Locally)"}
            </span>
            <p className="text-amber-900 leading-relaxed">
              {language === "hi"
                ? "यह सेवा राज्य सरकार / स्थानीय आरटीओ / नगर निकाय द्वारा संचालित है। सटीक पोर्टल URL, स्टाम्प शुल्क, विलंब शुल्क और प्रक्रिया समय आपके राज्य या जिले के अनुसार भिन्न हो सकते हैं — आवेदन से पहले आधिकारिक पोर्टल पर अंतिम पुष्टि अवश्य करें।"
                : "This service is administered by state or local municipal/RTO authorities. Exact portal links, court/stamp charges, late fees, and processing timelines vary by state and district—confirm final local rules on your state portal before applying."}
            </p>
          </div>
        </section>
      )}

      {/* Required Documents Section */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-xs space-y-4 print:hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              {language === "hi" ? "दस्तावेज़ अवलोकन" : "Document Overview"}
            </span>
            <h2 className="text-xl font-bold text-slate-950 flex items-center gap-2 mt-0.5">
              <FileText className="w-5 h-5 text-slate-700" />
              <span>{language === "hi" ? "आवेदन हेतु आवश्यक दस्तावेज़" : "Required Documents at a Glance"}</span>
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            {language === "hi" ? "सत्यापित आधिकारिक सूची" : "Curated from Official Gazette Guidelines"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          {service.requirementsSummary.map((req, idx) => (
            <div
              key={idx}
              className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-3 hover:border-slate-300 transition-colors"
            >
              <div className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                {idx + 1}
              </div>
              <div className="space-y-0.5">
                <span className="font-semibold text-slate-900 text-sm block">
                  {req}
                </span>
                <span className="text-[11px] text-slate-500">
                  {language === "hi"
                    ? "मूल प्रति + 2 स्व-प्रमाणित फोटोकॉपी आवश्यक"
                    : "Original + self-attested photocopies recommended"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURE A & C: EMBEDDED INTERACTIVE CHECKLIST */}
      <section id="interactive-checklist-section" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 print:hidden">
          <div>
            <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200 uppercase tracking-wider">
              {language === "hi" ? "इंटरैक्टिव टूल" : "Interactive Citizen Tool"}
            </span>
            <h2 className="text-2xl font-black text-slate-950 mt-1 flex items-center gap-2">
              <FileCheck2 className="w-6 h-6 text-emerald-600" />
              <span>{language === "hi" ? "व्यक्तिगत दस्तावेज़ चेकलिस्ट व तैयारी ट्रैकर" : "Personalized Checklist & Readiness Tracker"}</span>
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            {language === "hi" ? "ऑटो-सेव समर्थित • पीडीएफ प्रिंट तैयार" : "Auto-saves locally in guest mode • PDF/Print ready"}
          </p>
        </div>

        {/* Embedded Interactive Checklist Component */}
        <InteractiveChecklist
          serviceId={service.id}
          serviceName={service.name}
          officialPortalUrl={service.officialServiceUrl}
          governmentFee={service.fees.governmentFee}
        />
      </section>

      {/* FEATURE B: DOCUMENT DEPENDENCY CHAIN EXPLORER */}
      <section className="bg-blue-50/60 border-2 border-blue-200 rounded-2xl p-6 sm:p-7 shadow-xs space-y-4 print:hidden">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold text-blue-900 bg-blue-100 px-2 py-0.5 rounded uppercase tracking-wider">
              {language === "hi" ? "दस्तावेज़ निर्भरता समाधान" : "Document Dependency Chain"}
            </span>
            <h2 className="text-xl font-bold text-blue-950 mt-1">
              {language === "hi"
                ? "क्या आपके पास इनमें से कोई दस्तावेज़ नहीं है?"
                : "Missing a Required Document for this Service?"}
            </h2>
            <p className="text-xs text-blue-900 leading-relaxed mt-1 max-w-3xl">
              {language === "hi"
                ? "चिंता न करें। भारतीय सरकारी नियमों के तहत यदि आपके पास कोई विशिष्ट दस्तावेज़ नहीं है, तो आप पूर्व-अपेक्षित सरकारी सेवाओं के माध्यम से उसे प्राप्त कर सकते हैं या कानूनी विकल्पों का उपयोग कर सकते हैं।"
                : "Don't worry if you lack an exact document. Our multi-level dependency engine resolves which government services can issue or update prerequisite paperwork."}
            </p>
          </div>
          <HelpCircle className="w-6 h-6 text-blue-700 shrink-0" />
        </div>

        {/* Reusable Document Dependency Chain Component */}
        <DocumentDependencyChain
          serviceSlug={service.id}
          originServiceSlug={returnTo || undefined}
          originServiceName={originService?.name}
        />
      </section>

      {/* Step-by-Step Application Process */}
      {service.processSteps && service.processSteps.length > 0 && (
        <section className="space-y-4 print:hidden">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-950 flex items-center gap-2">
              <Layers className="w-5 h-5 text-slate-700" />
              <span>{language === "hi" ? "चरण-दर-चरण आवेदन प्रक्रिया" : "Step-by-Step Application Process"}</span>
            </h2>
            <span className="text-xs text-slate-500">
              {language === "hi" ? "आधिकारिक प्रक्रिया" : "Official procedure"}
            </span>
          </div>

          <div className="space-y-3">
            {service.processSteps.map((step) => (
              <div
                key={step.stepNumber}
                className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4 shadow-xs"
              >
                <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm shrink-0">
                  {step.stepNumber}
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-slate-950 text-base">{step.title}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                        {step.isOnline ? "Online Portal" : "In-Person Visit"}
                      </span>
                      {step.appointmentRequired && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                          Appointment Required
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
                  {step.estimatedTime && (
                    <span className="text-[11px] text-slate-500 block">
                      Estimated duration: {step.estimatedTime}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Eligibility Section */}
      {service.eligibility && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4 print:hidden">
          <h2 className="text-xl font-bold text-slate-950 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-slate-700" />
            <span>{language === "hi" ? "पात्रता मानदंड (कौन आवेदन कर सकता है)" : "Eligibility Criteria (Who Can Apply)"}</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700">
            <div className="border border-slate-100 bg-slate-50/70 p-3.5 rounded-lg space-y-1">
              <span className="font-semibold text-slate-900 block">Citizenship Requirement:</span>
              <span>{service.eligibility.citizenship || "Indian Citizen"}</span>
            </div>

            <div className="border border-slate-100 bg-slate-50/70 p-3.5 rounded-lg space-y-1">
              <span className="font-semibold text-slate-900 block">Age Requirement:</span>
              <span>
                {service.eligibility.minAge === 0
                  ? "All ages eligible (Minors through guardian)"
                  : `Minimum ${service.eligibility.minAge} years completed`}
              </span>
            </div>
          </div>

          {service.eligibility.conditions && (
            <ul className="text-xs text-slate-600 space-y-1.5 list-disc list-inside pt-1">
              {service.eligibility.conditions.map((cond, idx) => (
                <li key={idx} className="leading-relaxed">
                  {cond}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* Common Mistakes & Rejection Prevention */}
      <section className="bg-amber-50/70 border border-amber-200 rounded-xl p-6 space-y-3 print:hidden">
        <h2 className="text-lg font-bold text-amber-950 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-600" />
          <span>{language === "hi" ? "बचने योग्य सामान्य गलतियाँ (अस्वीकृति रोकें)" : "Top Common Mistakes to Avoid (Prevent Rejection)"}</span>
        </h2>
        <ul className="text-xs text-amber-950 space-y-2 list-disc list-inside">
          {service.commonMistakes.map((mistake, i) => (
            <li key={i} className="leading-relaxed">
              {mistake}
            </li>
          ))}
        </ul>
      </section>

      {/* Frequently Asked Questions */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="space-y-4 print:hidden">
          <h2 className="text-xl font-bold text-slate-950">
            {language === "hi" ? "अक्सर पूछे जाने वाले प्रश्न (FAQs)" : "Frequently Asked Questions"}
          </h2>
          <div className="space-y-3">
            {service.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-2"
              >
                <h3 className="font-bold text-slate-950 text-sm">
                  {language === "hi" ? faq.questionHi : faq.questionEn}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {language === "hi" ? faq.answerHi : faq.answerEn}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Official Source Provenance */}
      <section className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-xs text-slate-600 space-y-2 print:hidden">
        <div className="flex items-center justify-between">
          <span className="font-bold text-slate-900 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            {language === "hi" ? "सत्यापित सरकारी स्रोत जानकारी" : "Verified Government Source Information"}
          </span>
          <span>
            {language === "hi" ? "अंतिम सत्यापन: " : "Last Verified: "}
            {service.lastVerifiedAt.split("T")[0]}
          </span>
        </div>
        <p className="leading-relaxed">
          {language === "hi" ? (
            <>
              इस सेवा की जानकारी आधिकारिक पोर्टलों, अधिसूचनाओं और परिपत्रों से संकलित है ({" "}
              <strong className="text-slate-900">{service.authority}</strong> )। राज्य/स्थानीय नियमों व शुल्क में परिवर्तन की अंतिम पुष्टि संबंधित आधिकारिक पोर्टल पर अवश्य करें।
            </>
          ) : (
            <>
              Information for this service is curated from official government publications, statutory rules, and circulars of{" "}
              <strong className="text-slate-900">{service.authority}</strong>. Always confirm final local/state variations directly on the linked official portal before applying.
            </>
          )}
        </p>
        <div className="pt-1 flex flex-wrap gap-2">
          <SourceBadge authority={service.authority} url={service.officialServiceUrl} />
          {service.officialInformationUrl && service.officialInformationUrl !== service.officialServiceUrl && (
            <SourceBadge authority="Authorized Service Portal" url={service.officialInformationUrl} />
          )}
        </div>
        {service.sources && service.sources.length > 0 && (
          <ul className="pt-2 border-t border-slate-200 space-y-2 text-[11px] text-slate-600">
            {service.sources.map((src) => (
              <li key={src.sourceId} className="space-y-0.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={src.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-800 hover:underline font-medium"
                  >
                    {src.sourceTitle} — {src.sourceAuthority}
                  </a>
                  <span className="text-slate-500">({src.verifiedAt.split("T")[0]})</span>
                </div>
                {src.supportedInfo && (
                  <p className="text-[11px] text-slate-500">
                    {language === "hi" ? "समर्थित जानकारी: " : "Supports: "}
                    {src.supportedInfo}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default function ServiceDetailPage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-xs text-slate-500">Loading service guide...</div>}>
      <ServiceDetailInner />
    </Suspense>
  );
}
