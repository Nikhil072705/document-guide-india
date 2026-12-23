"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ArrowRight,
  ShieldCheck,
  FileCheck2,
  ListFilter,
  CheckCircle,
  Sparkles,
  AlertTriangle,
  Building2,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { TrustBadge } from "@/components/ui/trust-badge";
import { MVP_SERVICES } from "@/lib/sample-services";
import { useLanguage } from "@/context/language-context";
import { QuestionnaireModal } from "@/components/questionnaire/questionnaire-modal";

export default function HomePage() {
  const router = useRouter();
  const { language, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeQuestionnaireServiceId, setActiveQuestionnaireServiceId] = useState<string | null>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/services?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push("/services");
    }
  };

  const popularServices = MVP_SERVICES.slice(0, 6);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Questionnaire Modal Integration */}
      <QuestionnaireModal
        serviceId={activeQuestionnaireServiceId}
        onClose={() => setActiveQuestionnaireServiceId(null)}
      />

      {/* Hero Section */}
      <div className={activeQuestionnaireServiceId ? "print:hidden" : ""}>
      <section className="relative bg-gradient-to-b from-slate-100/80 via-white to-slate-50 border-b border-slate-200/80 pt-16 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 text-white text-xs font-semibold shadow-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-tight">
            {t.hero.headlinePart1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 via-indigo-900 to-amber-700">
              {t.hero.headlineHighlight}
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed">
            {t.hero.subtitle}
          </p>

          {/* Search Bar Form */}
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-2xl mx-auto pt-2"
            role="search"
            aria-label="Service Search"
          >
            <div className="relative flex items-center bg-white rounded-2xl shadow-lg border-2 border-slate-300 focus-within:border-slate-900 transition-all p-1.5">
              <Search className="w-5 h-5 text-slate-400 ml-3.5 shrink-0" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.hero.searchPlaceholder}
                className="w-full px-3 py-3 text-slate-900 placeholder-slate-400 text-base bg-transparent focus:outline-none"
                aria-label="Search government services"
              />
              <Button type="submit" size="lg" className="rounded-xl px-5 sm:px-7 shrink-0 cursor-pointer">
                <span>{t.hero.searchButton}</span>
              </Button>
            </div>
          </form>

          {/* Popular Quick Suggestions */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-700">
            <span className="font-medium text-slate-800">{t.hero.popularLabel}</span>
            {["PAN Card", "Passport", "Driving Licence", "Aadhaar Update", "Voter ID", "Income Certificate"].map(
              (term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => router.push(`/services?q=${encodeURIComponent(term)}`)}
                  className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 px-3 py-1 rounded-full font-medium transition-colors cursor-pointer"
                >
                  {term}
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* Popular Services Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              {language === "hi" ? "लोकप्रिय सरकारी सेवाएं" : "Popular Government Services"}
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              {language === "hi"
                ? "अपनी स्थिति के अनुसार व्यक्तिगत दस्तावेज़ चेकलिस्ट शुरू करने के लिए कोई सेवा चुनें।"
                : "Select a service to start your personalized document checklist."}
            </p>
          </div>
          <Link href="/services">
            <Button variant="outline" className="gap-2">
              <span>{language === "hi" ? "सभी 10 सेवाएं देखें" : "View All 10 Services"}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularServices.map((service) => (
            <Card
              key={service.id}
              className="flex flex-col justify-between hover:shadow-md transition-shadow border-slate-200"
            >
              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    {service.scope} Scope
                  </span>
                  <TrustBadge status={service.verificationStatus} lastVerifiedAt={service.lastVerifiedAt} />
                </div>
                <Link href={`/services/${service.slug}`} className="hover:underline group">
                  <CardTitle className="text-xl font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
                    {service.name}
                  </CardTitle>
                </Link>
                <CardDescription className="line-clamp-2">
                  {service.shortDescription}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3 pt-0">
                <div className="text-xs text-slate-700 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{service.authority}</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-xs space-y-1">
                  <div className="flex justify-between gap-2 text-slate-700">
                    <span className="shrink-0">{t.servicesPage.govtFee}</span>
                    <span className="font-semibold text-slate-900 text-right truncate max-w-[180px]" title={language === "hi" ? service.fees.feeDisplayHi : service.fees.feeDisplayEn}>
                      {service.fees.feeDisplayEn
                        ? language === "hi"
                          ? service.fees.feeDisplayHi || service.fees.feeDisplayEn
                          : service.fees.feeDisplayEn
                        : service.fees.governmentFee === 0
                        ? t.servicesPage.free
                        : `₹${service.fees.governmentFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span>{t.servicesPage.expectedTimeline}</span>
                    <span className="font-medium text-slate-900 truncate max-w-[180px]">
                      {service.processingTimeNote.split(".")[0]}
                    </span>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                <Button
                  variant="default"
                  onClick={() => setActiveQuestionnaireServiceId(service.id)}
                  className="w-full justify-between cursor-pointer"
                >
                  <span>{t.servicesPage.startQuestionnaire}</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works Section (5-Step Process) */}
      <section id="how-it-works" className="bg-white border-y border-slate-200 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              {language === "hi" ? "दस्तावेज़ गाइड कैसे काम करता है" : "How DocumentGuide Works"}
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              {language === "hi"
                ? "हम स्थिर और भ्रामक पीडीएफ सूचियों को आपकी विशिष्ट स्थिति के अनुसार सरल, व्यक्तिगत मार्गदर्शन से बदलते हैं।"
                : "We replace static, confusing PDF lists with intelligent, step-by-step guidance tailored to your specific case."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {[
              {
                step: "01",
                titleEn: "Choose Service",
                titleHi: "सेवा चुनें",
                descEn: "Search curated central & state government guidance.",
                descHi: "संकलित केंद्रीय और राज्य सरकारी सेवा मार्गदर्शन में से चुनें।",
                icon: Search,
              },
              {
                step: "02",
                titleEn: "Answer Questions",
                titleHi: "सरल प्रश्न",
                descEn: "Tell us your scenario (e.g. New vs Reprint, Physical vs e-PAN).",
                descHi: "अपनी स्थिति बताएं (जैसे नया या सुधार, भौतिक या ई-पैन)।",
                icon: ListFilter,
              },
              {
                step: "03",
                titleEn: "Personalized List",
                titleHi: "व्यक्तिगत चेकलिस्ट",
                descEn: "Review applicable documents, photo rules, and original/copy needs.",
                descHi: "अपनी स्थिति के अनुसार लागू दस्तावेज़, फोटो नियम और मूल/फोटोकॉपी आवश्यकताएं देखें।",
                icon: FileCheck2,
              },
              {
                step: "04",
                titleEn: "Track Readiness",
                titleHi: "तैयारी ट्रैक करें",
                descEn: "Mark what you have, and find how to obtain missing items.",
                descHi: "जो दस्तावेज़ हैं उन्हें चिह्नित करें, और छूटे हुए दस्तावेज़ पाने के तरीके जानें।",
                icon: CheckCircle,
              },
              {
                step: "05",
                titleEn: "Apply Officially",
                titleHi: "आधिकारिक आवेदन",
                descEn: "Proceed directly to the official government portal with confidence.",
                descHi: "पूरी तैयारी के साथ सीधे आधिकारिक सरकारी पोर्टल पर जाएं।",
                icon: ExternalLink,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:border-slate-300 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-400">{item.step}</span>
                      <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center">
                        <Icon className="w-4 h-4 text-amber-400" />
                      </div>
                    </div>
                    <h3 className="font-semibold text-slate-900 text-base">
                      {language === "hi" ? item.titleHi : item.titleEn}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {language === "hi" ? item.descHi : item.descEn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why DocumentGuide Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
            {language === "hi" ? "भारतीय नागरिक हम पर क्यों भरोसा करते हैं" : "Why Indian Citizens Rely on Us"}
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            {language === "hi"
              ? "कोई विज्ञापन नहीं, सर्वर पर कोई पहचान दस्तावेज़ संग्रहण नहीं। केवल स्पष्ट, स्रोत-आधारित नागरिक मार्गदर्शन।"
              : "No advertisements, no server-side identity storage. Clear, source-linked civic guidance."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center border border-emerald-200">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">
              {language === "hi" ? "व्यक्तिगत, न कि स्थिर सूची" : "Personalized, Not Static"}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {language === "hi"
                ? "नियम उम्र, नवीनीकरण या पते के अनुसार बदलते हैं। हमारी प्रश्नावली केवल वही दिखाती है जो आपकी स्थिति पर लागू होता है।"
                : "Rules vary if you are a minor, renewing, or changing address. Our questionnaire surfaces applicable guidance for your case."}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-800 flex items-center justify-center border border-blue-200">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">
              {language === "hi" ? "आधिकारिक पोर्टलों से संकलित" : "Curated from Official Portals"}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {language === "hi"
                ? "शुल्क, दस्तावेज़ और समय-सीमा आधिकारिक सरकारी पोर्टलों व अधिसूचनाओं से ली जाती हैं; राज्य/स्थानीय अंतर स्पष्ट रूप से चिह्नित हैं।"
                : "Fees, document rules, and indicative timelines are linked to official portals and notifications, with state variations clearly flagged."}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-800 flex items-center justify-center border border-amber-200">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">
              {language === "hi" ? "न्यूनतम-डेटा गोपनीयता डिज़ाइन" : "Minimal-Data Privacy Design"}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {language === "hi"
                ? "हम आधार/पैन नंबर, ओटीपी, पासवर्ड या डिजिलॉकर पिन नहीं मांगते। चेकलिस्ट प्रगति केवल आपके डिवाइस के ब्राउज़र में सहेजी जाती है।"
                : "We never ask for Aadhaar/PAN numbers, OTPs, passwords, or DigiLocker PINs. Checklist state stays locally on your device."}
            </p>
          </div>
        </div>
      </section>

      {/* GuideBot AI Assistant Callout */}
      <section className="bg-slate-900 text-white py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 bg-slate-800 text-amber-400 px-3 py-1 rounded-full text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === "hi" ? "गाइडबॉट एआई सहायक • लाइव उपलब्ध" : "GuideBot AI Assistant • Live Now"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {language === "hi" ? "क्या आप अपनी स्थिति के बारे में सुनिश्चित नहीं हैं?" : "Unsure what applies in your situation?"}
            </h2>
            <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
              {language === "hi"
                ? "नीचे दाईं ओर स्थित गाइडबॉट एआई बटन पर क्लिक करें — यह सत्यापित सरकारी पोर्टल नियमों के आधार पर शुल्क, समय-सीमा और दस्तावेज़ों की जानकारी देता है।"
                : "Click the GuideBot AI button in the bottom-right corner for instant guidance strictly grounded in verified government portal rules — with direct source citations."}
            </p>
          </div>
          <Link href="/services">
            <Button size="lg" className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-6 shrink-0 cursor-pointer">
              {language === "hi" ? "सत्यापित सेवाएं देखें" : "Explore Verified Services Now"}
            </Button>
          </Link>
        </div>
      </section>
      </div>
    </div>
  );
}
