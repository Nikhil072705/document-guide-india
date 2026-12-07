"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles,
  X,
  Send,
  Bot,
  User,
  Lock,
  Maximize2,
  Minimize2,
  ExternalLink,
  FileCheck2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  matchedService?: {
    id: string;
    name: string;
    officialUrl: string;
  };
}

let messageCounter = 0;
function nextId(): string {
  messageCounter += 1;
  return `msg_${messageCounter}`;
}

export function GuideBotWidget() {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const initialMessageEn =
    "Hello! I am GuideBot. Ask me about required documents, government fees, or procedures for any of our 10 verified services (Passport, PAN, Aadhaar, Driving Licence, etc.).";
  const initialMessageHi =
    "नमस्ते! मैं गाइडबॉट हूँ। आप मुझसे किसी भी सत्यापित सेवा (पासपोर्ट, पैन, आधार, ड्राइविंग लाइसेंस आदि) के आवश्यक दस्तावेज़ों, सरकारी शुल्क या प्रक्रिया के बारे में पूछ सकते हैं।";

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      role: "assistant",
      content: language === "hi" ? initialMessageHi : initialMessageEn,
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage.trim();
    if (!text || isLoading) return;

    const userMsg: Message = {
      id: nextId(),
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          language,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const botMsg: Message = {
          id: nextId(),
          role: "assistant",
          content: data.reply,
          matchedService: data.matchedService,
        };
        setMessages((prev) => [...prev, botMsg]);
      } else {
        const errMsg: Message = {
          id: nextId(),
          role: "assistant",
          content:
            language === "hi"
              ? "क्षमा करें, उत्तर प्राप्त करने में समस्या हुई। कृपया पुनः प्रयास करें।"
              : "I apologize, there was an error processing your query. Please try again.",
        };
        setMessages((prev) => [...prev, errMsg]);
      }
    } catch {
      const errMsg: Message = {
        id: nextId(),
        role: "assistant",
        content:
          language === "hi"
            ? "कनेक्शन त्रुटि। कृपया अपना इंटरनेट जांचें।"
            : "Connection error. Please check your internet connection.",
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    {
      en: "What documents for a fresh passport?",
      hi: "नए पासपोर्ट के लिए क्या दस्तावेज़ चाहिए?",
    },
    {
      en: "How to get an Instant e-PAN (Free)?",
      hi: "निःशुल्क तत्काल ई-पैन कैसे बनाएं?",
    },
    {
      en: "How to update address on Aadhaar?",
      hi: "आधार में पता कैसे अपडेट करें?",
    },
    {
      en: "Driving licence learner requirements?",
      hi: "लर्नर ड्राइविंग लाइसेंस के लिए क्या चाहिए?",
    },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-50 print:hidden flex flex-col items-end">
      {/* Expanded Chat Window */}
      {isOpen && (
        <div
          className={`bg-white rounded-2xl shadow-2xl border border-slate-300 flex flex-col overflow-hidden transition-all duration-200 mb-3 ${
            isExpanded
              ? "w-[95vw] sm:w-[540px] h-[80vh] max-h-[700px]"
              : "w-[92vw] sm:w-[400px] h-[550px] max-h-[85vh]"
          }`}
          role="dialog"
          aria-label="GuideBot Chat Window"
        >
          {/* Header */}
          <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between border-b border-slate-800 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
                <Bot className="w-5 h-5 text-slate-950" />
              </div>
              <div>
                <h3 className="font-bold text-sm leading-tight flex items-center gap-1.5">
                  GuideBot
                  <span className="text-[10px] font-semibold bg-emerald-950 text-emerald-400 px-1.5 py-0.2 rounded border border-emerald-800">
                    🟢 Verified RAG
                  </span>
                </h3>
                <span className="text-[11px] text-slate-400">
                  {language === "hi"
                    ? "सत्यापित सरकारी दस्तावेज़ सहायक"
                    : "Verified Government Guidance"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-1.5 text-slate-400 hover:text-white rounded-md hover:bg-slate-800 cursor-pointer"
                title={isExpanded ? "Minimize" : "Maximize"}
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-md hover:bg-slate-800 cursor-pointer"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Privacy Disclaimer Strip (Section 22) */}
          <div className="bg-amber-50 px-3 py-1.5 border-b border-amber-200 text-[11px] text-amber-900 flex items-center gap-1.5 shrink-0">
            <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            <span className="leading-tight">
              {language === "hi"
                ? "सुरक्षा सूचना: कभी भी आधार, पैन, पासवर्ड या ओटीपी साझा न करें।"
                : "Privacy: Never share Aadhaar, PAN numbers, passwords, or OTPs."}
            </span>
          </div>

          {/* Message History */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs bg-slate-50/50">
            {messages.map((msg) => {
              const isBot = msg.role === "assistant";
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2 ${
                    isBot ? "justify-start" : "justify-end"
                  }`}
                >
                  {isBot && (
                    <div className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-3.5 h-3.5 text-amber-400" />
                    </div>
                  )}

                  <div
                    className={`rounded-2xl px-3.5 py-2.5 max-w-[85%] whitespace-pre-wrap leading-relaxed shadow-xs space-y-2 ${
                      isBot
                        ? "bg-white text-slate-900 border border-slate-200"
                        : "bg-slate-900 text-white"
                    }`}
                  >
                    <div>
                      {msg.id === "init"
                        ? language === "hi"
                          ? initialMessageHi
                          : initialMessageEn
                        : msg.content}
                    </div>
                    {isBot && msg.matchedService && (
                      <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
                        <Link
                          href={`/services/${msg.matchedService.id}`}
                          onClick={() => setIsOpen(false)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold bg-slate-900 text-white px-2.5 py-1 rounded-md hover:bg-slate-800 transition-colors"
                        >
                          <FileCheck2 className="w-3 h-3 text-amber-400" />
                          <span>{language === "hi" ? "चेकलिस्ट खोलें" : "Open Checklist"}</span>
                        </Link>
                        {msg.matchedService.officialUrl && (
                          <a
                            href={msg.matchedService.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-md hover:bg-emerald-100 transition-colors"
                          >
                            <span>{language === "hi" ? "आधिकारिक पोर्टल" : "Official Portal"}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {!isBot && (
                    <div className="w-6 h-6 rounded-full bg-slate-300 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-center gap-2 text-xs text-slate-500 italic p-2">
                <Bot className="w-4 h-4 text-slate-400 animate-spin" />
                <span>
                  {language === "hi"
                    ? "गाइडबॉट सत्यापित जानकारी खोज रहा है..."
                    : "GuideBot is retrieving verified government guidance..."}
                </span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Pills */}
          <div className="p-2 border-t border-slate-200 bg-white shrink-0 overflow-x-auto flex gap-1.5">
            {quickPrompts.map((q, idx) => {
              const promptText = language === "hi" ? q.hi : q.en;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSendMessage(promptText)}
                  className="whitespace-nowrap bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] px-2.5 py-1 rounded-full border border-slate-200 font-medium cursor-pointer transition-colors"
                >
                  {promptText}
                </button>
              );
            })}
          </div>

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={
                language === "hi"
                  ? "दस्तावेज़ों या सरकारी सेवा के बारे में पूछें..."
                  : "Ask about documents, fees, or steps..."
              }
              className="flex-1 text-xs px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white text-slate-900"
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="sm"
              disabled={!inputMessage.trim() || isLoading}
              className="px-3 bg-slate-900 text-white cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </Button>
          </form>
        </div>
      )}

      {/* Trigger Floating Action Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 bg-slate-950 text-white hover:bg-slate-800 shadow-xl border border-slate-700/80 rounded-full px-4 py-2.5 font-semibold text-xs transition-all hover:scale-105 cursor-pointer group"
          aria-label="Open GuideBot AI Assistant"
        >
          <div className="w-6 h-6 rounded-full bg-amber-400 flex items-center justify-center text-slate-950">
            <Sparkles className="w-3.5 h-3.5 text-slate-950" />
          </div>
          <span className="flex items-center gap-1.5 font-bold">
            {language === "hi" ? "गाइडबॉट से पूछें" : "Ask GuideBot AI"}
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
          </span>
        </button>
      )}
    </div>
  );
}
