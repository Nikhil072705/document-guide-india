import { NextRequest, NextResponse } from "next/server";
import { MVP_SERVICES } from "@/lib/sample-services";
import { ServiceItem } from "@/types";

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

// Sensitive PII detection patterns
const AADHAAR_REGEX = /\b\d{4}\s?\d{4}\s?\d{4}\b/;
const PAN_REGEX = /\b[A-Z]{5}[0-9]{4}[A-Z]{1}\b/i;
const OTP_PASSWORD_REGEX = /\b(otp|password|passcode|pin|cvv)\b/i;

function findRelevantService(query: string): ServiceItem | null {
  const q = query.toLowerCase();

  for (const s of MVP_SERVICES) {
    if (
      q.includes(s.name.toLowerCase()) ||
      q.includes(s.id) ||
      (q.includes("pan") && s.id === "pan-card") ||
      (q.includes("passport") && s.id === "passport") ||
      (q.includes("aadhaar") && s.id === "aadhaar-update") ||
      (q.includes("aadhar") && s.id === "aadhaar-update") ||
      (q.includes("dl") && s.id === "driving-licence") ||
      (q.includes("licence") && s.id === "driving-licence") ||
      (q.includes("license") && s.id === "driving-licence") ||
      (q.includes("driving") && s.id === "driving-licence") ||
      (q.includes("voter") && s.id === "voter-id") ||
      (q.includes("epic") && s.id === "voter-id") ||
      (q.includes("birth") && s.id === "birth-certificate") ||
      (q.includes("income") && s.id === "income-certificate") ||
      (q.includes("domicile") && s.id === "domicile-certificate") ||
      (q.includes("residence") && s.id === "domicile-certificate") ||
      (q.includes("caste") && s.id === "caste-certificate") ||
      (q.includes("police") && s.id === "character-certificate") ||
      (q.includes("character") && s.id === "character-certificate")
    ) {
      return s;
    }
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages: ChatMessage[] = body.messages || [];
    const language: "en" | "hi" = body.language || "en";

    if (!messages.length) {
      return NextResponse.json({ error: "No messages provided" }, { status: 400 });
    }

    const lastMessage = messages[messages.length - 1];
    const userQuery = lastMessage.content || "";

    // 1. PRIVACY INVARIANT: Check for sensitive credentials
    if (
      AADHAAR_REGEX.test(userQuery) ||
      PAN_REGEX.test(userQuery) ||
      OTP_PASSWORD_REGEX.test(userQuery)
    ) {
      const piiWarning =
        language === "hi"
          ? "⚠️ **सुरक्षा चेतावनी:** कृपया गाइडबॉट के साथ कभी भी अपना आधार नंबर, पैन नंबर, बैंक विवरण, पासवर्ड या ओटीपी साझा न करें। आपकी गोपनीयता की सुरक्षा के लिए यह चैट संवेदनशील डेटा संग्रहीत नहीं करती है।\n\nकृपया केवल यह बताएं कि आपको किस सरकारी सेवा या दस्तावेज़ के नियमों की आवश्यकता है।"
          : "⚠️ **Security & Privacy Warning:** Please NEVER share your 12-digit Aadhaar number, PAN credentials, passwords, bank details, or OTPs with GuideBot. To protect citizen privacy, we do not process or store sensitive identification data.\n\nHow else can I guide you regarding official document requirements?";

      return NextResponse.json({
        reply: piiWarning,
        isWarning: true,
      });
    }

    // 2. RAG ENGINE: Identify relevant verified service
    const matchedService = findRelevantService(userQuery);

    // If an OpenAI API Key is provided in environment, attempt OpenAI call with strict grounded context
    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey && apiKey.startsWith("sk-")) {
      try {
        const systemPrompt = `You are GuideBot, an expert Indian government document assistant.
You strictly answer using ONLY verified government facts. NEVER hallucinate fees, fake portals, or unverified requirements.
Always include:
1. Exact situation summary
2. Mandatory documents (✓ ...)
3. Official Government Fee
4. Timeline
5. Official source URL
Format in ${language === "hi" ? "clean Hindi" : "clean English"}.
Grounding Service Data: ${JSON.stringify(matchedService || MVP_SERVICES.slice(0, 3))}`;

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
            return NextResponse.json({ reply, matchedService });
          }
        }
      } catch {
        // Fall back gracefully to local deterministic verified RAG generator
      }
    }

    // 3. DETERMINISTIC VERIFIED RAG GENERATOR (Zero-hallucination baseline)
    if (matchedService) {
      const isHindi = language === "hi";

      const reply = isHindi
        ? `### आपकी स्थिति: **${matchedService.name}** आवेदन

**आवश्यक दस्तावेज़ (Documents you need):**
${matchedService.requirementsSummary.map((r) => `✓ ${r}`).join("\n")}

**सरकारी शुल्क (Official Fee):**
${matchedService.fees.governmentFee === 0 ? "निःशुल्क (₹0)" : `₹${matchedService.fees.governmentFee}`} ${
            matchedService.fees.additionalChargesNote
              ? `*(${matchedService.fees.additionalChargesNote})*`
              : ""
          }

**अनुमानित समय-सीमा (Timeline):**
${matchedService.processingTimeNote}

**सावधानियां (Common Mistakes to Avoid):**
${matchedService.commonMistakes.map((m) => `• ${m}`).join("\n")}

---
**आधिकारिक सरकारी पोर्टल:** [${matchedService.authority}](${matchedService.officialServiceUrl})  
**सत्यापन तिथि:** ${matchedService.lastVerifiedAt.split("T")[0]}`
        : `### Your Situation: **${matchedService.name}**

**Documents You Need:**
${matchedService.requirementsSummary.map((r) => `✓ ${r}`).join("\n")}

**Government Fee:**
${matchedService.fees.governmentFee === 0 ? "Free (₹0)" : `₹${matchedService.fees.governmentFee}`} ${
            matchedService.fees.additionalChargesNote
              ? `*(${matchedService.fees.additionalChargesNote})*`
              : ""
          }

**Expected Processing Timeline:**
${matchedService.processingTimeNote}

**Common Mistakes to Avoid:**
${matchedService.commonMistakes.map((m) => `• ${m}`).join("\n")}

---
**Official Government Portal:** [${matchedService.authority}](${matchedService.officialServiceUrl})  
**Verified On:** ${matchedService.lastVerifiedAt.split("T")[0]}`;

      return NextResponse.json({
        reply,
        matchedService: {
          id: matchedService.id,
          name: matchedService.name,
          officialUrl: matchedService.officialServiceUrl,
        },
      });
    }

    // Generic helpful prompt when query does not match a single service
    const defaultReply =
      language === "hi"
        ? `नमस्ते! मैं **गाइडबॉट** हूँ, भारतीय सरकारी सेवाओं का दस्तावेज़ सहायक। 

मैं आपको निम्नलिखित 10 सत्यापित सेवाओं के आधिकारिक दस्तावेज़, सरकारी शुल्क और नियम बता सकता हूँ:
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

I can guide you through the exact requirements, official fees, and step-by-step processes for:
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
