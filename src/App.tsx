import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Scissors,
  MapPin,
  Clock,
  Phone,
  Sparkles,
  Award,
  Coffee,
  Heart,
  TrendingUp,
  Instagram,
  Compass,
  Star
} from "lucide-react";
import { Booking, Master } from "./types";
import { MASTERS, SERVICES } from "./data";
import { AiAdvisor } from "./components/AiAdvisor";
import { BookingWizard } from "./components/BookingWizard";
import { MyAppointments } from "./components/MyAppointments";
import { HaircutVisualizer } from "./components/HaircutVisualizer";
import { GmpMap } from "./components/GmpMap";
import { FloatingChatbot } from "./components/FloatingChatbot";
import { Language, LOCALES } from "./locales";

export default function App() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [lang, setLang] = useState<Language>("ru");

  // Safely read from localStorage inside useEffect to prevent SSR/hydration mismatch
  useEffect(() => {
    const saved = localStorage.getItem("apex_bookings");
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse bookings from localStorage:", e);
      }
    }

    const savedLang = localStorage.getItem("apex_lang") as Language;
    if (savedLang === "ru" || savedLang === "en" || savedLang === "ky") {
      setLang(savedLang);
    }
  }, []);

  const handleLanguageChange = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem("apex_lang", newLang);
  };

  const handleBookingSuccess = (newBooking: Booking) => {
    const updated = [newBooking, ...bookings];
    setBookings(updated);
    localStorage.setItem("apex_bookings", JSON.stringify(updated));
  };

  const handleCancelBooking = (bookingId: string) => {
    const confirmMessage = lang === "en" 
      ? "Are you sure you want to cancel your appointment at APEX?" 
      : lang === "ky" 
        ? "APEX-теги жазылууну жокко чыгарууну чын эле каалайсызбы?" 
        : "Вы действительно хотите отменить вашу запись в APEX?";

    if (confirm(confirmMessage)) {
      const updated = bookings.filter((b) => b.id !== bookingId);
      setBookings(updated);
      localStorage.setItem("apex_bookings", JSON.stringify(updated));
    }
  };

  const t = LOCALES[lang];

  return (
    <div className="min-h-screen bg-charcoal-950 text-charcoal-100 flex flex-col selection:bg-gold-500 selection:text-charcoal-950 font-sans">
      {/* Top Luxury Shelf Notification */}
      <div className="bg-charcoal-900 border-b border-charcoal-800 text-[10px] md:text-xs font-mono py-2 px-4 text-center tracking-widest text-gold-400 flex flex-wrap justify-center items-center gap-x-6 gap-y-1">
        <span className="flex items-center gap-1.5 justify-center">
          <MapPin className="w-3.5 h-3.5 text-gold-500" />
          {t.topAddress}
        </span>
        <span className="hidden sm:inline text-charcoal-700">|</span>
        <span className="flex items-center gap-1.5 justify-center">
          <Clock className="w-3.5 h-3.5 text-gold-500" />
          {t.topHours}
        </span>
        <span className="hidden sm:inline text-charcoal-700">|</span>
        <span className="flex items-center gap-1.5 justify-center">
          <Phone className="w-3.5 h-3.5 text-gold-500" />
          {t.topPhone}
        </span>
      </div>

      {/* Elegant Header */}
      <header className="sticky top-0 z-50 bg-charcoal-950/95 backdrop-blur-md border-b border-charcoal-900 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-gradient-to-tr from-gold-600 to-gold-400 text-charcoal-950 flex items-center justify-center font-bold relative group">
              <Scissors className="w-4.5 h-4.5" />
              <div className="absolute inset-0 rounded-full bg-gold-400/20 blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </span>
            <div>
              <h1 className="font-display font-medium text-lg tracking-[0.25em] text-white leading-none">
                APEX
              </h1>
              <span className="text-[9px] uppercase tracking-[0.3em] font-mono text-gold-500 block mt-0.5">
                BARBER STUDIO & LOUNGE
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-[11px] font-mono tracking-widest uppercase text-charcoal-400">
            <a href="#services" className="hover:text-gold-300 transition-colors">{t.menuServices}</a>
            <a href="#masters" className="hover:text-gold-300 transition-colors">{t.menuMasters}</a>
            <a href="#booking" className="text-gold-400 hover:text-gold-300 transition-colors flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-ping"></span>
              {lang === "en" ? "BOOK NOW" : lang === "ky" ? "ЖАЗЫЛУУ" : "Записаться"}
            </a>
            <a href="#haircut-visualizer" className="hover:text-gold-300 transition-colors flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-gold-500 animate-pulse" />
              {lang === "en" ? "AI TRY-ON" : lang === "ky" ? "ИИ ПРИМЕРКА" : "ИИ ПРИМЕРКА"}
            </a>
            <a href="#advisor" className="hover:text-gold-300 transition-colors">{t.menuAdvisor}</a>
          </nav>

          <div className="flex items-center gap-3">
            {/* Language Selection controls */}
            <div className="flex items-center gap-1 bg-charcoal-900 border border-charcoal-800 rounded-lg p-0.5">
              <button
                onClick={() => handleLanguageChange("ru")}
                className={`px-2 py-1 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                  lang === "ru" ? "bg-gold-500 text-charcoal-950" : "text-charcoal-400 hover:text-white"
                }`}
              >
                RU
              </button>
              <button
                onClick={() => handleLanguageChange("en")}
                className={`px-2 py-1 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                  lang === "en" ? "bg-gold-500 text-charcoal-950" : "text-charcoal-400 hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => handleLanguageChange("ky")}
                className={`px-2 py-1 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                  lang === "ky" ? "bg-gold-500 text-charcoal-950" : "text-charcoal-400 hover:text-white"
                }`}
              >
                KY
              </button>
            </div>

            <a
              href="#booking"
              className="text-[11px] font-mono tracking-wider bg-gold-500 hover:bg-gold-400 active:bg-gold-600 text-charcoal-950 font-bold px-4 py-2 rounded-lg transition-all"
            >
              {t.onlineBookingBtn}
            </a>
          </div>
        </div>
      </header>

      {/* Premium Hero Section */}
      <section className="relative overflow-hidden py-16 px-6 border-b border-charcoal-900 bg-gradient-to-b from-charcoal-950 via-charcoal-900/60 to-charcoal-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero left details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-gold-950/40 border border-gold-800/30 text-gold-300 text-xs px-3.5 py-1.5 rounded-full font-mono">
              <Award className="w-4 h-4 text-gold-500" />
              {t.heroSub}
            </div>

            <h2 className="font-serif text-3xl md:text-5xl lg:text-[44px] xl:text-[52px] text-white tracking-tight leading-[1.1] font-semibold">
              {t.heroTitle1} <br className="hidden md:inline" />
              <span className="font-display italic text-gradient bg-gradient-to-tr from-gold-400 to-gold-200 bg-clip-text text-transparent">
                {t.heroTitle2}
              </span>
            </h2>

            <p className="text-sm md:text-base text-charcoal-300 leading-relaxed max-w-xl font-light">
              {t.heroDesc}
            </p>

            {/* Core virtues */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg">
              <div className="p-3.5 rounded-2xl bg-charcoal-900/40 border border-charcoal-800/60 flex flex-col items-center text-center">
                <Coffee className="w-5 h-5 text-gold-400 mb-1.5" />
                <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-charcoal-200">{t.barFeature}</span>
                <span className="text-[9px] text-charcoal-400 mt-0.5">{lang === "en" ? "Whiskey & Coffee" : lang === "ky" ? "Виски жана Кофе" : "Виски и кофе"}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-charcoal-900/40 border border-charcoal-800/60 flex flex-col items-center text-center">
                <Heart className="w-5 h-5 text-gold-400 mb-1.5" />
                <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-charcoal-200">{t.spaFeature}</span>
                <span className="text-[9px] text-charcoal-400 mt-0.5">{lang === "en" ? "Peel-off masks" : lang === "ky" ? "Кара маскалар" : "Черные маски"}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-charcoal-900/40 border border-charcoal-800/60 flex flex-col items-center text-center">
                <Sparkles className="w-5 h-5 text-gold-400 mb-1.5" />
                <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-charcoal-200">{t.aiFeature}</span>
                <span className="text-[9px] text-charcoal-400 mt-0.5">{lang === "en" ? "Intelligent advice" : lang === "ky" ? "Акылдуу кеңеш" : "Умный совет"}</span>
              </div>
            </div>
          </div>

          {/* Hero right: Showcase image */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/10 to-transparent blur-3xl opacity-30"></div>
            <div className="relative rounded-2xl overflow-hidden border border-charcoal-800 aspect-[4/3] bg-charcoal-900">
              <img
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800"
                alt="APEX Barber Studio Interior"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/20 to-transparent flex flex-col justify-end p-6">
                <span className="font-mono text-[9px] uppercase tracking-widest text-gold-400 font-bold">
                  {lang === "en" ? "PATRIARCH PONDS" : lang === "ky" ? "ПАТРИАРХ КӨЛДӨРҮ" : "ПРИВАТНЫЙ САЛОН"}
                </span>
                <h4 className="font-display text-sm uppercase text-white tracking-widest mt-1">{t.interiorTitle}</h4>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Main Feature Layout Grid */}
      <main className="max-w-7xl mx-auto px-6 py-12 flex-1 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Services lists + Online Booking Engine */}
        <section id="services" className="lg:col-span-7 space-y-8 scroll-mt-24">
          <div>
            <span className="text-xs uppercase tracking-widest text-gold-400 font-mono font-medium block mb-1">
              {lang === "en" ? "Secure your slot" : lang === "ky" ? "Визит брондоо" : "Бронирование визита"}
            </span>
            <h2 className="font-display font-medium text-2xl tracking-wider text-white uppercase">
              {t.wizardTitle}
            </h2>
            <p className="text-xs text-charcoal-400 leading-relaxed mt-1 max-w-md">
              {t.wizardDesc}
            </p>
          </div>

          <BookingWizard lang={lang} onBookingSuccess={handleBookingSuccess} />

          {/* Display Masters Portfolio */}
          <div id="masters" className="pt-4 scroll-mt-24">
            <div className="mb-4">
              <span className="text-xs uppercase tracking-widest text-gold-400 font-mono font-medium">{t.teamSub}</span>
              <h3 className="font-display text-lg text-white uppercase tracking-wider">{t.teamTitle}</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MASTERS.map((m) => {
                const lName = lang === "en" ? m.nameEn : lang === "ky" ? m.nameKy : m.name;
                const lRole = lang === "en" ? m.roleEn : lang === "ky" ? m.roleKy : m.role;
                const lSpecsByLang = lang === "en" ? m.specialtiesEn : lang === "ky" ? m.specialtiesKy : m.specialties;

                return (
                  <div key={m.id} className="bg-charcoal-900/40 p-4 border border-charcoal-800/60 rounded-xl flex gap-3.5 items-start">
                    <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-charcoal-950">
                      <img src={m.avatarUrl} alt={lName} referrerPolicy="no-referrer" className="w-full h-full object-cover grayscale opacity-90" />
                    </div>
                    <div>
                      <h5 className="font-display font-semibold text-xs uppercase tracking-wider text-charcoal-100 flex items-center gap-1.5">
                        {lName}
                        <span className="text-[10px] text-gold-400 font-mono font-normal">★ {m.rating}</span>
                      </h5>
                      <p className="text-[10px] text-charcoal-400 font-mono uppercase tracking-wider mt-0.5">{lRole}</p>
                      <p className="text-[11px] text-charcoal-300 font-light mt-1.5 leading-relaxed">
                        {lang === "en" ? "Specialized in:" : lang === "ky" ? "Багыты:" : "Специализируется на:"} {lSpecsByLang?.slice(0, 3).join(", ")}.
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right Side: AI Assistant & Appointments drawer */}
        <aside className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
          
          {/* Interactive AI advisor */}
          <section id="advisor" className="scroll-mt-24 space-y-3">
            <div>
              <span className="text-xs uppercase tracking-widest text-gold-400 font-mono font-medium block mb-1">
                {lang === "en" ? "Intelligent assistant" : lang === "ky" ? "Акылдуу ИИ жардамчы" : "Интеллектуальный помощник"}
              </span>
              <h2 className="font-display font-medium text-2xl tracking-wider text-white uppercase flex items-center gap-2">
                {t.aiAdvisorTitle}
                <Sparkles className="w-5 h-5 text-gold-400 animate-pulse" />
              </h2>
              <p className="text-xs text-charcoal-400 leading-relaxed">
                {t.aiAdvisorDesc}
              </p>
            </div>

            <AiAdvisor lang={lang} />
          </section>

          {/* List of custom appointments booked by client */}
          <section className="space-y-3">
            <div>
              <h3 className="font-display text-sm tracking-widest text-white uppercase flex items-center gap-1.5">
                {t.visitsTitle}
              </h3>
              <p className="text-[11px] text-charcoal-400 leading-normal">
                {t.visitsDesc}
              </p>
            </div>

            <MyAppointments bookings={bookings} onCancelBooking={handleCancelBooking} lang={lang} />
          </section>

        </aside>

      </main>

      {/* AI Haircut Simulation & Visualizer Section */}
      <section className="bg-charcoal-950/40 py-12 px-6 border-b border-charcoal-900">
        <div className="max-w-7xl mx-auto">
          <HaircutVisualizer lang={lang} />
        </div>
      </section>

      {/* Location and Map Section */}
      <section className="border-t border-b border-charcoal-900 bg-charcoal-950 px-6 py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-mono font-medium block">
              {t.howToFind}
            </span>
            <h3 className="font-display font-medium text-2xl tracking-wider text-charcoal-100 uppercase">
              {t.locationPatriki}
            </h3>
            <p className="text-xs md:text-sm text-charcoal-300 leading-relaxed font-light">
              {t.locationDetails}
            </p>
            <div className="pt-2 text-xs font-mono space-y-1.5 text-charcoal-400">
              <p>📍 {lang === "en" ? "Malaya Bronnaya St 22, Moscow, Russia" : lang === "ky" ? "Малая Бронная көчөсү, 22, Москва, Орусия" : "ул. Малая Бронная, 22s1, Москва"}</p>
              <p>📞 +7 (495) 120-40-50</p>
              <p>✉️ welcome@apexbarber.ru</p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <GmpMap lang={lang} />
          </div>
        </div>
      </section>

      {/* Luxury Footer with physical details */}
      <footer className="bg-charcoal-950 border-t border-charcoal-900 px-6 py-12 text-center text-xs text-charcoal-400 tracking-wider">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between items-center gap-8">
          
          <div className="text-left space-y-1">
            <h4 className="font-display text-sm tracking-widest text-white uppercase">APEX BARBER STUDIO</h4>
            <p className="font-mono text-[10px] text-gold-500 uppercase tracking-widest">Moscow Premium Grooming Residence</p>
            <p className="text-charcoal-500 mt-2 font-light max-w-sm">
              {t.footerAbout}
            </p>
          </div>

          <div className="flex gap-4">
            <div className="p-2.5 rounded-lg border border-charcoal-800 text-charcoal-300 hover:text-gold-400 transition-colors">
              <Instagram className="w-5 h-5" />
            </div>
            <div className="p-2.5 rounded-lg border border-charcoal-800 text-charcoal-300 hover:text-gold-400 transition-colors">
              <Compass className="w-5 h-5" />
            </div>
          </div>

          <div className="text-right font-mono text-[10px] md:text-xs text-charcoal-500 uppercase leading-relaxed">
            <div>M. Bronnaya, 22s1, Moscow</div>
            <div className="text-gold-500">{t.footerRights}</div>
          </div>

        </div>
      </footer>

      {/* Floating interactive chatbot assistant */}
      <FloatingChatbot lang={lang} />
    </div>
  );
}
