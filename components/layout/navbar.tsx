"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import {
  FileText,
  Menu,
  X,
  Languages,
  Search,
  Lock,
} from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  const navItems = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.services, href: "/services" },
    { label: t.nav.howItWorks, href: "/#how-it-works" },
    { label: t.nav.about, href: "/about" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link
          href="/"
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded-lg p-1"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white shadow-xs">
            <FileText className="h-5 w-5 text-amber-400" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-slate-900 text-base leading-tight tracking-tight flex items-center gap-1.5">
              {t.brand.name}
              <span className="text-[11px] font-semibold uppercase tracking-wider bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded border border-slate-200">
                {t.brand.india}
              </span>
            </span>
            <span className="text-[10px] text-slate-700 font-medium leading-none">
              {t.brand.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3.5 py-2 text-sm font-medium rounded-md transition-colors",
                  isActive
                    ? "text-slate-900 bg-slate-100 font-semibold"
                    : "text-slate-700 hover:text-slate-900 hover:bg-slate-50"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls & Language */}
        <div className="hidden md:flex items-center gap-3">
          {/* Language Selector Button */}
          <button
            type="button"
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-slate-950 border-2 border-slate-300 rounded-lg px-3 py-1.5 hover:bg-slate-100 transition-all cursor-pointer shadow-xs"
            title="Switch Language / भाषा बदलें"
            aria-label="Switch Language"
          >
            <Languages className="w-4 h-4 text-amber-600" />
            <span className="font-bold">{language === "en" ? "हिन्दी" : "English"}</span>
          </button>

          {/* Search CTA */}
          <Link href="/services">
            <Button variant="outline" size="sm" className="gap-1.5 text-slate-700">
              <Search className="w-3.5 h-3.5" />
              <span>{t.nav.searchServices}</span>
            </Button>
          </Link>

          {/* Admin link */}
          <Link href="/admin" title={t.nav.adminPortal} aria-label={t.nav.adminPortal}>
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-700">
              <Lock className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            className="text-xs font-bold px-2.5 py-1 border-2 border-slate-300 rounded-md text-slate-800 bg-slate-50"
            aria-label="Toggle language"
          >
            {language === "en" ? "हिन्दी" : "EN"}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 space-y-3">
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-3 py-2 text-base font-medium rounded-md",
                  pathname === item.href
                    ? "bg-slate-100 text-slate-900 font-semibold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm text-slate-500 hover:text-slate-800 flex items-center gap-2"
            >
              <Lock className="w-4 h-4" /> {t.nav.adminPortal}
            </Link>
          </nav>

          <div className="pt-2">
            <Link href="/services" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full justify-center">
                <Search className="w-4 h-4 mr-2" />
                {t.nav.findMyDocuments}
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
