"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  RotateCcw,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  Layers,
  HelpCircle,
  FileText,
  Building2,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import {
  resolveDocumentDependencyChain,
  resolveServiceDependencyChains,
  mapItemToStableDocId,
  DOCUMENT_REGISTRY,
  DependencyChainNode,
} from "@/lib/dependency-chain";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";

interface DocumentDependencyChainProps {
  /** If provided, renders dependency chains for all required documents of this service */
  serviceSlug?: string;
  /** If provided, renders dependency chain for this specific document ID */
  targetDocId?: string;
  /** Fallback raw name if docId is not yet assigned */
  targetDocName?: string;
  /** Name/slug of origin service if user followed a dependency link */
  originServiceSlug?: string;
  originServiceName?: string;
  onNavigateToService?: (serviceSlug: string) => void;
  onClose?: () => void;
  className?: string;
}

export function DocumentDependencyChain({
  serviceSlug,
  targetDocId,
  targetDocName,
  originServiceSlug,
  originServiceName,
  onNavigateToService,
  onClose,
  className = "",
}: DocumentDependencyChainProps) {
  const { language } = useLanguage();
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({});
  const [selectedDepthLimit, setSelectedDepthLimit] = useState<number>(2);

  // Toggle tree node expansion
  const toggleExpand = (nodeKey: string) => {
    setExpandedNodes((prev) => ({
      ...prev,
      [nodeKey]: !prev[nodeKey],
    }));
  };

  // Resolve chains based on props
  let chains: DependencyChainNode[] = [];

  if (targetDocId || targetDocName) {
    const resolvedDocId = targetDocId || mapItemToStableDocId({ nameEn: targetDocName, nameHi: targetDocName });
    if (resolvedDocId) {
      const singleChain = resolveDocumentDependencyChain(
        resolvedDocId,
        serviceSlug || originServiceSlug || "",
        selectedDepthLimit,
        1
      );
      if (singleChain) {
        chains = [singleChain];
      }
    }
  } else if (serviceSlug) {
    chains = resolveServiceDependencyChains(serviceSlug, selectedDepthLimit);
  }

  if (!chains.length) {
    return (
      <div className={`p-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 text-xs ${className}`}>
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-slate-400" />
          <span>
            {language === "hi"
              ? "इस दस्तावेज़ के लिए कोई जटिल पूर्व-अपेक्षा श्रृंखला नहीं है। आप इसे सीधे संबंधित प्राधिकरण से प्राप्त कर सकते हैं।"
              : "No complex prerequisite chain required for this document. You can obtain it directly from the primary issuing authority."}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Return to origin breadcrumb if user navigated from another service */}
      {originServiceSlug && originServiceName && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-amber-900">
            <RotateCcw className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              {language === "hi" ? "आप वर्तमान में" : "You were looking for prerequisite documents for"}
              <strong> {originServiceName}</strong>
            </span>
          </div>
          <Link
            href={`/services/${originServiceSlug}`}
            className="text-xs font-bold text-amber-900 hover:text-amber-950 underline flex items-center gap-1 shrink-0"
          >
            <span>{language === "hi" ? "मूल चेकलिस्ट पर लौटें →" : "Return to Checklist →"}</span>
          </Link>
        </div>
      )}

      {/* Chain Header & Depth Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-[11px] font-bold text-blue-900 bg-blue-100 px-2 py-0.5 rounded uppercase tracking-wider">
            {language === "hi" ? "दस्तावेज़ निर्भरता श्रृंखला" : "Document Dependency Chain"}
          </span>
          <h3 className="text-base font-bold text-slate-900 mt-1">
            {targetDocId || targetDocName
              ? language === "hi"
                ? "लापता दस्तावेज़ समाधान पथ"
                : "Missing Document Resolution Pathways"
              : language === "hi"
              ? "दस्तावेज़ पूर्व-अपेक्षाएं व समाधान सेवाएं"
              : "Prerequisites & Issuing Service Pathways"}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {language === "hi"
              ? "यदि आपके पास आवश्यक दस्तावेज़ नहीं है, तो देखें कि कौन सी सरकारी सेवाएं इसे जारी करती हैं।"
              : "If you lack an exact document, explore official services and accepted legal prerequisites."}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-[11px] text-slate-500 font-medium">
            {language === "hi" ? "श्रृंखला गहराई:" : "Chain Depth:"}
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setSelectedDepthLimit(1)}
              className={`px-2 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                selectedDepthLimit === 1 ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              1 Level
            </button>
            <button
              type="button"
              onClick={() => setSelectedDepthLimit(2)}
              className={`px-2 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                selectedDepthLimit === 2 ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              2 Levels
            </button>
          </div>
        </div>
      </div>

      {/* Render Chains */}
      <div className="space-y-4">
        {chains.map((chain, cIdx) => (
          <div
            key={chain.docId || cIdx}
            className="border border-blue-200 bg-blue-50/40 rounded-xl p-4 sm:p-5 space-y-3 transition-all"
          >
            {/* Target Document Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-blue-100 pb-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm sm:text-base font-bold text-slate-950">
                    {language === "hi" ? chain.docNameHi : chain.docNameEn}
                  </span>
                  <span className="text-[10px] font-semibold bg-blue-100 text-blue-800 px-2 py-0.5 rounded border border-blue-200 uppercase">
                    {chain.category.replace(/_/g, " ")}
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  {language === "hi" ? chain.reasonHi : chain.reasonEn}
                </p>
              </div>

              {chain.providers.length > 1 && (
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0">
                  {chain.providers.length} {language === "hi" ? "सरकारी समाधान विकल्प" : "Official Provider Options"}
                </span>
              )}
            </div>

            {/* Acceptable Alternatives (if any) */}
            {chain.acceptableAlternatives.length > 0 && (
              <div className="bg-white/80 border border-slate-200 rounded-lg p-3 text-xs space-y-1.5">
                <span className="font-semibold text-slate-900 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>
                    {language === "hi" ? "आधिकारिक रूप से मान्य विकल्प:" : "Legally Accepted Direct Alternatives:"}
                  </span>
                </span>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {chain.acceptableAlternatives.map((alt, aIdx) => (
                    <span
                      key={aIdx}
                      className="px-2 py-1 rounded-md bg-slate-100 text-slate-800 border border-slate-200 text-[11px]"
                    >
                      {language === "hi" ? alt.nameHi : alt.nameEn}
                      {alt.conditionsEn && (
                        <span className="text-slate-500 ml-1">
                          ({language === "hi" ? alt.conditionsHi : alt.conditionsEn})
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Provider Services List */}
            <div className="space-y-2.5 pt-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                {language === "hi" ? "यह दस्तावेज़ इन सेवाओं द्वारा प्राप्त किया जा सकता है:" : "Services That Issue / Provide This Document:"}
              </span>

              <div className="grid grid-cols-1 gap-2.5">
                {(() => {
                  const currentSlug = serviceSlug || originServiceSlug || "";
                  const visibleProviders = chain.providers.filter(
                    (provider) => !(provider.isCircular && provider.serviceSlug === currentSlug)
                  );
                  if (visibleProviders.length === 0) {
                    return (
                      <div className="bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-600">
                        {language === "hi"
                          ? DOCUMENT_REGISTRY[chain.docId]?.officialHowToObtainHi || "यह दस्तावेज़ संबंधित प्राधिकरण के माध्यम से सीधे प्राप्त किया जाता है।"
                          : DOCUMENT_REGISTRY[chain.docId]?.officialHowToObtainEn || "Obtain this document directly through the designated issuing authority."}
                      </div>
                    );
                  }
                  return visibleProviders.map((provider, pIdx) => {
                  const nodeKey = `${chain.docId}_${provider.serviceSlug}`;
                  const isExpanded = expandedNodes[nodeKey] ?? true;
                  const nonCircularChildren = (provider.childDependencies || []).map((childNode) => ({
                    ...childNode,
                    providers: childNode.providers.filter((cp) => !cp.isCircular),
                  }));
                  const hasChildren = nonCircularChildren.length > 0;

                  return (
                    <div
                      key={pIdx}
                      className="bg-white border border-blue-200 hover:border-blue-300 rounded-xl p-4 shadow-xs space-y-3 transition-all"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-1.5">
                              <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
                              <span>{language === "hi" ? provider.serviceNameHi : provider.serviceNameEn}</span>
                            </h4>
                            <span className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded">
                              {language === "hi" ? "प्राथमिकता " : "Priority "} #{provider.priority}
                            </span>
                          </div>

                          <p className="text-xs text-slate-600 leading-relaxed">
                            {language === "hi" ? provider.reasonHi : provider.reasonEn}
                          </p>

                          <div className="text-[11px] text-slate-500 pt-0.5">
                            <strong className="text-slate-700">
                              {language === "hi" ? "आवेदन कैसे करें: " : "How to Apply: "}
                            </strong>
                            <span>{language === "hi" ? provider.howToApplyHi : provider.howToApplyEn}</span>
                          </div>
                        </div>

                        {/* Action buttons (never link directly back into a circular loop) */}
                        {!provider.isCircular && (
                          <div className="flex items-center gap-2 shrink-0 pt-1 sm:pt-0">
                            <Link
                              href={`/services/${provider.serviceSlug}?returnTo=${serviceSlug || originServiceSlug || ""}&originDoc=${chain.docId}`}
                              onClick={() => {
                                if (onClose) onClose();
                                if (onNavigateToService) onNavigateToService(provider.serviceSlug);
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors cursor-pointer"
                            >
                              <span>{language === "hi" ? "चेकलिस्ट देखें" : "View Checklist"}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        )}
                      </div>

                      {/* Circular Dependency Shield Indicator */}
                      {provider.isCircular && (
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 text-[11px] text-amber-900 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                          <span>
                            {language === "hi"
                              ? "चक्रीय निर्भरता रोकी गई: यह सेवा पहले से ही आपके आवेदन पथ में शामिल है।"
                              : "Circular loop prevented: This prerequisite service loops back to your current application chain."}
                          </span>
                        </div>
                      )}

                      {/* Level 2 Child Dependencies (Recursive) */}
                      {hasChildren && (
                        <div className="border-t border-slate-100 pt-2 space-y-2">
                          <button
                            type="button"
                            onClick={() => toggleExpand(nodeKey)}
                            className="text-xs text-blue-800 hover:text-blue-900 font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            {isExpanded ? (
                              <ChevronDown className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronRight className="w-3.5 h-3.5" />
                            )}
                            <span>
                              {language === "hi"
                                ? `चरण 2 पूर्व-अपेक्षाएं (${nonCircularChildren.length} दस्तावेज़)`
                                : `Level 2 Prerequisites for ${provider.serviceNameEn} (${nonCircularChildren.length} docs)`}
                            </span>
                          </button>

                          {isExpanded && (
                            <div className="pl-3 border-l-2 border-blue-200 space-y-2 pt-1">
                              {nonCircularChildren.map((childNode, chIdx) => (
                                <div
                                  key={chIdx}
                                  className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs space-y-1"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-bold text-slate-900">
                                      ↳ {language === "hi" ? childNode.docNameHi : childNode.docNameEn}
                                    </span>
                                    <span className="text-[10px] text-slate-500 uppercase">
                                      {childNode.category.replace(/_/g, " ")}
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-slate-600">
                                    {language === "hi" ? childNode.reasonHi : childNode.reasonEn}
                                  </p>

                                  {childNode.providers.length > 0 && (
                                    <div className="pt-1 flex flex-wrap items-center gap-2">
                                      <span className="text-[10px] text-slate-500 font-medium">
                                        {language === "hi" ? "जारीकर्ता:" : "Obtainable via:"}
                                      </span>
                                      {childNode.providers.map((cp, cpIdx) => (
                                        <Link
                                          key={cpIdx}
                                          href={`/services/${cp.serviceSlug}?returnTo=${serviceSlug || originServiceSlug || ""}&originDoc=${childNode.docId}`}
                                          onClick={() => {
                                            if (onClose) onClose();
                                            if (onNavigateToService) onNavigateToService(cp.serviceSlug);
                                          }}
                                          className="text-[11px] font-bold text-blue-700 hover:text-blue-900 underline inline-flex items-center gap-0.5"
                                        >
                                          <span>{language === "hi" ? cp.serviceNameHi : cp.serviceNameEn}</span>
                                          <ArrowRight className="w-3 h-3" />
                                        </Link>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                  });
                })()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
