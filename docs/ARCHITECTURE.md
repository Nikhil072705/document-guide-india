# DocumentGuide India — System Architecture Document

## 1. Architectural Philosophy

DocumentGuide India is engineered to address a pervasive civic problem: citizens arriving at government offices or portals missing critical paperwork, photocopies, or facing unexpected eligibility dead ends.

Unlike simplistic static document lists, the core architectural principle of DocumentGuide India is **dynamic conditionality**:

$$\text{Service} \longrightarrow \text{Eligibility} \longrightarrow \text{Questions} \longrightarrow \text{Conditions} \longrightarrow \text{Requirements} \longrightarrow \text{Process}$$

### Key Tenets
1. **Never Pretend to be a Government Entity:** Clear branding as an independent civic guidance platform with persistent non-government disclaimers.
2. **7-Tier Source Verification Hierarchy:** Every requirement links back to official gazettes, department portals, and statutory circulars with explicit timestamps.
3. **Zero-Document Storage & Guest Mode:** No collection of Aadhaar numbers, PAN credentials, passwords, or uploaded identity files in MVP.
4. **No Artificial Hallucinations:** AI assistance (GuideBot in Phase 7) operates strictly via Retrieval-Augmented Generation (RAG) over verified gazettes.

---

## 2. Directory Layout

The codebase strictly segregates UI, domain business logic, data models, and configurations:

```
/document-guide-india
├── app/                  # Next.js App Router (Layouts, Pages, API Routes)
│   ├── about/            # Trust standards, source hierarchy, disclaimer
│   ├── admin/            # Role-Based editorial access portal placeholder
│   ├── api/
│   │   └── health/       # Health monitoring endpoint
│   ├── services/         # Service directory with multi-criteria search
│   ├── globals.css       # Design tokens, civic theme, trust utility classes
│   ├── layout.tsx        # Root layout (Disclaimer, Navbar, Footer, SEO metadata)
│   └── page.tsx          # Homepage with Hero, Search, Popular Services, 5-step flow
├── components/
│   ├── layout/           # Navbar, Footer, Mobile Drawer
│   └── ui/               # Button, Badge, Card, TrustBadge, SourceBadge, DisclaimerBanner
├── config/               # Site configuration and global metadata
├── db/                   # Database schemas and Prisma client (Phase 2)
├── docs/                 # System architecture and specifications
├── features/             # Feature-specific workflows (Questionnaire, Checklist, Tracker)
├── lib/                  # Utilities, domain helpers, sample service data
├── server/               # Server actions and business logic engines
├── tests/                # Automated unit and integration test suites
├── types/                # Domain TypeScript interfaces
├── .env.example          # Environment variable reference
└── README.md             # Comprehensive onboarding and setup guide
```

---

## 3. Data & Verification Engine (7-Tier Hierarchy)

Every factual requirement has an auditable source based on this priority:

1. **Tier 1:** Official Central/State Department Portals (`incometax.gov.in`, `passportindia.gov.in`, `uidai.gov.in`)
2. **Tier 2:** Official Government Gazette Notifications
3. **Tier 3:** Official Departmental Circulars & Office Memoranda
4. **Tier 4:** Official Application Form Instructions & Statutory PDFs
5. **Tier 5:** National Service Delivery Framework (ServicePlus / ServiceOnline)
6. **Tier 6:** Authorized Citizen Facilitation Charters (CSC, MeeSeva, Jan Seva Kendra)
7. **Tier 7:** Secondary Sources (Contextual only; never sole authority)

### Trust Indicators
- `VERIFIED_RECENTLY` (🟢): Sourced from official portal within the last 90 days.
- `VERIFICATION_DUE` (🟡): Verification interval approaching (90–120 days).
- `VERIFICATION_REQUIRED` (🔴): Official policy changes flagged; pending editorial review.
- `SOURCE_UNAVAILABLE` (⚪): Official portal link failed uptime healthcheck.

---

## 4. Phase-by-Phase Roadmap

| Phase | Milestone | Scope | Status |
|---|---|---|---|
| **Phase 1** | **Foundation** | Next.js 16, TypeScript, Tailwind 4, Design Tokens, Layout, Pages, Tests | **Completed** |
| **Phase 2** | **Database & Schema** | PostgreSQL, Prisma ORM, migrations, seed models | Upcoming |
| **Phase 3** | **Service Engine** | Conditional rules engine, questionnaire wizard, checklist generator | Upcoming |
| **Phase 4** | **Interactive UI** | Document readiness tracker (Have / Need / Update), missing doc chain | Upcoming |
| **Phase 5** | **Admin & Editorial** | RBAC authentication, service editor, review queue, audit logs | Upcoming |
| **Phase 6** | **Security Hardening** | Rate limiting, CSP headers, OWASP audit, input sanitization | Upcoming |
| **Phase 7** | **GuideBot AI** | RAG architecture, strictly grounded answers, verified citations | Upcoming |
| **Phase 8** | **Localization** | Multi-lingual UI (English & Hindi initial rollout) | Upcoming |
| **Phase 9** | **Testing & QA** | E2E browser tests, accessibility WCAG AA audit | Upcoming |
| **Phase 10** | **Deployment** | Production containerization, Vercel/Managed DB, uptime monitoring | Upcoming |
