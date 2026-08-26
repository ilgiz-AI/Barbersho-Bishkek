import React, { useState } from "react";
import { MapPin, Navigation, Compass } from "lucide-react";
import { Language, LOCALES } from "../locales";

export function GmpMap({ lang = "ru" }: { lang?: Language }) {
  const [activeSource, setActiveSource] = useState<"google" | "yandex">("google");
  const t = LOCALES[lang];

  // Premium Embed URLs for Malaya Bronnaya 22, Moscow
  const googleMapsEmbedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2244.4168270503144!2d37.58991507722744!3d55.76219359114758!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46b54a3fa6b6771b%3A0x88981fde80753d10!2z0JzQsNC70LDRjyDQkdGA0L7QvdC90LDRjyDRg9C7LiwgMjIsINCc0L7RgdC60LLQsCwgMTIzMTA0!5e0!3m2!1sru!2sru!4v1717960000000!5m2!1sru!2sru&zoom=16";

  const yandexMapsEmbedUrl =
    "https://yandex.ru/map-widget/v1/?ll=37.5925%2C55.7621&mode=search&ol=geo&ouri=ymapsbm1%3A%2F%2Fgeo%3Fdata%3DCgg1NjcxOTgyMxI60KDQvtGB0YHQvNGPLCDQnNC-0YHQutCy0LAsINCc0LDQu9Cw0Y8g0JHRgNC-0L3QvdCw0Y8g0YPQuy4sIDIyIiwKDXRFF0IV-VdfQg%3D%3D&z=16";

  return (
    <div className="bg-charcoal-900 border border-charcoal-700 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
      {/* Header with Source Switching tabs */}
      <div className="px-5 py-3 border-b border-charcoal-800 bg-gradient-to-r from-charcoal-950 to-charcoal-900 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-gold-400 animate-spin-slow" />
          <span className="text-[11px] font-mono uppercase tracking-widest text-gold-300">
            {t.routeLabel}
          </span>
        </div>
        
        <div className="flex items-center gap-1.5 bg-charcoal-950 px-2.5 py-1 rounded-xl border border-charcoal-800">
          <button
            onClick={() => setActiveSource("google")}
            className={`text-[10px] font-mono uppercase tracking-wider px-3 py-1 rounded-lg transition-all cursor-pointer ${
              activeSource === "google"
                ? "bg-gold-500 text-charcoal-950 font-bold"
                : "text-charcoal-400 hover:text-charcoal-200"
            }`}
          >
            Google Maps
          </button>
          <button
            onClick={() => setActiveSource("yandex")}
            className={`text-[10px] font-mono uppercase tracking-wider px-3 py-1 rounded-lg transition-all cursor-pointer ${
              activeSource === "yandex"
                ? "bg-gold-500 text-charcoal-950 font-bold"
                : "text-charcoal-400 hover:text-charcoal-200"
            }`}
          >
            {lang === "ru" ? "Яндекс.Карты" : lang === "ky" ? "Яндекс Карта" : "Yandex Maps"}
          </button>
        </div>
      </div>

      {/* Embedded Iframe Container */}
      <div className="relative h-[340px] bg-charcoal-950">
        {activeSource === "google" ? (
          <iframe
            title="APEX google maps location"
            src={googleMapsEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="filter grayscale saturate-125 opacity-90 contrast-95 transition-opacity"
          ></iframe>
        ) : (
          <iframe
            title="APEX yandex maps location"
            src={yandexMapsEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="filter grayscale opacity-90 transition-opacity"
          ></iframe>
        )}
        
        {/* Subtle decorative glowing corner dots */}
        <div className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-gold-400/30"></div>
        <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-gold-400/30"></div>
        <div className="absolute bottom-2 left-2 w-1.5 h-1.5 rounded-full bg-gold-400/30"></div>
        <div className="absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full bg-gold-400/30"></div>
      </div>

      {/* Styled Physical Details bar */}
      <div className="p-4 bg-charcoal-900/90 border-t border-charcoal-800 text-xs flex flex-col sm:flex-row justify-between items-center gap-3 text-charcoal-300">
        <span className="flex items-center gap-1.5 font-light text-center sm:text-left">
          <MapPin className="w-4 h-4 text-gold-500 flex-shrink-0" />
          {t.topAddress}
        </span>
        <a
          href={
            activeSource === "google"
              ? "https://maps.google.com/?q=Malaya+Bronnaya+St+22+Moscow"
              : "https://yandex.ru/maps/?text=Москва,+Малая+Бронная+22"
          }
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] font-mono font-bold text-gold-400 hover:text-gold-300 border border-gold-500/20 px-3 py-1.5 rounded-lg bg-gold-500/5 whitespace-nowrap flex items-center gap-1.5 transition-all hover:bg-gold-500/10 active:scale-95 cursor-pointer"
        >
          <Navigation className="w-3.5 h-3.5 text-gold-500" />
          {t.routeLabel}
        </a>
      </div>
    </div>
  );
}
