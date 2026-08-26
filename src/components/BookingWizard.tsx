import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Calendar as CalendarIcon,
  Clock,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Star
} from "lucide-react";
import { Service, Master, Booking } from "../types";
import { SERVICES, MASTERS, TIME_SLOTS } from "../data";
import { Language, LOCALES } from "../locales";

interface BookingWizardProps {
  lang?: Language;
  onBookingSuccess: (booking: Booking) => void;
}

export function BookingWizard({ lang = "ru", onBookingSuccess }: BookingWizardProps) {
  const t = LOCALES[lang];
  const [step, setStep] = useState<number>(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedMaster, setSelectedMaster] = useState<Master | null>(null);
  
  // Dates: Today and next 6 days
  const getWeekDates = () => {
    const dates = [];
    const locale = lang === "en" ? "en-US" : lang === "ky" ? "ky-KG" : "ru-RU";
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const dayName = d.toLocaleDateString(locale, { weekday: "short" });
      const dayNum = d.getDate();
      const monthName = d.toLocaleDateString(locale, { month: "short" });
      const sqlFormat = d.toISOString().split("T")[0];
      dates.push({ dayName, dayNum, monthName, sqlFormat });
    }
    return dates;
  };
  
  const weekDates = getWeekDates();
  const [selectedDate, setSelectedDate] = useState<string>(weekDates[0].sqlFormat);
  const [selectedTime, setSelectedTime] = useState<string>("");

  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientNotes, setClientNotes] = useState("");
  const [validationError, setValidationError] = useState("");

  const handleNextStep = () => {
    if (step === 1 && !selectedService) {
      setValidationError(
        lang === "en"
          ? "Please select at least one service."
          : lang === "ky"
            ? "Сураныч, жок дегенде бир кызматты тандаңыз."
            : "Пожалуйста, выберите хотя бы одну услугу."
      );
      return;
    }
    if (step === 2 && !selectedMaster) {
      setValidationError(
        lang === "en"
          ? "Please select a master stylist."
          : lang === "ky"
            ? "Сураныч, мастерди тандаңыз."
            : "Пожалуйста, выберите мастера."
      );
      return;
    }
    if (step === 3 && (!selectedDate || !selectedTime)) {
      setValidationError(
        lang === "en"
          ? "Please choose date and convenient time slot."
          : lang === "ky"
            ? "Сураныч, кундү жана сизге ыңгайлуу убакытты тандаңыз."
            : "Пожалуйста, выберите дату и удобное время."
      );
      return;
    }
    setValidationError("");
    setStep((prev) => prev + 1);
  };

  const handlePrevStep = () => {
    setValidationError("");
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setValidationError("");
    
    // Automatically pre-match Master if applicable (e.g. Art Director vs Barber)
    if (service.id.includes("director")) {
      const director = MASTERS.find((m) => m.id === "dmitry" || m.role.includes("Director") || m.roleEn?.includes("Director"));
      if (director) setSelectedMaster(director);
    } else if (service.id.includes("senior")) {
      const senior = MASTERS.find((m) => m.id === "artem" || m.id === "ilya");
      if (senior) setSelectedMaster(senior);
    } else if (service.id.includes("barber")) {
      const barber = MASTERS.find((m) => m.id === "alexander");
      if (barber) setSelectedMaster(barber);
    }
  };

  const handleMasterSelect = (master: Master) => {
    setSelectedMaster(master);
    setValidationError("");
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) {
      setValidationError(
        lang === "en"
          ? "Client name and telephone number are required."
          : lang === "ky"
            ? "Кардардын аты жана телефон номери толуктоо талап кылынат."
            : "Имя клиента и контактный телефон обязательны к заполнению."
      );
      return;
    }

    if (!selectedService || !selectedMaster) return;

    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      service: selectedService,
      master: selectedMaster,
      date: selectedDate,
      timeSlot: selectedTime,
      clientName: clientName.trim(),
      clientPhone: clientPhone.trim(),
      notes: clientNotes.trim(),
      createdAt: new Date().toISOString(),
    };

    onBookingSuccess(newBooking);
    
    // Reset wizard
    setStep(1);
    setSelectedService(null);
    setSelectedMaster(null);
    setSelectedTime("");
    setClientName("");
    setClientPhone("");
    setClientNotes("");
    setValidationError("");
  };

  // Categories helper
  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "hair":
        return t.categoryHair;
      case "beard":
        return t.categoryBeard;
      case "complex":
        return t.categoryComplex;
      case "spa":
        return t.categorySpa;
      default:
        return "Service";
    }
  };

  const currentStepTitle = () => {
    switch (step) {
      case 1:
        return lang === "en" ? "Select Service" : lang === "ky" ? "Кызматты тандаңыз" : "Выберите услугу";
      case 2:
        return lang === "en" ? "Select Master Stylist" : lang === "ky" ? "Мастерди тандаңыз" : "Выберите мастера";
      case 3:
        return lang === "en" ? "Booking Date & Time" : lang === "ky" ? "Жазылуу күнү жана убактысы" : "Дата и время записи";
      case 4:
        return lang === "en" ? "Confirm Your Visit" : lang === "ky" ? "Записьти тастыктоо" : "Подтверждение визита";
      default:
        return "";
    }
  };

  return (
    <div className="bg-charcoal-900 border border-charcoal-700 rounded-2xl p-6 md:p-8 shadow-2xl">
      {/* Step Progress Line */}
      <div className="flex items-center justify-between mb-8 overflow-x-auto pb-2 scrollbar-none">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex items-center gap-2 flex-1 min-w-[80px] last:flex-none">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold border transition-all ${
                s <= step
                  ? "bg-gold-500 border-gold-400 text-charcoal-950 shadow-lg shadow-gold-500/20"
                  : "bg-charcoal-800 border-charcoal-700 text-charcoal-400"
              }`}
            >
              {s}
            </div>
            <span
              className={`text-[11px] uppercase tracking-wider font-mono hidden md:inline truncate ${
                s === step ? "text-gold-300 font-semibold" : "text-charcoal-400"
              }`}
            >
              {s === 1 && (lang === "en" ? "Services" : lang === "ky" ? "Кызматтар" : "Услуги")}
              {s === 2 && (lang === "en" ? "Master" : lang === "ky" ? "Мастер" : "Мастер")}
              {s === 3 && (lang === "en" ? "Date/Time" : lang === "ky" ? "Күн/Убакыт" : "Дата/Время")}
              {s === 4 && (lang === "en" ? "Contacts" : lang === "ky" ? "Контакты" : "Контакты")}
            </span>
            {s < 4 && <div className={`flex-1 h-[1px] mx-2 ${s < step ? "bg-gold-500" : "bg-charcoal-700"}`}></div>}
          </div>
        ))}
      </div>

      {/* Step Header */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-charcoal-800 pb-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-gold-400 font-mono font-medium">
            {t.stepLabel} {step} {t.stepOf} 4
          </span>
          <h3 className="font-display text-xl tracking-wider text-charcoal-100 uppercase">{currentStepTitle()}</h3>
        </div>
        {selectedService && step > 1 && (
          <div className="flex items-center gap-2.5 bg-charcoal-950 px-3.5 py-1.5 rounded-xl border border-charcoal-800 max-w-max">
            <span className="text-[11px] uppercase font-mono tracking-widest text-charcoal-400">{t.sumLabel}</span>
            <span className="text-[14px] font-mono font-bold text-gold-300">
              {lang === "en" ? `$${(selectedService.price / 90).toFixed(0)}` : `${selectedService.price.toLocaleString("ru-RU")} ₽`}
            </span>
          </div>
        )}
      </div>

      {/* Warning Notification */}
      {validationError && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-rose-950/20 border border-rose-800/40 text-rose-300 text-sm rounded-xl"
        >
          {validationError}
        </motion.div>
      )}

      {/* Main wizard contents */}
      <div className="min-h-[380px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -15 }}
            transition={{ duration: 0.2 }}
            className="flex-1"
          >
            {/* STEP 1: SERVICE MENU */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-3.5 max-h-[420px] overflow-y-auto pr-1">
                  {SERVICES.map((srv) => {
                    const isSelected = selectedService?.id === srv.id;
                    const localizedName = lang === "en" && srv.nameEn ? srv.nameEn : lang === "ky" && srv.nameKy ? srv.nameKy : srv.name;
                    const localizedDesc = lang === "en" && srv.descriptionEn ? srv.descriptionEn : lang === "ky" && srv.descriptionKy ? srv.descriptionKy : srv.description;

                    return (
                      <div
                        key={srv.id}
                        onClick={() => handleServiceSelect(srv)}
                        className={`group relative p-4 rounded-xl border cursor-pointer select-none transition-all ${
                          isSelected
                            ? "bg-gold-950/30 border-gold-500 shadow-md shadow-gold-500/5"
                            : "bg-charcoal-800/40 border-charcoal-800 hover:border-charcoal-700 hover:bg-charcoal-800/80"
                        }`}
                      >
                        <div className="flex justify-between items-start gap-4 mb-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-charcoal-950 text-gold-400 border border-charcoal-800">
                              {getCategoryLabel(srv.category)}
                            </span>
                            <span className="text-[11px] text-charcoal-400 flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {srv.durationMinutes} {t.minutes}
                            </span>
                          </div>
                          <span className="text-[15px] font-mono font-bold text-gold-300 group-hover:text-gold-200 transition-colors">
                            {lang === "en" ? `$${(srv.price / 90).toFixed(0)}` : `${srv.price.toLocaleString("ru-RU")} ₽`}
                          </span>
                        </div>

                        <h4 className="font-sans font-semibold text-charcoal-100 text-sm mb-1 group-hover:text-white transition-colors">
                          {localizedName}
                        </h4>
                        <p className="text-xs text-charcoal-300 leading-relaxed font-light line-clamp-2">
                          {localizedDesc}
                        </p>

                        {isSelected && (
                          <div className="absolute right-3.5 bottom-3.5 bg-gold-500 text-charcoal-950 rounded-full w-5 h-5 flex items-center justify-center">
                            <CheckCircle className="w-3.5 h-3.5 stroke-3" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: MASTER SELECTOR */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {MASTERS.map((master) => {
                    const isSelected = selectedMaster?.id === master.id;
                    const lName = lang === "en" && master.nameEn ? master.nameEn : lang === "ky" && master.nameKy ? master.nameKy : master.name;
                    const lRole = lang === "en" && master.roleEn ? master.roleEn : lang === "ky" && master.roleKy ? master.roleKy : master.role;
                    const lExp = lang === "en" && master.experienceEn ? master.experienceEn : lang === "ky" && master.experienceKy ? master.experienceKy : master.experience;
                    const lSpecsByLang = lang === "en" && master.specialtiesEn ? master.specialtiesEn : lang === "ky" && master.specialtiesKy ? master.specialtiesKy : master.specialties;

                    return (
                      <div
                        key={master.id}
                        onClick={() => handleMasterSelect(master)}
                        className={`relative flex gap-4 p-4 rounded-xl border cursor-pointer transition-all select-none ${
                          isSelected
                            ? "bg-gold-950/30 border-gold-500 shadow-md shadow-gold-500/5"
                            : "bg-charcoal-800/40 border-charcoal-800 hover:border-charcoal-700 hover:bg-charcoal-800/80"
                        }`}
                      >
                        {/* Profile Photo */}
                        <div className="relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border border-charcoal-700 bg-charcoal-950">
                          <img
                            src={master.avatarUrl}
                            alt={lName}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                          />
                          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-charcoal-950 py-0.5 flex justify-center items-center">
                            <span className="text-[9px] font-mono font-bold text-gold-400 flex items-center gap-0.5">
                              <Star className="w-2.5 h-2.5 fill-gold-400 stroke-gold-400" />
                              {master.rating}
                            </span>
                          </div>
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-display font-bold text-sm tracking-wide text-charcoal-100 truncate">
                            {lName}
                          </h4>
                          <p className="text-xs text-gold-400/90 font-mono font-medium truncate mb-1">{lRole}</p>
                          <p className="text-[11px] text-charcoal-300 font-light mb-1.5">
                            {lang === "en" ? "Experience:" : lang === "ky" ? "Тажрыйбасы:" : "Опыт работы:"}{" "}
                            <strong className="text-charcoal-200">{lExp}</strong>
                          </p>
                          
                          {/* Specialty tags */}
                          <div className="flex flex-wrap gap-1 max-h-[38px] overflow-hidden">
                            {lSpecsByLang.slice(0, 2).map((s, i) => (
                              <span key={i} className="text-[9px] bg-charcoal-950 border border-charcoal-800 text-charcoal-400 px-1.5 py-0.5 rounded">
                                {s}
                              </span>
                            ))}
                            {lSpecsByLang.length > 2 && (
                              <span className="text-[9px] text-charcoal-500 font-mono px-1">+{lSpecsByLang.length - 2}</span>
                            )}
                          </div>
                        </div>

                        {isSelected && (
                          <div className="absolute right-3 top-3 bg-gold-500 text-charcoal-950 rounded-full w-5 h-5 flex items-center justify-center">
                            <CheckCircle className="w-3.5 h-3.5 stroke-3" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3: DATE & TIME SELECTOR */}
            {step === 3 && (
              <div className="space-y-6">
                {/* 1. Date strip */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-charcoal-400 mb-2.5 flex items-center gap-1.5">
                    <CalendarIcon className="w-4 h-4 text-gold-500" />
                    {t.selectDay}
                  </h4>
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
                    {weekDates.map((wd) => {
                      const isSelected = selectedDate === wd.sqlFormat;
                      return (
                        <button
                          key={wd.sqlFormat}
                          type="button"
                          onClick={() => setSelectedDate(wd.sqlFormat)}
                          className={`flex flex-col items-center justify-center p-3 rounded-xl border min-w-[70px] uppercase font-mono text-center cursor-pointer transition-all ${
                            isSelected
                              ? "bg-gold-500 border-gold-400 text-charcoal-950 font-bold"
                              : "bg-charcoal-800/40 border-charcoal-800 text-charcoal-300 hover:border-charcoal-700"
                          }`}
                        >
                          <span className={`text-[10px] ${isSelected ? "text-charcoal-950/80" : "text-charcoal-400"}`}>
                            {wd.dayName}
                          </span>
                          <span className="text-base font-bold my-0.5">{wd.dayNum}</span>
                          <span className={`text-[9px] ${isSelected ? "text-charcoal-950/85" : "text-charcoal-400"}`}>
                            {wd.monthName}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Time slots grid */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-charcoal-400 mb-2.5 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-gold-500" />
                    {t.selectTime}
                  </h4>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const isSelected = selectedTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`py-2 rounded-lg border font-mono text-xs font-medium cursor-pointer transition-all ${
                            isSelected
                              ? "bg-gold-500 border-gold-400 text-charcoal-950 font-bold shadow-lg shadow-gold-500/15"
                              : "bg-charcoal-800/40 border-charcoal-800 text-charcoal-300 hover:border-charcoal-700 hover:bg-charcoal-800"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: CONTACT & NOTES */}
            {step === 4 && selectedService && selectedMaster && (
              <form onSubmit={handleSubmitBooking} className="space-y-4">
                <div className="bg-charcoal-950 p-4 border border-charcoal-800 rounded-xl space-y-2 mb-4">
                  <h4 className="text-xs uppercase font-mono tracking-widest text-gold-400 mb-2">{t.visitDetails}</h4>
                  <div className="grid grid-cols-2 gap-y-2 text-xs">
                    <span className="text-charcoal-400">{t.serviceLabel}</span>
                    <span className="text-charcoal-200 font-medium text-right">
                      {lang === "en" && selectedService.nameEn ? selectedService.nameEn : lang === "ky" && selectedService.nameKy ? selectedService.nameKy : selectedService.name}
                    </span>
                    
                    <span className="text-charcoal-400">{t.masterLabel}</span>
                    <span className="text-charcoal-200 font-medium text-right">
                      {lang === "en" && selectedMaster.nameEn ? selectedMaster.nameEn : lang === "ky" && selectedMaster.nameKy ? selectedMaster.nameKy : selectedMaster.name} ({lang === "en" && selectedMaster.roleEn ? selectedMaster.roleEn : lang === "ky" && selectedMaster.roleKy ? selectedMaster.roleKy : selectedMaster.role})
                    </span>
                    
                    <span className="text-charcoal-400">{t.timeLabel}</span>
                    <span className="text-gold-300 font-bold text-right font-mono">
                      {new Date(selectedDate).toLocaleDateString(lang === "en" ? "en-US" : lang === "ky" ? "ky-KG" : "ru-RU", { day: "numeric", month: "long" })}, {selectedTime}
                    </span>
                    
                    <span className="text-charcoal-400 border-t border-charcoal-800/50 pt-2">{t.priceLabel}</span>
                    <span className="text-gold-300 font-bold border-t border-charcoal-800/50 pt-2 text-right font-mono">
                      {lang === "en" ? `$${(selectedService.price / 90).toFixed(0)}` : `${selectedService.price.toLocaleString("ru-RU")} ₽`}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="client-name" className="block text-xs font-mono uppercase tracking-wider text-charcoal-400 mb-1.5">{t.nameLabel}</label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={lang === "en" ? "Alexander Smith" : lang === "ky" ? "Алибек Маматов" : "Александр Иванов"}
                      className="w-full bg-charcoal-800/60 border border-charcoal-700 text-charcoal-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="client-phone" className="block text-xs font-mono uppercase tracking-wider text-charcoal-400 mb-1.5">{t.phoneLabel}</label>
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+7 (999) 123-45-67"
                      className="w-full bg-charcoal-800/60 border border-charcoal-700 text-charcoal-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="client-notes" className="block text-xs font-mono uppercase tracking-wider text-charcoal-400 mb-1.5 flex justify-between">
                    <span>{t.notesLabel}</span>
                    <span className="text-[10px] text-charcoal-500 font-light lowercase">{t.optionalLabel}</span>
                  </label>
                  <textarea
                    id="client-notes"
                    value={clientNotes}
                    onChange={(e) => setClientNotes(e.target.value)}
                    placeholder={t.notesPlaceholder}
                    rows={2}
                    className="w-full bg-charcoal-800/60 border border-charcoal-700 text-charcoal-100 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-gold-500 transition-colors resize-none"
                  ></textarea>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-charcoal-400 pt-1 border-t border-charcoal-800/50">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  <span>{t.agreeLabel}</span>
                </div>
              </form>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="mt-8 pt-4 border-t border-charcoal-800 flex items-center justify-between gap-4">
          {step > 1 ? (
            <button
              onClick={handlePrevStep}
              className="flex items-center gap-2 border border-charcoal-700 hover:border-charcoal-600 hover:bg-charcoal-800 transition-all text-charcoal-300 font-medium px-4 py-2.5 rounded-xl cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{t.btnPrev}</span>
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              onClick={handleNextStep}
              className={`flex items-center gap-1.5 bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-bold px-5 py-2.5 rounded-xl shadow-lg transition-all shadow-gold-500/10 cursor-pointer ${
                (step === 1 && !selectedService) || (step === 2 && !selectedMaster) ? "opacity-55 cursor-not-allowed/disabled" : ""
              }`}
            >
              <span>{t.btnNext}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmitBooking}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-charcoal-950 font-bold px-6 py-3 rounded-xl shadow-lg shadow-gold-500/15 transition-all cursor-pointer"
            >
              <CheckCircle className="w-5 h-5" />
              <span>{t.btnConfirm}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
