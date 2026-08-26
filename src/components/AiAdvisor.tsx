import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Send, Bot, User, Trash2, HelpCircle } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { Message } from "../types";
import { Language, LOCALES } from "../locales";

interface AiAdvisorProps {
  lang?: Language;
}

export function AiAdvisor({ lang = "ru" }: AiAdvisorProps) {
  const t = LOCALES[lang];

  const getInitialMessage = (l: Language): string => {
    switch (l) {
      case "en":
        return "💈 Welcome to APEX Lounge! I am your personal AI Stylist.\n\nAsk me any questions about choosing the perfect haircut for your face shape, proper beard care, or styling products. I will also help you select the ideal barber from our team. Great to meet you!";
      case "ky":
        return "💈 APEX салонуна кош келиңиздер! Мен сиздин жеке ИИ-стилистиңиз болом.\n\nБет формаңызга карап эң сонун чач кыркуу жасалгасын тандоо, сакалга кам көрүү же чач жасалгалоо куралдары тууралуу суроолорду бериңиз. Ошондой эле ылайыктуу мастерди таап берем. Таанышканыма кубанычтамын!";
      default:
        return "💈 Приветствую вас в салоне APEX! Я ваш персональный ИИ-стилист.\n\nЗадайте мне любой вопрос о подборе идеальной стрижки под форму вашего лица, правильном уходе за бородой или укладочных средствах. Я также помогу подобрать мастера из нашей команды под ваши задачи. Рад знакомству!";
    }
  };

  const getClearedMessage = (l: Language): string => {
    switch (l) {
      case "en":
        return "💈 Dialog history has been cleared. I am ready to advise you on haircuts, skincare, products, or our team again!";
      case "ky":
        return "💈 Маек тарыхы тазаланды. Сиздин чач кыркуу, кремдер же мастерлер тууралуу суроолоруңузга кайрадан жооп берүүгө даярмын!";
      default:
        return "💈 Стенд очищен. Я снова готов помочь вам с подбором стрижки, укладочных средств или мастера. Напишите ваш вопрос!";
    }
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial",
      sender: "ai",
      text: getInitialMessage(lang),
      timestamp: new Date(),
    },
  ]);

  // Update initial message if language changes and no conversation has started
  useEffect(() => {
    if (messages.length === 1) {
      setMessages([
        {
          id: "initial",
          sender: "ai",
          text: getInitialMessage(lang),
          timestamp: new Date(),
        },
      ]);
    }
  }, [lang]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const presetsByLang: Record<Language, string[]> = {
    ru: [
      "Какая стрижка подойдет для круглого лица?",
      "Что входит в PREMIUM APEX комплекс?",
      "Кто лучший мастер по королевскому бритью?",
      "Как ухаживать за густой жесткой бородой?",
    ],
    en: [
      "Which haircut fits a round face?",
      "What is included in the PREMIUM APEX complex?",
      "Who is the best master for royal shave?",
      "How to handle a thick tough beard?",
    ],
    ky: [
      "Төгөрөк бетке кайсы чач жасалгасы ылайыктуу?",
      "PREMIUM APEX топтомуна эмнелер кирет?",
      "Падышалык кыруу боюнча эң мыкты адис ким?",
      "Калың жана катуу сакалга кантип туура кам көрүү керек?",
    ],
  };

  const presets = presetsByLang[lang];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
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
          lang: lang, // Send current language code to advisor API
        }),
      });

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();
      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: data.reply,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error("Failed to connect to style advisor:", error);
      const errorMsg: Message = {
        id: `error-${Date.now()}`,
        sender: "ai",
        text: t.errorContact,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    const confirmMessage = lang === "en" 
      ? "Are you sure you want to clear your chat history with our AI Stylist?" 
      : lang === "ky" 
        ? "ИИ-Стилист менен болгон маек тарыхын тазалоону чын эле каалайсызбы?" 
        : "Вы действительно хотите удалить историю чата со стилистом?";
    
    if (confirm(confirmMessage)) {
      setMessages([
        {
          id: "initial",
          sender: "ai",
          text: getClearedMessage(lang),
          timestamp: new Date(),
        },
      ]);
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-charcoal-900 border border-charcoal-700 rounded-2xl overflow-hidden shadow-2xl relative">
      {/* Advisor Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-charcoal-700 bg-gradient-to-r from-charcoal-950 to-charcoal-900">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400">
            <Sparkles className="w-5 h-5 animate-pulse" />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border border-charcoal-900 rounded-full"></span>
          </div>
          <div>
            <h3 className="font-display text-sm tracking-widest text-gold-300 uppercase">{t.aiAdvisorTitle}</h3>
            <p className="text-[11px] text-charcoal-400">{lang === "en" ? "Intelligent Concierge Advisor" : lang === "ky" ? "Жасалма интеллект стил кеңешчиси" : "Интеллектуальный консьерж-советник"}</p>
          </div>
        </div>

        {messages.length > 1 && (
          <button
            onClick={handleClear}
            className="p-2 text-charcoal-400 hover:text-rose-400 transition-colors rounded-lg hover:bg-charcoal-800"
            title="Очистить диалог"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isAi = msg.sender === "ai";
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`flex gap-3 max-w-[85%] ${isAi ? "mr-auto" : "ml-auto flex-row-reverse"}`}
              >
                {/* Avatar */}
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center ${
                    isAi
                      ? "bg-gold-950 border-gold-800 text-gold-300"
                      : "bg-charcoal-700 border-charcoal-600 text-charcoal-200"
                  }`}
                >
                  {isAi ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>

                {/* Bubble */}
                <div
                  className={`px-4 py-3 rounded-2xl text-[14px] leading-relaxed relative ${
                    isAi
                      ? "bg-charcoal-800 text-charcoal-100 hover:bg-charcoal-800/90 border border-charcoal-800"
                      : "bg-gradient-to-tr from-gold-600 to-gold-400 text-charcoal-950 font-medium rounded-tr-none shadow-lg shadow-gold-500/5"
                  }`}
                >
                  {isAi ? (
                    <div className="markdown-body prose prose-invert max-w-none text-charcoal-200 space-y-1">
                      <ReactMarkdown>{msg.text}</ReactMarkdown>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  )}
                  <span
                    className={`block text-[10px] mt-1.5 ${
                      isAi ? "text-charcoal-400 text-left" : "text-charcoal-950/70 text-right"
                    }`}
                  >
                    {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Loading Indicator */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-3 max-w-[80%] mr-auto"
          >
            <div className="flex-shrink-0 w-8 h-8 rounded-full border bg-gold-950 border-gold-800 text-gold-300 flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-charcoal-800 border border-charcoal-800 px-4 py-3 rounded-2xl rounded-tl-none">
              <div className="flex items-center gap-1.5 pt-1.5 pb-1">
                <span className="w-2 h-2 bg-gold-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                <span className="w-2 h-2 bg-gold-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                <span className="w-2 h-2 bg-gold-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
              </div>
              <span className="text-[10px] text-charcoal-400">{t.advisorThinking}</span>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Preset Badges & Text Input */}
      <div className="p-4 border-t border-charcoal-700 bg-charcoal-950">
        {/* Preset chips */}
        {!isLoading && messages.length < 5 && (
          <div className="mb-3.5">
            <span className="flex items-center gap-1.5 text-xs text-charcoal-400 font-medium mb-2">
              <HelpCircle className="w-3.5 h-3.5 text-gold-400" />
              {lang === "en" ? "Try asking:" : lang === "ky" ? "Төмөндөгүлөрдү сурап көрүңүз:" : "Попробуйте спросить:"}
            </span>
            <div className="flex flex-wrap gap-1.5 max-h-[85px] overflow-y-auto pr-1">
              {presets.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(p)}
                  className="text-xs bg-charcoal-800 hover:bg-charcoal-700 active:bg-charcoal-700 border border-charcoal-700 text-charcoal-300 px-3 py-1.5 rounded-full transition-all text-left truncate max-w-full cursor-pointer"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder={t.advisorPlaceholder}
            className="flex-1 bg-charcoal-900 border border-charcoal-700 text-charcoal-100 placeholder-charcoal-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold-500 transition-colors disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="flex items-center justify-center w-11 h-11 rounded-xl bg-gold-500 hover:bg-gold-400 active:bg-gold-600 text-charcoal-950 font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
