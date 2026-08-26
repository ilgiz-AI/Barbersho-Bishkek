import React from "react";
import { Calendar, Clock, User, Scissors, Trash2, Gift } from "lucide-react";
import { Booking } from "../types";
import { Language, LOCALES } from "../locales";

interface MyAppointmentsProps {
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
  lang?: Language;
}

export function MyAppointments({ bookings, onCancelBooking, lang = "ru" }: MyAppointmentsProps) {
  const t = LOCALES[lang];
  if (bookings.length === 0) {
    return (
      <div className="bg-charcoal-900 border border-charcoal-800 rounded-2xl p-6 text-center space-y-3.5">
        <div className="w-12 h-12 bg-charcoal-800 rounded-full flex items-center justify-center mx-auto text-charcoal-400">
          <Calendar className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-display font-semibold tracking-wider text-charcoal-200 text-sm uppercase">{t.noVisitsTitle}</h4>
          <p className="text-xs text-charcoal-400 mt-1 max-w-xs mx-auto">{t.noVisitsDesc}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-charcoal-900 border border-charcoal-700 rounded-2xl p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-charcoal-800 pb-3">
        <h4 className="font-display text-sm tracking-widest text-gold-300 uppercase flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          {lang === "en" ? `Your APEX Visits` : lang === "ky" ? `Жазылууларыңыз` : `Ваш визит в APEX`} ({bookings.length})
        </h4>
        <span className="text-[10px] bg-emerald-900/45 border border-emerald-800 text-emerald-400 font-mono px-2 py-0.5 rounded-full uppercase">{t.confirmedLabel}</span>
      </div>

      <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
        {bookings.map((booking) => {
          const bookingDate = new Date(booking.date);
          const dateLocale = lang === "en" ? "en-US" : lang === "ky" ? "ky-KG" : "ru-RU";
          const formattedDate = bookingDate.toLocaleDateString(dateLocale, {
            weekday: "short",
            month: "long",
            day: "numeric",
          });

          const lServiceName = lang === "en" && booking.service.nameEn ? booking.service.nameEn : lang === "ky" && booking.service.nameKy ? booking.service.nameKy : booking.service.name;
          const lMasterName = lang === "en" && booking.master.nameEn ? booking.master.nameEn : lang === "ky" && booking.master.nameKy ? booking.master.nameKy : booking.master.name;
          const lMasterRole = lang === "en" && booking.master.roleEn ? booking.master.roleEn : lang === "ky" && booking.master.roleKy ? booking.master.roleKy : booking.master.role;

          return (
            <div
              key={booking.id}
              className="bg-charcoal-950 p-4 rounded-xl border border-charcoal-800 space-y-3 relative group"
            >
              {/* Header Info */}
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-1">
                  <h5 className="font-sans font-bold text-xs text-charcoal-100 flex items-center gap-1.5 leading-tight">
                    <Scissors className="w-3.5 h-3.5 text-gold-500" />
                    {lServiceName}
                  </h5>
                  <p className="text-[11px] text-charcoal-300 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-gold-500/80" />
                    {lang === "en" ? "Barber:" : lang === "ky" ? "Адис:" : "Мастер:"} <strong className="text-charcoal-200 font-medium">{lMasterName}</strong> ({lMasterRole})
                  </p>
                </div>
                <button
                  onClick={() => onCancelBooking(booking.id)}
                  className="text-charcoal-500 hover:text-rose-400 transition-colors p-1 rounded hover:bg-charcoal-900 cursor-pointer"
                  title={lang === "en" ? "Cancel appointment" : "Отменить запись"}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Date / Time pills */}
              <div className="flex items-center gap-2 pt-2 border-t border-charcoal-900">
                <div className="flex items-center gap-1 text-[11px] bg-charcoal-900 border border-charcoal-800 text-charcoal-300 px-2.5 py-1 rounded-md font-mono">
                  <Calendar className="w-3 h-3 text-gold-400" />
                  {formattedDate}
                </div>
                <div className="flex items-center gap-1 text-[11px] bg-charcoal-900 border border-charcoal-800 text-gold-300 px-2.5 py-1 rounded-md font-mono font-bold">
                  <Clock className="w-3 h-3 text-gold-400" />
                  {booking.timeSlot}
                </div>
              </div>

              {/* Client Info / Note */}
              <div className="bg-charcoal-900/40 p-2.5 rounded-lg border border-charcoal-900 text-[11px] text-charcoal-400 flex flex-col gap-1">
                <div>{lang === "en" ? "Guest:" : "Гость:"} <strong className="text-charcoal-300 font-normal">{booking.clientName}</strong> ({booking.clientPhone})</div>
                {booking.notes && <div className="italic text-charcoal-500 mt-1">«{booking.notes}»</div>}
              </div>

              {/* Loyalty Bonus Card */}
              <div className="flex items-center justify-between text-[10px] bg-gold-950/20 border border-gold-800/20 px-2.5 py-1.5 rounded-lg text-gold-300 font-mono mt-1">
                <div className="flex items-center gap-1">
                  <Gift className="w-3.5 h-3.5 text-gold-500" />
                  <span>{t.visitBonus}</span>
                </div>
                <span>{t.bonusPoints}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
