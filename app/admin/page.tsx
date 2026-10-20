"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Lock,
  ShieldCheck,
  KeyRound,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(
      "Admin Authentication is scheduled for Phase 5 (NextAuth / Argon2id RBAC). In Phase 1 Foundation, this is a secure route placeholder."
    );
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-xs font-semibold mb-2">
            <Lock className="w-3 h-3 text-amber-400" />
            <span>Restricted Access</span>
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
        {/* Login Form Placeholder */}
        <Card className="border-slate-300 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-slate-700" />
              <span>Admin Authentication</span>
            </CardTitle>
            <CardDescription className="text-xs">
              Enter your credentials to manage verified services, rules, and sources.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {notice && (
                <div className="p-3 text-xs bg-blue-50 border border-blue-200 text-blue-900 rounded-lg">
                  {notice}
                </div>
              )}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Official Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="editor@documentguide.in"
                  className="w-full text-xs px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Security Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full text-xs px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
                  required
                />
              </div>

              <Button type="submit" className="w-full text-xs font-semibold">
                Sign in to Editorial Console
              </Button>
            </form>
          </CardContent>
          <CardFooter className="text-[11px] text-slate-500 border-t border-slate-100 pt-3">
            Protected by Rate Limiting, Audit Logging, and Role-Based Access Control (Phase 5).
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
              <span>Security Principle (Prompt Sec. 53)</span>
            </h4>
            <p className="leading-relaxed">
              AI models are strictly forbidden from independently publishing or mutating official government requirements.
              Every published change must be verified against an official gazette by a human reviewer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
