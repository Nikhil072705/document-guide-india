import {
  ShieldCheck,
  Building,
  FileCheck2,
  Lock,
  AlertTriangle,
} from "lucide-react";

export const metadata = {
  title: "About & Trust Standards",
  description: "Learn how DocumentGuide India verifies civic information, sources official government links, and guarantees citizen privacy.",
};

export default function AboutPage() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12">
      {/* Page Header */}
      <div className="border-b border-slate-200 pb-8 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
          <span>Editorial & Trust Principles</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
          About DocumentGuide India
        </h1>
        <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
          We built DocumentGuide India with a single mission: to eliminate the confusion,
          wasted visits, and anxiety citizens experience when dealing with paperwork for government services.
        </p>
      </div>

      {/* Core Principle: Official vs Guidance */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <Building className="w-6 h-6 text-slate-700" />
          <span>Official Information vs. Our Guidance</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border-2 border-blue-200 bg-blue-50/60 rounded-xl p-5 space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-900 bg-blue-100 px-2 py-0.5 rounded inline-block">
              Official Government Information
            </span>
            <p className="text-xs text-blue-950 leading-relaxed">
              Rules, mandatory eligibility requirements, fee schedules, statutory circulars,
              and official online forms are defined exclusively by the relevant central or state government authority.
              We never fabricate, alter, or replace official statutory norms.
            </p>
          </div>

          <div className="border-2 border-emerald-200 bg-emerald-50/60 rounded-xl p-5 space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded inline-block">
              Our Citizen Guidance
            </span>
            <p className="text-xs text-emerald-950 leading-relaxed">
              We translate dense, 40-page gazette PDF notifications into simple, readable language,
              interactive conditional questionnaires, document readiness checklists, and proactive tips (e.g. required photocopies and photo dimensions).
            </p>
          </div>
        </div>
      </section>

      {/* Source Verification System */}
      <section id="verification" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <FileCheck2 className="w-6 h-6 text-slate-700" />
          <span>7-Tier Source Verification Hierarchy</span>
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Every requirement in our database is linked to a traceable source. We do not accept secondary blogs,
          rumors, or social media posts as verified documentation authority.
        </p>

        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden shadow-xs">
          {[
            { rank: "Tier 1", source: "Official Government Department Portals", example: "incometax.gov.in, passportindia.gov.in, uidai.gov.in" },
            { rank: "Tier 2", source: "Official Government Gazette Notifications", example: "Ministry of Road Transport gazette notifications for DL norms" },
            { rank: "Tier 3", source: "Official Departmental Circulars & Office Memoranda", example: "UIDAI Acceptable Supporting Documents list circular" },
            { rank: "Tier 4", source: "Official Application Form Instructions (PDFs)", example: "ECI Form 6 statutory instructions" },
            { rank: "Tier 5", source: "National Service Delivery Framework (ServicePlus)", example: "serviceonline.gov.in e-District templates" },
            { rank: "Tier 6", source: "Authorized Citizen Facilitation Bodies", example: "CSC, MeeSeva, Jan Seva Kendra published citizen charters" },
            { rank: "Tier 7", source: "Other Sources", example: "Used strictly for secondary contextual verification; never primary authority" },
          ].map((item, idx) => (
            <div key={idx} className="p-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2">
              <div className="flex items-center gap-3">
                <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded text-[11px] shrink-0">
                  {item.rank}
                </span>
                <span className="font-medium text-slate-900">{item.source}</span>
              </div>
              <span className="text-slate-500 font-mono text-[11px]">{item.example}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Zero Document Storage Policy */}
      <section id="privacy" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <Lock className="w-6 h-6 text-slate-700" />
          <span>Zero Identity Document Storage</span>
        </h2>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3">
          <p className="text-sm text-slate-700 leading-relaxed">
            Citizens rightfully worry about uploading sensitive identity credentials online.
            DocumentGuide India enforces a strict zero-document-storage standard:
          </p>
          <ul className="text-xs text-slate-700 space-y-2 list-disc list-inside">
            <li>
              <strong>No Aadhaar or PAN storage:</strong> We never ask for or store your full 12-digit Aadhaar number, PAN number, or bank details.
            </li>
            <li>
              <strong>No document uploads in MVP:</strong> You simply check boxes (&quot;Have it&quot;, &quot;Need to obtain&quot;, &quot;Need to update&quot;) locally in your browser.
            </li>
            <li>
              <strong>No passwords or OTPs:</strong> We will never ask for your government portal credentials, OTPs, or DigiLocker PINs.
            </li>
            <li>
              <strong>Guest mode by default:</strong> You can search, answer questions, and print your checklist without creating an account.
            </li>
          </ul>
        </div>
      </section>

      {/* Legal Disclaimer */}
      <section id="disclaimer" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-amber-600" />
          <span>Statutory Disclaimer</span>
        </h2>
        <div className="bg-amber-50/80 border-2 border-amber-200 rounded-xl p-6 text-xs text-amber-950 space-y-3 leading-relaxed">
          <p>
            <strong>DocumentGuide India</strong> is an independent civic utility and educational guidance platform.
            It is <strong>NOT</strong> an official portal of the Government of India, any State Government, or any Union Territory Administration.
          </p>
          <p>
            The information presented on this website is curated from officially published government resources,
            circulars, and public portals. However, government policies, fee schedules, processing timeframes,
            and documentation requirements are subject to frequent legislative and administrative amendments without prior notice.
          </p>
          <p>
            Users are strictly advised to verify final, current requirements directly with the designated official government portal
            or local authorized authority before submitting any application, paying fees, or attending in-person appointments.
          </p>
        </div>
      </section>
    </div>
  );
}
