"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Search,
  Filter,
  Building2,
  FileCheck2,
  ExternalLink,
  AlertCircle,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { MVP_SERVICES } from "@/lib/sample-services";
import { TrustBadge } from "@/components/ui/trust-badge";
import { SourceBadge } from "@/components/ui/source-badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/language-context";
import { QuestionnaireModal } from "@/components/questionnaire/questionnaire-modal";

function ServicesContent() {
  const { language, t } = useLanguage();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedScope, setSelectedScope] = useState<string>("all");
  const [selectedState, setSelectedState] = useState<string>("all");
  const [activeQuestionnaireServiceId, setActiveQuestionnaireServiceId] = useState<string | null>(null);

  const categories = [
    { id: "all", label: t.servicesPage.allServices },
    ...siteConfig.categories.map((c) => ({
      ...c,
      label:
        language === "hi"
          ? {
              identity: "पहचान व नागरिकता",
              travel: "यात्रा व पासपोर्ट",
              transport: "ड्राइविंग व परिवहन",
              certificates: "नागरिक प्रमाण पत्र",
              elections: "चुनाव व मतदान",
            }[c.id] || c.label
          : c.label,
    })),
  ];

  const filteredServices = useMemo(() => {
    return MVP_SERVICES.filter((service) => {
      // Search matching (name, description, authority, requirements, synonyms)
      const query = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !query ||
        service.name.toLowerCase().includes(query) ||
        service.shortDescription.toLowerCase().includes(query) ||
        service.detailedDescription.toLowerCase().includes(query) ||
        service.authority.toLowerCase().includes(query) ||
        service.requirementsSummary.some((r) => r.toLowerCase().includes(query)) ||
        // Synonyms handling (English & Hindi)
        (query.includes("pan") && service.id === "pan-card") ||
        (query.includes("पैन") && service.id === "pan-card") ||
        (query.includes("pass") && service.id === "passport") ||
        (query.includes("पासपोर्ट") && service.id === "passport") ||
        (query.includes("aadhaar") && service.id === "aadhaar-update") ||
        (query.includes("aadhar") && service.id === "aadhaar-update") ||
        (query.includes("आधार") && service.id === "aadhaar-update") ||
        (query.includes("dl") && service.id === "driving-licence") ||
        (query.includes("licence") && service.id === "driving-licence") ||
        (query.includes("license") && service.id === "driving-licence") ||
        ((query.includes("ड्राइविंग") || query.includes("लाइसेंस")) && service.id === "driving-licence") ||
        (query.includes("voter") && service.id === "voter-id") ||
        (query.includes("epic") && service.id === "voter-id") ||
        ((query.includes("मतदाता") || query.includes("वोटर")) && service.id === "voter-id") ||
        (query.includes("birth") && service.id === "birth-certificate") ||
        (query.includes("जन्म") && service.id === "birth-certificate") ||
        (query.includes("income") && service.id === "income-certificate") ||
        (query.includes("आय") && service.id === "income-certificate") ||
        (query.includes("domicile") && service.id === "domicile-certificate") ||
        ((query.includes("निवास") || query.includes("अधिवास")) && service.id === "domicile-certificate") ||
        (query.includes("caste") && service.id === "caste-certificate") ||
        (query.includes("जाति") && service.id === "caste-certificate") ||
        (query.includes("police") && service.id === "character-certificate") ||
        (query.includes("character") && service.id === "character-certificate") ||
        ((query.includes("चरित्र") || query.includes("पुलिस")) && service.id === "character-certificate");

      // Category matching
      const matchesCategory =
        selectedCategory === "all" || service.category === selectedCategory;

      // Scope matching
      const matchesScope =
        selectedScope === "all" || service.scope === selectedScope;

      return matchesQuery && matchesCategory && matchesScope;
    });
  }, [searchQuery, selectedCategory, selectedScope]);

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
      {/* Questionnaire Modal Integration */}
      <QuestionnaireModal
        serviceId={activeQuestionnaireServiceId}
        onClose={() => setActiveQuestionnaireServiceId(null)}
      />

      {/* Header */}
      <div className={`space-y-8 ${activeQuestionnaireServiceId ? "print:hidden" : ""}`}>
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-950 tracking-tight">
          {t.servicesPage.title}
        </h1>
        <p className="text-slate-600 text-sm mt-1 max-w-3xl">
          {t.servicesPage.subtitle}
        </p>
      </div>

      {/* Search & Filters */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-xs space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.servicesPage.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-700 bg-slate-200 hover:bg-slate-300 px-2 py-0.5 rounded cursor-pointer"
            >
              {t.servicesPage.clear}
            </button>
          )}
        </div>

        {/* Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 border-t border-slate-100">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Service categories">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-slate-900 text-white font-semibold"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
                role="tab"
                aria-selected={selectedCategory === cat.id}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Scope & State Selectors */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="flex items-center gap-1.5 text-xs text-slate-700">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={selectedScope}
                onChange={(e) => setSelectedScope(e.target.value)}
                className="bg-slate-50 border border-slate-300 rounded-md px-2.5 py-1 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                aria-label="Filter by administrative scope"
              >
                <option value="all">{t.servicesPage.allScopes}</option>
                <option value="CENTRAL">{t.servicesPage.central}</option>
                <option value="STATE">{t.servicesPage.state}</option>
                <option value="CONCURRENT">{t.servicesPage.concurrent}</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-700">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="bg-slate-50 border border-slate-300 rounded-md px-2.5 py-1 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                aria-label="Filter by state"
              >
                <option value="all">{t.servicesPage.allStates}</option>
                <option value="delhi">Delhi NCT</option>
                <option value="maharashtra">Maharashtra</option>
                <option value="karnataka">Karnataka</option>
                <option value="tamil-nadu">Tamil Nadu</option>
                <option value="uttar-pradesh">Uttar Pradesh</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* State-Specific Variation Notice when a State is Selected */}
      {selectedState !== "all" && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-950 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-1">
            <span className="font-bold block">
              {language === "hi"
                ? "राज्य-स्तरीय पोर्टल व शुल्क भिन्नता सूचना"
                : "State-Specific Portal & Fee Variation Notice"}
            </span>
            <p className="text-amber-900 leading-relaxed">
              {language === "hi"
                ? "केंद्रीय सेवाएं (पैन, पासपोर्ट, आधार, वोटर आईडी) पूरे भारत में समान हैं, जबकि राज्य/समवर्ती सेवाएं (जन्म, आय, निवास, जाति, चरित्र प्रमाण पत्र और ड्राइविंग लाइसेंस) आपके राज्य के ई-डिस्ट्रिक्ट / परिवहन / पुलिस पोर्टल के अनुसार भिन्न होती हैं।"
                : "Central services (PAN, Passport, Aadhaar, Voter ID) follow uniform national rules across India, while State/Concurrent services (Birth, Income, Domicile, Caste, Character Certificates & Driving Licence) depend on your selected state's e-District, Parivahan, or Police portal."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedState("all")}
            className="text-xs font-semibold underline text-amber-900 hover:text-amber-950 shrink-0 cursor-pointer self-start sm:self-center"
          >
            {language === "hi" ? "सभी राज्य दिखाएं" : "Reset State"}
          </button>
        </div>
      )}

      {/* Results Count & Status indicator */}
      <div className="flex items-center justify-between text-xs text-slate-700">
        <p>
          {t.servicesPage.showing} <span className="font-semibold text-slate-900">{filteredServices.length}</span>{" "}
          {language === "hi" ? "सत्यापित सेवाएं" : "verified services"} {searchQuery && `matching "${searchQuery}"`}
        </p>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-[11px] text-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
            {t.servicesPage.verifiedRecently}
          </span>
          <span className="flex items-center gap-1 text-[11px] text-slate-700">
            <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
            {t.servicesPage.reviewDue}
          </span>
        </div>
      </div>

      {/* Services Grid */}
      {filteredServices.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
          <AlertCircle className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="text-base font-semibold text-slate-950">{t.servicesPage.noResults}</h3>
          <p className="text-sm text-slate-700 max-w-md mx-auto">
            {language === "hi"
              ? "आपकी खोज से मेल खाती कोई सेवा नहीं मिली। कृपया फ़िल्टर रीसेट करें।"
              : "We couldn't find any service matching your search. Try resetting your search filters."}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
              setSelectedScope("all");
              setSelectedState("all");
            }}
          >
            {t.servicesPage.resetFilters}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredServices.map((service) => (
            <Card
              key={service.id}
              id={service.slug}
              className="flex flex-col justify-between border-slate-200 hover:border-slate-300 transition-all shadow-xs"
            >
              <CardHeader className="space-y-3 pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                      {service.scope}
                    </span>
                    <span className="text-xs text-slate-700 font-medium capitalize">
                      {service.category}
                    </span>
                  </div>
                  <TrustBadge status={service.verificationStatus} lastVerifiedAt={service.lastVerifiedAt} />
                </div>

                <div>
                  <Link href={`/services/${service.slug}`} className="hover:underline group">
                    <CardTitle className="text-xl font-bold text-slate-950 group-hover:text-blue-900 transition-colors flex items-center justify-between">
                      <span>{service.name}</span>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-900 group-hover:translate-x-1 transition-all" />
                    </CardTitle>
                  </Link>
                  <div className="flex items-center gap-1.5 text-xs text-slate-700 mt-1">
                    <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{service.authority}</span>
                  </div>
                </div>

                <CardDescription className="text-xs text-slate-700 line-clamp-2">
                  {service.detailedDescription}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3 pt-0">
                {/* Requirements Summary */}
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1">
                    <FileCheck2 className="w-3.5 h-3.5 text-slate-500" />
                    {t.servicesPage.keyRequirements}
                  </span>
                  <ul className="text-xs text-slate-700 space-y-1">
                    {service.requirementsSummary.slice(0, 3).map((req, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-emerald-700 font-bold">✓</span>
                        <span className="leading-snug">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Fees and Processing Time */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="border border-slate-200 rounded-md p-2 bg-white">
                    <span className="text-slate-700 text-[11px] block">{t.servicesPage.govtFee}</span>
                    <span
                      className={`font-bold text-slate-950 block ${service.fees.feeDisplayEn ? "text-xs truncate" : "text-sm"}`}
                      title={language === "hi" ? service.fees.feeDisplayHi : service.fees.feeDisplayEn}
                    >
                      {service.fees.feeDisplayEn
                        ? language === "hi"
                          ? service.fees.feeDisplayHi || service.fees.feeDisplayEn
                          : service.fees.feeDisplayEn
                        : service.fees.governmentFee === 0
                        ? t.servicesPage.free
                        : `₹${service.fees.governmentFee}`}
                    </span>
                  </div>
                  <div className="border border-slate-200 rounded-md p-2 bg-white">
                    <span className="text-slate-700 text-[11px] block">{t.servicesPage.expectedTimeline}</span>
                    <span className="font-medium text-slate-950 text-xs truncate block" title={service.processingTimeNote}>
                      {service.processingTimeNote.split(".")[0]}
                    </span>
                  </div>
                </div>

                {/* Official Source Link */}
                <div className="pt-1">
                  <SourceBadge authority={service.authority.split(",")[0]} url={service.officialServiceUrl} />
                </div>
              </CardContent>

              <CardFooter className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <Link
                  href={`/services/${service.slug}`}
                  className="text-xs text-blue-800 hover:text-blue-900 font-semibold inline-flex items-center gap-1"
                >
                  <span>{language === "hi" ? "विस्तृत गाइड व प्रक्रिया पढ़ें →" : "View Full Guide & Process →"}</span>
                </Link>

                {/* Interactive Questionnaire Button */}
                <Button
                  size="sm"
                  onClick={() => setActiveQuestionnaireServiceId(service.id)}
                  className="gap-1.5 bg-slate-900 text-white hover:bg-slate-800 text-xs font-semibold cursor-pointer shadow-xs"
                >
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>{t.servicesPage.startQuestionnaire}</span>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-slate-500">Loading verified services...</div>}>
      <ServicesContent />
    </Suspense>
  );
}
