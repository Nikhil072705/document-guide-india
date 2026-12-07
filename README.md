# DocumentGuide India (दस्तावेज़ गाइड भारत)

> **"Know what you need before you go."**  
> An independent citizen-first guidance platform helping Indian citizens understand government document requirements, step-by-step application processes, fee schedules, and official portal links.

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4-38B2AC)](https://tailwindcss.com/)
[![Tests](https://img.shields.io/badge/Tests-13%20Passing-brightgreen)](tests/)

---

## 1. The Problem We Solve

Millions of Indian citizens visit government offices (RTOs, Tehsildar offices, Passport Seva Kendras, Aadhaar Centers) or state portals every day, only to be turned away because they were missing:
- A specific supporting address or identity document
- Mandatory photocopies or self-attestations
- Specific photograph requirements
- A mobile number linked to Aadhaar for OTP verification
- A gazetted officer affidavit or court fee stamp
- An advance online appointment or fee receipt

Most existing websites either show **static, one-size-fits-all lists** that do not match a citizen's specific situation, or are cluttered with advertisements and unverified claims.

---

## 2. The Solution

**DocumentGuide India** replaces static lists with a **conditional guidance workflow**:
1. Select a service (e.g., *PAN Card*, *Indian Passport*, or *Driving Licence*) from the directory or a dedicated service page.
2. Answer 2–3 brief scenario questions (e.g., *Fresh vs Reprint? Physical card or Instant e-PAN?*).
3. Generate a **Personalized Document Checklist** with original vs. photocopy requirements, accepted alternatives, estimated fees, and processing timelines.
4. Track your readiness (**Have it**, **Need to obtain**, **Not applicable**) with automatic **Guest Mode** saving in your browser.
5. Explore the **Document Dependency Chain** if you are missing a prerequisite document, showing which government services issue it and how to return to your original checklist.
6. Export a clean **A4 print/PDF checklist** in English or Hindi, and apply directly via the linked **official government portal**.

---

## 3. Core Features (MVP)

- **10 Covered Government Services (`/services` and `/services/[slug]`):**
  1. PAN Card (New, Instant e-PAN, Reprint)
  2. Indian Passport (Fresh & Re-issue)
  3. Aadhaar Details & Biometrics Update
  4. Voter ID (Form 6 / EPIC Card)
  5. Driving Licence & Learner Licence (Parivahan Sarathi)
  6. Birth Certificate (CRS / Municipal Corporation)
  7. Income Certificate (State Revenue / Tehsildar)
  8. Domicile / Residence Certificate (e-District / SDM)
  9. Caste Certificate (SC / ST / OBC)
  10. Character Certificate / Police Clearance (CCTNS)
- **Interactive Conditional Questionnaire & Personalized Checklist:** Generates scenario-specific checklists embedded on dedicated service pages and via quick-launch modals.
- **Document Dependency Chain & Cycle Protection:** Maps prerequisite documents to issuing services (including multiple provider options), supports recursive multi-level lookup, prevents circular dependency loops, and links back to the origin checklist.
- **Guest Mode Auto-Save & A4 Print/PDF Export:** Saves checklist progress per service in `localStorage` without login, includes selective per-service reset, and formats a clean A4 printable view.
- **Bilingual Support (English & Hindi):** Full UI, service guidance, questionnaire options, GuideBot responses, and printable checklists in English and Hindi.
- **GuideBot AI Assistant (`/api/chat`):** Retrieves verified MVP service guidance in English and Hindi, communicates state-level variations and uncertainty for unsupported queries, blocks sensitive PII patterns, and uses deterministic RAG output with optional OpenAI API support.
- **Source Links & Trust Status Indicators:** Displays official government portal links, verification dates, state-variation notices, and freshness status badges (*Verified recently*, *Verification due*, *Verification required*, *Source unavailable*).
- **Zero Document Storage Guarantee:** Operates without mandatory user accounts and never collects or stores Aadhaar numbers, PAN numbers, OTPs, passwords, or uploaded identity documents.

---

## 4. Screenshots

### Homepage

![Homepage](screenshots/Homepage.png)

### Government Services Directory

![Government Services Directory](screenshots/Services.png)

### Personalized Document Checklist

![Personalized Document Checklist](screenshots/Checklist.png)

### GuideBot AI Assistant

![GuideBot AI Assistant](screenshots/Guidebot.png)

---

## 5. Tech Stack

- **Framework:** [Next.js 16 (App Router)](https://nextjs.org/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Testing:** Node.js native test runner with [tsx](https://github.com/privatenumber/tsx)
- **Client Persistence:** Browser `localStorage` (Guest Mode, no database required in MVP)

---

## 6. Project Directory Structure

```text
document-guide-india/
├── app/
│   ├── about/
│   │   └── page.tsx                    # Trust standards, privacy policy & disclaimer
│   ├── admin/
│   │   └── page.tsx                    # Locked MVP placeholder notice (admin disabled)
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts                # GuideBot API (rate-limited RAG + PII guardrails)
│   │   └── health/
│   │       └── route.ts                # Service health check endpoint
│   ├── services/
│   │   ├── [slug]/
│   │   │   └── page.tsx                # Dedicated service guides, checklists & dependencies
│   │   └── page.tsx                    # Searchable & filterable services directory
│   ├── favicon.ico
│   ├── globals.css                     # Tailwind CSS v4 & A4 @media print rules
│   ├── layout.tsx                      # Root layout, fonts, Navbar, Footer & GuideBot
│   └── page.tsx                        # Homepage & quick search
├── components/
│   ├── chat/
│   │   └── guidebot-widget.tsx         # Floating bilingual GuideBot widget
│   ├── checklist/
│   │   └── interactive-checklist.tsx   # Embedded checklist, auto-save & A4 print view
│   ├── dependencies/
│   │   └── document-dependency-chain.tsx # Reusable multi-level dependency explorer
│   ├── layout/
│   │   ├── footer.tsx                  # Site footer & service links
│   │   └── navbar.tsx                  # Navigation bar & EN/HI language switcher
│   ├── questionnaire/
│   │   └── questionnaire-modal.tsx     # Modal questionnaire & dependency drawer
│   └── ui/                             # Reusable UI primitives & trust/source badges
├── config/
│   └── site.ts                         # Site metadata, categories & navigation config
├── context/
│   └── language-context.tsx            # English / Hindi React context provider
├── docs/
│   └── ARCHITECTURE.md                 # System architecture notes
├── i18n/
│   └── translations.ts                 # English & Hindi UI translation dictionaries
├── lib/
│   ├── checklist-storage.ts            # Guest Mode localStorage persistence & PII filter
│   ├── dependency-chain.ts             # Document registry & recursive cycle-safe resolver
│   ├── questionnaire-rules.ts          # Conditional checklist rules across 10 services
│   ├── sample-services.ts              # Curated data & official links for 10 MVP services
│   └── utils.ts                        # Classname utility helpers
├── public/                             # Static SVG assets
├── screenshots/                        # Application UI screenshots
│   ├── Checklist.png
│   ├── Guidebot.png
│   ├── Homepage.png
│   └── Services.png
├── tests/
│   ├── dependency-and-checklist.test.ts # Dependency resolver, storage, PII & i18n tests
│   └── services-foundation.test.ts     # Service dataset, search & privacy invariant tests
├── types/
│   ├── index.ts                        # Core service, fee & source TypeScript types
│   └── questionnaire.ts                # Questionnaire & checklist result types
├── .env.example                        # Environment configuration template
├── AGENTS.md                           # Repository Next.js agent guidelines
├── eslint.config.mjs                   # ESLint configuration
├── next.config.ts                      # Next.js config & HTTP security headers
├── package.json                        # Scripts & dependencies
└── tsconfig.json                       # TypeScript configuration
```

---

## 7. Quickstart & Local Setup

### Prerequisites
- Node.js `v20+` (or `v24+`)
- npm `v10+`

### Installation

```bash
# Navigate to the project directory
cd document-guide-india

# Install dependencies
npm install

# Copy environment configuration template (optional for Guest Mode)
cp .env.example .env.local

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Configuration

The MVP runs out of the box in **Guest Mode** with zero required database connections or API keys. See [.env.example](.env.example):

- `NEXT_PUBLIC_APP_URL` — Base URL used for application metadata (defaults to `http://localhost:3000`).
- `NODE_ENV` — `development` or `production`.
- `OPENAI_API_KEY` — *(Optional)* Enables LLM-phrased GuideBot responses grounded strictly in verified service data. Leave blank to use the built-in deterministic RAG responder.
- `DATABASE_URL` / `AUTH_SECRET` — Reserved in `.env.example` for post-MVP database and authentication phases; unused in the MVP.

---

## 8. Development, Linting & Testing

```bash
# Run automated unit tests (13 tests)
npm test

# Run TypeScript type checking
npx tsc --noEmit

# Run ESLint check
npm run lint

# Check dependency security advisories
npm audit

# Run production build
npm run build
```

> **Note for proxied/offline build environments:** Next.js 16 uses Turbopack by default (`npm run build`), which fetches Google Fonts (`Geist` / `Geist Mono`) during a cold build. If your environment sits behind a custom HTTPS proxy where Turbopack cannot reach `fonts.googleapis.com`, run `npx next build --webpack` to execute the production build cleanly via Node.js.

---

## 9. Security, Privacy & Disclaimer

1. **Independent Guidance Disclaimer:** DocumentGuide India is an **independent educational and citizen assistance project**. It is **NOT** affiliated with, authorized by, or endorsed by the Government of India, any State Government, or any government agency. Always verify final rules, fees, and local procedures on the linked official government portal before applying.
2. **State & Local Variations:** Services administered by State Governments, municipal bodies, or district authorities (such as Birth, Income, Domicile, Caste, and Character Certificates, or state RTO Driving Licence fees) vary across states and districts.
3. **Zero PII & Document Storage:** The platform operates strictly in **Guest Mode** (`localStorage` per service) and actively rejects 12-digit Aadhaar numbers, PAN patterns, OTPs, PINs, and passwords in both browser persistence and the GuideBot `/api/chat` endpoint.
4. **Static Verification & Human Review:** Requirements and links in the MVP are served read-only from curated TypeScript data files; no AI model can modify or publish requirements.

---

## 10. Product Roadmap

- **Foundation and service directory** — Completed.
- **Conditional questionnaire** — Completed.
- **Personalized document checklist** — Completed.
- **Document dependency chain** — Completed.
- **Guest-mode autosave and print** — Completed.
- **English/Hindi support** — Completed.
- **GuideBot** — Implemented.
- **MVP testing and deployment preparation** — Completed locally; deployment pending.
- **Database, full CMS, user accounts and advanced administration** — Future enhancements, not MVP requirements.
