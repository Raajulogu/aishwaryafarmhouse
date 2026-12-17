"use client";

import React from "react";
import { BUSINESS, getGeneralWhatsAppUrl } from "@/lib/farmstay";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

export function FloatingActions() {
  return (
    <>
      {/* Desktop / Tablet Sticky Bottom-Right WhatsApp Float with Pulse */}
      <a
        href={getGeneralWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book on WhatsApp"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full bg-[#1E3A2B] hover:bg-[#14281D] text-[#F5EEDD] border border-[#D9B36A]/60 pl-4 pr-5 py-3 shadow-xl transition-transform duration-300 hover:scale-105 animate-wa-pulse"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-[#14281D]">
          <WhatsAppIcon className="w-4 h-4" />
        </span>
        <div className="flex flex-col leading-tight">
          <span className="text-[10px] uppercase tracking-[0.16em] text-[#D9B36A] font-semibold">
            Instant Reply
          </span>
          <span className="text-sm font-semibold">Book on WhatsApp</span>
        </div>
      </a>

      {/* Mobile Sticky Bottom Bar: [Call] [WhatsApp Book Now] */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF6EC]/95 backdrop-blur-md border-t border-[#1E3A2B]/15 px-3 py-2.5 shadow-[0_-8px_24px_rgba(20,40,29,0.12)]">
        <div className="grid grid-cols-5 gap-2.5 max-w-md mx-auto">
          <a
            href={BUSINESS.primaryPhoneHref}
            className="col-span-2 inline-flex items-center justify-center gap-2 rounded-full border border-[#1E3A2B]/25 bg-[#F5EEDD] text-[#1E3A2B] py-3 px-3 text-sm font-semibold active:scale-[0.98] transition-transform"
          >
            <PhoneIcon className="w-4 h-4 text-[#C47A3A]" />
            <span>Call</span>
          </a>
          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#1E3A2B] text-[#F5EEDD] border border-[#D9B36A]/45 py-3 px-4 text-sm font-semibold shadow-sm active:scale-[0.98] transition-transform"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
            <span>WhatsApp Book Now</span>
          </a>
        </div>
      </div>
    </>
  );
}
