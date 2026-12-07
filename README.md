# DocumentGuide India (दस्तावेज़ गाइड भारत)

> **"Know what you need before you go."**  
> A transparent, independent, citizen-first guidance platform helping Indian citizens navigate government document requirements, step-by-step processes, authentic fee structures, and verified official portals.

[![Next.js](https://img.shields.io/badge/Next.js-16.4.2-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4-38B2AC)](https://tailwindcss.com/)
[![Tests](https://img.shields.io/badge/Tests-Passing-brightgreen)](tests/)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](LICENSE)

---

## 1. The Problem We Solve

Millions of Indian citizens visit government offices (RTOs, Tehsildar offices, Passport Seva Kendras, Aadhaar Centers) or state online portals every day, only to be turned away because they were missing:
- A specific supporting address or identity document
- Mandatory photocopies or self-attestations
- Specific photo dimensions (background color, specifications)
- A registered mobile number for Aadhaar OTP
- A gazetted officer affidavit or court fee stamp
- An advance online appointment or payment receipt

Most existing websites either show **static, one-size-fits-all lists** that don't apply to a citizen's specific scenario, or are cluttered with advertisements, confusing jargon, and unverified third-party claims.

---

## 2. The Solution

**DocumentGuide India** replaces static lists with an **intelligent conditional guidance engine**:
1. Select a service (e.g. *PAN Card*).
2. Answer 2–3 brief scenario questions (e.g. *Fresh vs Reprint? Physical card or Instant e-PAN?*).
3. Generate a **Personalized Document Checklist** detailing exact requirements, original vs photocopy rules, and issuing authorities.
4. Track your readiness (**Have it**, **Need to obtain**, **Need to update**).
5. Seamlessly discover alternatives or prerequisite services if you are missing a document.
6. Apply directly on the **verified official government portal**.

---

## 3. Core Features (MVP)

- **10 Core Government Services:**
  1. PAN Card (New, Instant e-PAN, Reprint)
  2. Indian Passport (Fresh & Re-issue)
  3. Aadhaar Details & Biometrics Update
  4. Voter ID (Form 6 / EPIC Card)
  5. Driving Licence & Learner Licence (Sarathi)
  6. Birth Certificate (CRS / Municipal Corporation)
  7. Income Certificate (State Revenue / Tehsildar)
  8. Domicile / Residence Certificate (e-District / SDM)
  9. Caste Certificate (SC / ST / OBC)
  10. Character Certificate / Police Clearance (CCTNS)
- **7-Tier Source Verification & Trust Indicators:**
  - 🟢 **Verified recently**
  - 🟡 **Verification due**
  - 🔴 **Verification required**
  - ⚪ **Source unavailable**
- **Zero Document Storage Guarantee:** We never request, process, or store Aadhaar numbers, PAN credentials, or document uploads.
- **Tolerant Civic Search:** Tolerates abbreviations (`PAN`, `DL`, `EPIC`, `PCC`), misspellings, and multilingual synonyms.
- **Accessible Civic Theme:** High contrast, keyboard focus indicators, screen-reader friendly semantic HTML.

---

## 4. Tech Stack

- **Framework:** [Next.js 16 (App Router)](https://nextjs.org/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Testing:** Node.js native test runner with [tsx](https://github.com/privatenumber/tsx)
- **Database (Phase 2):** PostgreSQL + [Prisma ORM](https://www.prisma.io/)
- **AI/RAG (Phase 7):** GuideBot AI powered strictly by verified government gazettes

---

## 5. Project Directory Structure

```
/document-guide-india
├── app/                  # App Router: / (Home), /services, /about, /admin, /api/health
├── components/           # UI components (Button, Badge, Card, TrustBadge, SourceBadge)
├── config/               # Site configuration and global metadata
├── db/                   # Database schemas and Prisma client (Phase 2)
├── docs/                 # ARCHITECTURE.md, specifications, data source logs
├── features/             # Feature modules (Questionnaire, Checklist Engine)
├── lib/                  # Utilities and verified service registry
├── tests/                # Automated test suites
└── types/                # Domain TypeScript interfaces
```

---

## 6. Quickstart & Local Setup

### Prerequisites
- Node.js `v20+` or `v24+`
- npm `v10+`

### Installation
```bash
# Clone or navigate to the repository
cd document-guide-india

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## 7. Development, Linting & Testing

```bash
# Run ESLint check
npm run lint

# Run automated unit tests
npm test

# Run production build
npm run build
```

---

## 8. Security & Ethical Invariants

1. **Independent Civic Guidance:** DocumentGuide India is **NOT** a government website and does not claim official government endorsement.
2. **Zero PII Collection:** The platform operates in **Guest Mode** by default. We do not store sensitive personal identity numbers (Aadhaar, PAN, Passport numbers).
3. **Traceable Information:** Every requirement is linked to its official government source URL and verification timestamp.
4. **Human Review Before Publication:** AI models are never permitted to independently mutate or publish legal requirements.

---

## 9. Product Roadmap

- **Phase 1 (Completed):** Foundation, Next.js 16 + TypeScript, Tailwind CSS, Layout, Design Tokens, Services Directory, About & Trust Standards, Health API, Unit Tests.
- **Phase 2 (Next):** PostgreSQL schema, Prisma ORM integration, seed migrations for services, requirements, and sources.
- **Phase 3:** Conditional Rules Engine & Interactive Questionnaire Wizard.
- **Phase 4:** Document Readiness Tracker & "I Don't Have This Document" dependency graph.
- **Phase 5:** Admin Authentication, Role-Based Access Control (RBAC), and Gazette Verification Queue.
- **Phase 6:** Production Security Hardening & Rate Limiting.
- **Phase 7:** GuideBot AI Assistant (Strictly grounded RAG).
- **Phase 8:** Multilingual Localization (English & Hindi initial rollout).
- **Phase 9:** End-to-End Testing & WCAG 2.1 AA Accessibility Audit.
- **Phase 10:** Production Deployment & Continuous Uptime Monitoring.


## Screenshots

### Homepage
![Homepage](screenshots/Homepage.png)

### Government Services
![Services](screenshots/Services.png)

### Personalized Checklist
![Checklist](screenshots/Checklist.png)

### GuideBot
![GuideBot](screenshots/Guidebot.png)
