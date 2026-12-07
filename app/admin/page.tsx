"use client";

import React from "react";
import Link from "next/link";
import {
  Lock,
  ShieldCheck,
  Users,
  Database,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

export default function AdminPage() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-xs font-semibold mb-2">
            <Lock className="w-3 h-3 text-amber-400" />
            <span>Restricted • Disabled in MVP Guest Mode</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            DocumentGuide Editorial & Admin Portal
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Access strictly restricted to authorized content editors, legal reviewers, and system administrators.
          </p>
        </div>
        <Link href="/">
          <Button variant="outline" size="sm">
            ← Return to Citizen Portal
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Protected Coming Soon / Disabled State (No Credential Collection in MVP) */}
        <Card className="border-slate-300 shadow-sm bg-slate-50/60">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Lock className="w-5 h-5 text-amber-600" />
              <span>Admin Console Locked (Coming Soon)</span>
            </CardTitle>
            <CardDescription className="text-xs">
              Interactive editorial login and CMS write endpoints are disabled in this MVP release.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-2">
              <div className="font-bold flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Post-MVP Authentication Planned</span>
              </div>
              <p className="leading-relaxed text-amber-900">
                To enforce our strict zero-credential-collection policy in the static/serverless MVP,
                no password forms or administrative mutation endpoints are exposed here.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 space-y-2">
              <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                <Database className="w-4 h-4 text-slate-600 shrink-0" />
                <span>Current MVP Data Governance</span>
              </div>
              <p className="leading-relaxed">
                All 10 civic service guides, official links, and dependency mappings are served read-only
                from audited repository definitions with human-verified source timestamps.
              </p>
            </div>

            <Link href="/services" className="block">
              <Button className="w-full text-xs font-semibold">
                Browse Verified Citizen Services →
              </Button>
            </Link>
          </CardContent>
          <CardFooter className="text-[11px] text-slate-500 border-t border-slate-200 pt-3">
            Full RBAC (NextAuth / Argon2id + Audit Logging) scheduled for post-MVP CMS phase.
          </CardFooter>
        </Card>

        {/* Admin Architecture Overview */}
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-600" />
              <span>Role-Based Access Control (RBAC)</span>
            </h3>
            <ul className="text-xs text-slate-600 space-y-2">
              <li className="flex items-start gap-2">
                <strong className="text-slate-900 font-semibold w-28 shrink-0">SUPER_ADMIN:</strong>
                <span>Full access to service publishing, schema edits, user management, and audit logs.</span>
              </li>
              <li className="flex items-start gap-2">
                <strong className="text-slate-900 font-semibold w-28 shrink-0">CONTENT_EDITOR:</strong>
                <span>Create and edit service drafts, requirements, fees, and official links.</span>
              </li>
              <li className="flex items-start gap-2">
                <strong className="text-slate-900 font-semibold w-28 shrink-0">REVIEWER:</strong>
                <span>Cross-check sources against official circulars, approve drafts for publication.</span>
              </li>
            </ul>
          </div>

          <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-5 space-y-2 text-xs text-amber-900">
            <h4 className="font-bold flex items-center gap-1.5 text-amber-950">
              <ShieldCheck className="w-4 h-4 text-amber-700" />
              <span>Security Principle</span>
            </h4>
            <p className="leading-relaxed">
              AI models are strictly forbidden from independently publishing or mutating official government requirements.
              Every published change must be verified against an official circular by a human reviewer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
