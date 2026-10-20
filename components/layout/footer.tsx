import React from "react";
import Link from "next/link";
import { FileText, Shield, CheckCircle2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand & Mission */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-white">
                <FileText className="h-4 w-4 text-amber-400" />
              </div>
              <span className="font-bold text-white text-base">
                DocumentGuide <span className="text-amber-400 font-semibold text-xs">INDIA</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering Indian citizens with clear, pre-verified document checklists,
              step-by-step processes, official fee schedules, and direct links to official government portals.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Know what you need before you go.</span>
            </div>
          </div>

          {/* Core Services */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Core Services
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/services#pan-card" className="hover:text-white transition-colors">
                  PAN Card (New, Instant e-PAN, Reprint)
                </Link>
              </li>
              <li>
                <Link href="/services#passport" className="hover:text-white transition-colors">
                  Indian Passport (Fresh & Re-issue)
                </Link>
              </li>
              <li>
                <Link href="/services#aadhaar-update" className="hover:text-white transition-colors">
                  Aadhaar Details & Biometrics Update
                </Link>
              </li>
              <li>
                <Link href="/services#driving-licence" className="hover:text-white transition-colors">
                  Driving Licence & Learner Licence
                </Link>
              </li>
              <li>
                <Link href="/services#voter-id" className="hover:text-white transition-colors">
                  Voter ID (EPIC Card / Form 6)
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-amber-400 hover:text-amber-300 font-medium">
                  View all 10 MVP services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Transparency & Integrity */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Trust & Transparency
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  Official Sources vs Our Guidance
                </Link>
              </li>
              <li>
                <Link href="/about#verification" className="hover:text-white transition-colors">
                  Verification Freshness Standards
                </Link>
              </li>
              <li>
                <Link href="/about#privacy" className="hover:text-white transition-colors">
                  Zero Document Storage Policy
                </Link>
              </li>
              <li>
                <Link href="/about#disclaimer" className="hover:text-white transition-colors">
                  Legal Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors text-slate-500">
                  Admin Verification Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Non-Government Disclaimer Column */}
          <div className="bg-slate-800/80 rounded-xl p-5 border border-slate-700/60">
            <div className="flex items-center gap-2 mb-2 text-amber-400">
              <Shield className="w-4 h-4" />
              <h4 className="text-xs font-semibold tracking-wide uppercase">
                Notice to Citizens
              </h4>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed mb-3">
              DocumentGuide India is an independent educational guidance platform. It is{" "}
              <strong className="text-white">NOT a government entity</strong>, nor does it represent or partner with any government department.
            </p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Fees, rules, and procedures are subject to official regulatory amendments. Always confirm on official government portals before submitting your applications.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © 2026 DocumentGuide India. Independent civic utility platform.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-slate-300">
              Methodology
            </Link>
            <Link href="/about#privacy" className="hover:text-slate-300">
              Privacy Pledge
            </Link>
            <Link href="/about#disclaimer" className="hover:text-slate-300">
              Terms & Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
