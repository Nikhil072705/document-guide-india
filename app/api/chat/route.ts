import { NextRequest, NextResponse } from "next/server";
import { MVP_SERVICES } from "@/lib/sample-services";
import { ServiceItem } from "@/types";

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

// Sensitive PII detection patterns (never process or forward Aadhaar, PAN, OTP, passwords, DigiLocker PINs)
const AADHAAR_REGEX = /\b\d{4}\s?\d{4}\s?\d{4}\b/;
const PAN_REGEX = /\b[A-Z]{5}[0-9]{4}[A-Z]{1}\b/i;
const OTP_PASSWORD_REGEX = /\b(otp|password|passcode|digilocker\s*pin|pin\s*[:=]?\s*\d{4,6}|cvv)\b/i;

// Lightweight in-memory rate limiter per client IP (20 requests per 60 seconds)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") || "local-client";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now >= entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfterSec = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  entry.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function containsSensitivePii(text: string): boolean {
  return (
    AADHAAR_REGEX.test(text) ||
    PAN_REGEX.test(text) ||
    OTP_PASSWORD_REGEX.test(text)
  );
}

function findRelevantService(query: string): ServiceItem | null {
  const q = query.toLowerCase();

  const keywordMap: Array<{ id: string; terms: string[] }> = [
    { id: "pan-card", terms: ["pan", "e-pan", "epan", "49a", "form 93", "form 94", "form 95", "form 96", "cr-01", "cr-02", "protean", "utiitsl", "पैन", "ई-पैन", "फॉर्म 93"] },
    { id: "passport", terms: ["passport", "psk", "popsk", "tatkaal", "ecr", "non-ecr", "reissue", "36-page", "60-page", "पासपोर्ट", "तत्काल"] },
    { id: "aadhaar-update", terms: ["aadhaar", "aadhar", "uidai", "myaadhaar", "biometric", "mbu", "pvc", "आधार", "बायोमेट्रिक", "आधार मोबाइल", "पीवीसी"] },
    { id: "driving-licence", terms: ["driving", "licence", "license", "llr", "learner", "sarathi", "parivahan", "rto", "dl", "form 1a", "ड्राइविंग", "लाइसेंस", "लर्नर"] },
    { id: "voter-id", terms: ["voter", "epic", "election", "form 6", "form 8", "eci", "qualifying date", "मतदाता", "वोटर", "निर्वाचन"] },
    { id: "birth-certificate", terms: ["birth", "crs", "rbd", "newborn", "जन्म"] },
    { id: "income-certificate", terms: ["income", "salary", "ews", "patwari", "tehsil", "आय"] },
    { id: "domicile-certificate", terms: ["domicile", "residence", "निवास", "अधिवास"] },
    { id: "caste-certificate", terms: ["caste", "obc", "ncl", "creamy", "sc/st", "जाति"] },
    { id: "character-certificate", terms: ["character", "police", "pcc", "clearance", "cctns", "चरित्र", "पुलिस"] },
  ];

  for (const entry of keywordMap) {
    if (entry.terms.some((term) => q.includes(term))) {
      const found = MVP_SERVICES.find((s) => s.id === entry.id);
      if (found) return found;
    }
  }

  for (const s of MVP_SERVICES) {
    if (q.includes(s.name.toLowerCase()) || q.includes(s.id)) {
      return s;
    }
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIp(req);
    const rate = checkRateLimit(clientIp);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment before asking again." },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSec) },
        }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }

    const rawBody = body as { messages?: unknown; language?: unknown };
    const rawMessages = rawBody.messages;
    const language: "en" | "hi" = rawBody.language === "hi" ? "hi" : "en";

    if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
      return NextResponse.json({ error: "No messages provided" }, { status: 400 });
    }

    if (rawMessages.length > 25) {
      return NextResponse.json({ error: "Too many messages in conversation history" }, { status: 413 });
    }

    const messages: ChatMessage[] = [];
    for (const item of rawMessages) {
      if (
        !item ||
        typeof item !== "object" ||
        typeof (item as { content?: unknown }).content !== "string"
      ) {
        return NextResponse.json({ error: "Invalid message format" }, { status: 400 });
      }
      const role = (item as { role?: unknown }).role;
      const content = (item as { content: string }).content.trim();
      if (role !== "user" && role !== "assistant") {
        return NextResponse.json({ error: "Invalid message role" }, { status: 400 });
      }
      if (content.length > 1000) {
        return NextResponse.json({ error: "Message exceeds 1000 character limit" }, { status: 413 });
      }
      if (content.length > 0) {
        messages.push({ role, content });
      }
    }

    if (!messages.length) {
      return NextResponse.json({ error: "Empty message content" }, { status: 400 });
    }

    // 1. PRIVACY INVARIANT: Scan all user messages before any local processing or external LLM call
    const hasPii = messages
      .filter((m) => m.role === "user")
      .some((m) => containsSensitivePii(m.content));

    if (hasPii) {
      const piiWarning =
        language === "hi"
          ? "⚠️ **सुरक्षा चेतावनी:** कृपया गाइडबॉट के साथ कभी भी अपना आधार नंबर, पैन नंबर, बैंक विवरण, पासवर्ड, डिजिलॉकर पिन (DigiLocker PIN) या ओटीपी साझा न करें। आपकी गोपनीयता की सुरक्षा के लिए यह चैट संवेदनशील डेटा संग्रहीत या संसाधित नहीं करती है।\n\nकृपया केवल यह बताएं कि आपको किस सरकारी सेवा या दस्तावेज़ के नियमों की आवश्यकता है।"
          : "⚠️ **Security & Privacy Warning:** Please NEVER share your 12-digit Aadhaar number, PAN credentials, passwords, DigiLocker PINs, bank details, or OTPs with GuideBot. To protect citizen privacy, we do not process or store sensitive identification data.\n\nHow else can I guide you regarding official document requirements?";

      return NextResponse.json({
        reply: piiWarning,
        isWarning: true,
      });
    }

    const lastUserMessage = [...messages].reverse().find((m) => m.role === "user");
    const userQuery = lastUserMessage?.content || messages[messages.length - 1].content;

    // 2. RAG ENGINE: Identify relevant verified service (supports English & Hindi keywords)
    const matchedService = findRelevantService(userQuery);

    // If an OpenAI API Key is provided in environment, attempt OpenAI call with strict grounded context
    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey && apiKey.startsWith("sk-")) {
      try {
        const systemPrompt = `You are GuideBot, an informational Indian government document preparation assistant.
You strictly answer using ONLY curated government facts from the grounding data below. NEVER invent fees, forms, URLs, timelines, or state rules.
Rules:
- Clearly distinguish statutory/official rules from indicative timeline estimates and general guidance.
- Never claim an application has been submitted, approved, or filed—you only provide preparation guidance.
- Never ask for Aadhaar numbers, PAN numbers, OTPs, passwords, or DigiLocker PINs.
- If a detail depends on the user's State/UT or local authority (e.g., e-District fee, smart-card fee, municipal late fee, or police clearance fee), explicitly state that it varies by State/local body and advise confirming on the linked official portal.
- If the user asks about a service NOT in the 10 curated MVP services, state clearly that you do not have verified data for that service yet instead of guessing.
Always include:
1. Situation summary & applicable official form(s)
2. Required documents (✓ ...)
3. Fee schedule by channel/category (and state variation caveat if applicable)
4. Indicative timeline / statutory period
5. Official portal URL, source link(s), and last verified date
6. Brief reminder that this is informational guidance only and final confirmation should be checked on the official portal.
Format in ${language === "hi" ? "clean Hindi" : "clean English"}.
Grounding Service Data: ${JSON.stringify(matchedService || MVP_SERVICES.map((s) => ({ id: s.id, name: s.name, scope: s.scope, officialServiceUrl: s.officialServiceUrl })))}`;

        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              { role: "system", content: systemPrompt },
              ...messages.slice(-4),
            ],
            temperature: 0.2,
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const reply = data.choices[0]?.message?.content;
          if (reply) {
            return NextResponse.json({
              reply,
              matchedService: matchedService
                ? {
                    id: matchedService.id,
                    name: matchedService.name,
                    officialUrl: matchedService.officialServiceUrl,
                  }
                : undefined,
            });
          }
        }
      } catch {
        // Fall back gracefully to local deterministic verified RAG generator
      }
    }

    // 3. DETERMINISTIC VERIFIED RAG GENERATOR (Zero-hallucination baseline)
    if (matchedService) {
      const isHindi = language === "hi";
      const hasStateVariation =
        matchedService.scope === "STATE" || matchedService.scope === "CONCURRENT";

      const stateNote = hasStateVariation
        ? isHindi
          ? "\n\n**राज्य/स्थानीय भिन्नता सूचना:** यह सेवा राज्य/नगर निकाय पोर्टल के अधीन है, इसलिए शुल्क, पोर्टल लिंक और प्रक्रिया समय आपके राज्य या जिले के अनुसार भिन्न हो सकते हैं। आवेदन से पहले आधिकारिक पोर्टल पर पुष्टि अवश्य करें।"
          : "\n\n**State / Local Variation Notice:** Because this service is administered at the State/UT or local level, exact portals, stamp charges, and turnaround times vary by state. Verify final local rules on your official state portal before applying."
        : "";

      const feeTextHi = matchedService.fees.feeDisplayHi
        ? matchedService.fees.feeDisplayHi
        : matchedService.fees.governmentFee === 0
        ? "निःशुल्क (₹0)"
        : `₹${matchedService.fees.governmentFee}`;

      const feeTextEn = matchedService.fees.feeDisplayEn
        ? matchedService.fees.feeDisplayEn
        : matchedService.fees.governmentFee === 0
        ? "Free (₹0)"
        : `₹${matchedService.fees.governmentFee}`;

      const feeLines = matchedService.fees.feeBreakdown?.length
        ? "\n" +
          matchedService.fees.feeBreakdown
            .slice(0, 4)
            .map((item) =>
              isHindi
                ? `• ${item.channelHi}: **${item.totalFeeHi}**`
                : `• ${item.channelEn}: **${item.totalFeeEn}**`
            )
            .join("\n")
        : "";

      const sourceLinks = matchedService.sources?.length
        ? matchedService.sources
            .slice(0, 2)
            .map((s) => `[${s.sourceTitle}](${s.sourceUrl})`)
            .join(" | ")
        : matchedService.officialServiceUrl;

      const guidanceDisclaimer = isHindi
        ? "_सूचना: यह केवल दस्तावेज़ तैयारी मार्गदर्शन है—दस्तावेज़ गाइड कोई सरकारी आवेदन जमा नहीं करता। अंतिम नियम हमेशा आधिकारिक पोर्टल पर जांचें और कभी भी आधार/पैन नंबर, OTP या DigiLocker PIN साझा न करें।_"
        : "_Guidance Notice: This is informational preparation guidance only—DocumentGuide does not file or submit applications. Always confirm final rules on the official portal and never share Aadhaar/PAN numbers, OTPs, or DigiLocker PINs._";

      const reply = isHindi
        ? `### आपकी स्थिति: **${matchedService.name}** आवेदन

**आवश्यक दस्तावेज़ (Documents you need):**
${matchedService.requirementsSummary.map((r) => `✓ ${r}`).join("\n")}

**सरकारी शुल्क व श्रेणी विवरण (Official Fee & Breakdown):**
${feeTextHi} ${
            matchedService.fees.additionalChargesNote
              ? `*(${matchedService.fees.additionalChargesNote})*`
              : ""
          }${feeLines}

**अनुमानित समय-सीमा / वैधानिक अवधि (Timeline):**
${matchedService.processingTimeNote}

**सावधानियां (Common Mistakes to Avoid):**
${matchedService.commonMistakes.map((m) => `• ${m}`).join("\n")}${stateNote}

---
**आधिकारिक सरकारी पोर्टल:** ${matchedService.authority} (${matchedService.officialServiceUrl})
**संदर्भ स्रोत:** ${sourceLinks}
**सत्यापन तिथि:** ${matchedService.lastVerifiedAt.split("T")[0]}
${guidanceDisclaimer}`
        : `### Your Situation: **${matchedService.name}**

**Documents You Need:**
${matchedService.requirementsSummary.map((r) => `✓ ${r}`).join("\n")}

**Government Fee & Channel Breakdown:**
${feeTextEn} ${
            matchedService.fees.additionalChargesNote
              ? `*(${matchedService.fees.additionalChargesNote})*`
              : ""
          }${feeLines}

**Indicative Timeline / Statutory Period:**
${matchedService.processingTimeNote}

**Common Mistakes to Avoid:**
${matchedService.commonMistakes.map((m) => `• ${m}`).join("\n")}${stateNote}

---
**Official Government Portal:** ${matchedService.authority} (${matchedService.officialServiceUrl})
**Official Sources:** ${sourceLinks}
**Verified On:** ${matchedService.lastVerifiedAt.split("T")[0]}
${guidanceDisclaimer}`;

      return NextResponse.json({
        reply,
        matchedService: {
          id: matchedService.id,
          name: matchedService.name,
          officialUrl: matchedService.officialServiceUrl,
        },
      });
    }

    // Generic helpful prompt when query does not match a single verified service
    const defaultReply =
      language === "hi"
        ? `नमस्ते! मैं **गाइडबॉट** हूँ, भारतीय सरकारी सेवाओं का दस्तावेज़ सहायक।

मैं बिना अनुमान लगाए केवल निम्नलिखित 10 सत्यापित सेवाओं के आधिकारिक दस्तावेज़, सरकारी शुल्क और नियम बता सकता हूँ (यदि आपकी सेवा इस सूची में नहीं है, तो कृपया सीधे आधिकारिक सरकारी पोर्टल देखें):
• **पासपोर्ट** (नया या नवीनीकरण)
• **पैन कार्ड** (तत्काल ई-पैन या भौतिक कार्ड)
• **आधार अपडेट** (पता, मोबाइल, या बायोमेट्रिक्स)
• **ड्राइविंग लाइसेंस** (लर्नर या स्थायी डीएल)
• **मतदाता पहचान पत्र (Voter ID)**
• **जन्म प्रमाण पत्र**
• **आय प्रमाण पत्र**
• **मूल निवास प्रमाण पत्र (Domicile)**
• **जाति प्रमाण पत्र (SC/ST/OBC)**
• **चरित्र प्रमाण पत्र / पुलिस क्लीयरेंस**

आप किस सेवा के बारे में जानना चाहते हैं? उदाहरण: *"मुझे नया पासपोर्ट बनवाना है"* या *"पैन कार्ड के लिए क्या चाहिए?"*`
        : `Hello! I am **GuideBot**, your verified Indian government document assistant.

To avoid guesswork, I only provide verified requirements, official fees, and steps for these 10 MVP services (for other schemes, please verify directly on the relevant government portal):
• **Indian Passport** (Fresh or Renewal)
• **PAN Card** (Instant e-PAN or Physical Card)
• **Aadhaar Update** (Address, Mobile, or Biometrics)
• **Driving Licence** (Learner or Permanent DL)
• **Voter ID (EPIC Card)**
• **Birth Certificate**
• **Income Certificate**
• **Domicile / Residence Certificate**
• **Caste Certificate (SC/ST/OBC)**
• **Character Certificate / Police Clearance**

Which service do you need guidance on? You can ask: *"What documents do I need for a fresh passport?"* or *"How to get an Instant e-PAN?"*`;

    return NextResponse.json({ reply: defaultReply });
  } catch {
    return NextResponse.json(
      { error: "Internal chat processing error" },
      { status: 500 }
    );
  }
}
