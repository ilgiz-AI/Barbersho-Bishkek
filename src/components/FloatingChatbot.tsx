import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Bot, User, Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { Message } from "../types";
import { Language, LOCALES } from "../locales";

interface FloatingChatbotProps {
  lang?: Language;
}

export function FloatingChatbot({ lang = "ru" }: FloatingChatbotProps) {
  const t = LOCALES[lang];
  const [isOpen, setIsOpen] = useState(false);

  const getGreetingText = (l: Language) => {
    return LOCALES[l].chatbotGreeting;
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "float-initial",
      sender: "ai",
      text: getGreetingText(lang),
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto update initial greeting if language changes and the user hasn't typed anything
  useEffect(() => {
    if (messages.length === 1 && messages[0].sender === "ai") {
      setMessages([
        {
          id: "float-initial",
          sender: "ai",
          text: getGreetingText(lang),
          timestamp: new Date(),
        },
      ]);
    }
  }, [lang]);

  const presetsByLang: Record<Language, string[]> = {
    ru: [
      "🔥 Спец-комплекс PREMIUM APEX",
      "✂️ Стрижка под овальное лицо",
      "🧔 Как усмирить жесткую бороду?",
      "📅 Кто свободен сегодня?",
    ],
    en: [
      "🔥 PREMIUM APEX Combo",
      "✂️ Cut for oval face shape",
      "🧔 Soften tough beard?",
      "📅 Who is free today?",
    ],
    ky: [
      "🔥 PREMIUM APEX топтому",
      "✂️ Сүйрү бетке чач жасалга",
      "🧔 Катуу сакалды жумшартуу?",
      "📅 Ким бош бүгүн?",
    ],
  };

  const presets = presetsByLang[lang];

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
    }
  }, [isOpen]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: Message = {
      id: `fuser-${Date.now()}`,
      sender: "user",
      text: text.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/gemini/advisor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: messages.concat(userMsg),
          userPrompt: userMsg.text,
          lang: lang,
        }),
      });

      if (!response.ok) throw new Error("Network error");
      const data = await response.json();

      const aiMsg: Message = {
        id: `fai-${Date.now()}`,
        sender: "ai",
        text: data.reply,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      const errorMsg: Message = {
        id: `ferr-${Date.now()}`,
        sender: "ai",
        text: t.errorContact,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans select-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute bottom-16 right-0 w-[90vw] sm:w-[380px] h-[520px] bg-charcoal-900 border border-gold-500/30 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-charcoal-950 to-charcoal-900 border-b border-charcoal-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative w-8 h-8 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
                  <Sparkles className="w-4 h-4 animate-pulse" />
                  <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 border border-charcoal-900 rounded-full"></span>
                </div>
                <div>
                  <h4 className="font-display text-xs tracking-widest text-gold-300 uppercase leading-none">
                    {lang === "en" ? "APEX Concierge" : lang === "ky" ? "APEX Кеңешчиси" : "APEX Консьерж"}
                  </h4>
                  <p className="text-[10px] text-charcoal-400 mt-1">
                    {lang === "en" ? "AI Stylist Online" : lang === "ky" ? "Жасалма Интеллект Онлайн" : "ИИ Стилист Онлайн"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-charcoal-400 hover:text-white transition-colors hover:bg-charcoal-800 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Message window */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-gradient-to-b from-charcoal-950/20 to-charcoal-900">
              {messages.map((msg) => {
                const isAi = msg.sender === "ai";
                return (
                  <div
                    key={msg.id}
                    className={`flex gap-2.5 max-w-[85%] ${isAi ? "mr-auto text-left" : "ml-auto text-right flex-row-reverse"}`}
                  >
                    <div
                      className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center text-[10px] ${
                        isAi
                          ? "bg-gold-950 border-gold-800 text-gold-300"
                          : "bg-charcoal-700 border-charcoal-600 text-charcoal-200"
                      }`}
                    >
                      {isAi ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                    </div>

                    <div
                      className={`px-3 py-2.5 rounded-xl text-xs leading-relaxed ${
                        isAi
                          ? "bg-charcoal-800 text-charcoal-100 border border-charcoal-700/50"
                          : "bg-gold-500 text-charcoal-950 font-medium rounded-tr-none"
                      }`}
                    >
                      {isAi ? (
                        <div className="markdown-body text-charcoal-200 space-y-1">
                          <ReactMarkdown>{msg.text}</ReactMarkdown>
                        </div>
                      ) : (
                        <p className="whitespace-pre-wrap">{msg.text}</p>
                      )}
                      <span
                        className={`block text-[9px] mt-1 ${isAi ? "text-charcoal-400 text-left" : "text-charcoal-950/60 text-right"}`}
                      >
                        {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex gap-2.5 max-w-[80%] mr-auto text-left">
                  <div className="flex-shrink-0 w-7 h-7 rounded-full border bg-gold-950 border-gold-800 text-gold-300 flex items-center justify-center">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-charcoal-800/80 border border-charcoal-800 px-3 py-2 rounded-xl flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Footer Form with presets */}
            <div className="p-3 bg-charcoal-950 border-t border-charcoal-800 space-y-2.5">
              {!isLoading && messages.length < 4 && (
                <div className="flex flex-wrap gap-1">
                  {presets.map((p, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(p.replace(/^[^\s]+\s+/, ""))}
                      className="text-[10px] bg-charcoal-800 border border-charcoal-700/70 hover:border-gold-500/30 text-charcoal-300 px-2 py-1 rounded-lg transition-all text-left truncate max-w-full cursor-pointer"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(input);
                }}
                className="flex gap-1.5"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t.advisorPlaceholder}
                  className="flex-1 bg-charcoal-900 border border-charcoal-700 rounded-lg px-3 py-2 text-xs text-charcoal-100 placeholder-charcoal-500 focus:outline-none focus:border-gold-500 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="bg-gold-500 hover:bg-gold-400 active:bg-gold-600 text-charcoal-950 p-2 rounded-lg transition-all disabled:opacity-40 cursor-pointer flex items-center justify-center font-bold"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-gold-600 to-gold-400 text-charcoal-950 flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 hover:from-gold-500 hover:to-gold-300 transition-all cursor-pointer border border-gold-300/20 group"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 45, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="w-6 h-6 stroke-[2.5]" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -45, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative"
            >
              <MessageSquare className="w-6 h-6 stroke-[2.5]" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-rose-500 border-2 border-gold-400 rounded-full text-[9px] font-bold text-white flex items-center justify-center animate-bounce">
                  {unreadCount}
                </span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        <span className="absolute inset-0 rounded-full bg-gold-400/10 blur group-hover:scale-110 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
      </button>
    </div>
  );
}
