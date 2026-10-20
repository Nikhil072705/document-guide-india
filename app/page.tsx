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

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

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
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-100/80 via-white to-slate-50 border-b border-slate-200/80 pt-16 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 text-white text-xs font-semibold shadow-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Zero-Guesswork Document Readiness for Indian Citizens</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-tight">
            Know what you need <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 via-indigo-900 to-amber-700">
              before you go.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed">
            Never arrive at a government office or portal missing a photocopy, photo,
            or eligibility proof. Find verified requirements, real government fees, and official links in seconds.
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
                placeholder="What do you want to apply for? (e.g. Passport, PAN Card, DL...)"
                className="w-full px-3 py-3 text-slate-900 placeholder-slate-400 text-base bg-transparent focus:outline-none"
                aria-label="Search government services"
              />
              <Button type="submit" size="lg" className="rounded-xl px-5 sm:px-7 shrink-0">
                <span>Find My Documents</span>
              </Button>
            </div>
          </form>

          {/* Popular Quick Suggestions */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-700">
            <span className="font-medium text-slate-800">Popular:</span>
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
              Popular Government Services
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Select a service to start your personalized document checklist.
            </p>
          </div>
          <Link href="/services">
            <Button variant="outline" className="gap-2">
              <span>View All 10 Services</span>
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
                <CardTitle className="text-xl font-bold text-slate-900">
                  {service.name}
                </CardTitle>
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
                  <div className="flex justify-between text-slate-700">
                    <span>Govt Fee:</span>
                    <span className="font-semibold text-slate-900">
                      {service.fees.governmentFee === 0 ? "Free (₹0)" : `₹${service.fees.governmentFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span>Expected Timeline:</span>
                    <span className="font-medium text-slate-900 truncate max-w-[180px]">
                      {service.processingTimeNote.split(".")[0]}
                    </span>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                <Link href={`/services#${service.slug}`} className="w-full">
                  <Button variant="default" className="w-full justify-between">
                    <span>View Requirements</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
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
              How DocumentGuide Works
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              We replace static, confusing PDF lists with intelligent, step-by-step guidance tailored to your specific case.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {[
              {
                step: "01",
                title: "Choose Service",
                desc: "Search from verified central & state government services.",
                icon: Search,
              },
              {
                step: "02",
                title: "Answer Questions",
                desc: "Tell us your scenario (e.g. New vs Reprint, Physical vs e-PAN).",
                icon: ListFilter,
              },
              {
                step: "03",
                title: "Personalized List",
                desc: "Receive exact documents, photo sizes, and original requirements.",
                icon: FileCheck2,
              },
              {
                step: "04",
                title: "Track Readiness",
                desc: "Mark what you have, and find how to obtain missing items.",
                icon: CheckCircle,
              },
              {
                step: "05",
                title: "Apply Officially",
                desc: "Proceed directly to the official government portal with confidence.",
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
                    <h3 className="font-semibold text-slate-900 text-base">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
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
            Why Indian Citizens Rely on Us
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            No advertisements, no document storage, no fake claims. Just clean, verified civic clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center border border-emerald-200">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">Personalized, Not Static</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Rules vary if you are a minor, senior citizen, renewing, or changing address.
              Our conditional questionnaire surfaces only what applies to you.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-800 flex items-center justify-center border border-blue-200">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">100% Sourced from Official Portals</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every fee, document requirement, and timeline is cross-referenced with government gazettes,
              circulars, and official portals with verified timestamps.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-800 flex items-center justify-center border border-amber-200">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">Zero Document Storage</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We never ask for or store your Aadhaar number, PAN card, or passwords.
              Track your readiness locally in guest mode with zero privacy risks.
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
              <span>Coming in Phase 7: GuideBot AI</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Unsure what applies in your situation?
            </h2>
            <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
              Our upcoming RAG-powered GuideBot will answer citizen questions strictly
              grounded in verified government gazettes and rules — with complete source citations and zero hallucinations.
            </p>
          </div>
          <Link href="/services">
            <Button size="lg" className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-6 shrink-0">
              Explore Verified Services Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
