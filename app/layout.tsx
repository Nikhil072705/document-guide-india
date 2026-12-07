import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { DisclaimerBanner } from "@/components/ui/disclaimer-banner";
import { siteConfig } from "@/config/site";
import { LanguageProvider } from "@/context/language-context";
import { GuideBotWidget } from "@/components/chat/guidebot-widget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "DocumentGuide India — Know What Documents You Need Before You Go",
    template: "%s | DocumentGuide India",
  },
  description: siteConfig.description,
  keywords: [
    "Indian Government Documents",
    "Passport document checklist",
    "PAN card requirements",
    "Aadhaar update process",
    "Driving licence requirements",
    "Voter ID documents",
    "Birth certificate process",
    "Income certificate documents",
  ],
  authors: [{ name: "DocumentGuide India Team" }],
  creator: "DocumentGuide India",
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    title: "DocumentGuide India — Smart Government Document & Service Guidance",
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-amber-200 selection:text-slate-900">
        <LanguageProvider>
          <DisclaimerBanner />
          <Suspense fallback={<div className="h-16 bg-white border-b border-slate-200" />}>
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <GuideBotWidget />
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
