"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BUSINESS, NAV_LINKS, getGeneralWhatsAppUrl } from "@/lib/farmstay";
import { LeafLogoIcon, WhatsAppIcon } from "./Icons";

export function Navbar({
  homeLinksPrefix = "",
  solid = false,
}: {
  homeLinksPrefix?: string;
  solid?: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isSolid = solid || scrolled || mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isSolid
          ? "bg-[#F5EEDD]/95 backdrop-blur-md border-b border-[#1E3A2B]/10 shadow-sm"
          : "bg-gradient-to-b from-[#14281D]/75 via-[#14281D]/35 to-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href={homeLinksPrefix ? "/" : "#home"}
            className="flex items-center gap-2.5 group focus:outline-none"
            onClick={() => setMobileOpen(false)}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1E3A2B] border border-[#D9B36A]/60 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <LeafLogoIcon className="w-5 h-5" />
            </span>
            <div className="flex flex-col leading-none">
              <span
                className={`font-serif text-xl sm:text-2xl font-semibold tracking-tight transition-colors ${
                  isSolid ? "text-[#1E3A2B]" : "text-[#F5EEDD]"
                }`}
              >
                {BUSINESS.shortName}
              </span>
              <span
                className={`text-[10px] uppercase tracking-[0.22em] font-medium transition-colors ${
                  isSolid ? "text-[#C47A3A]" : "text-[#D9B36A]"
                }`}
              >
                Farmstay • Coimbatore
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={`${homeLinksPrefix}${link.href}`}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 relative after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 after:bg-[#D9B36A] after:transition-all after:duration-300 hover:after:w-full ${
                  isSolid
                    ? "text-[#1E3A2B]/85 hover:text-[#1E3A2B]"
                    : "text-[#F5EEDD]/90 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#1E3A2B] hover:bg-[#14281D] text-[#F5EEDD] border border-[#D9B36A]/45 px-5 py-2.5 text-sm font-medium shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.98]"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#D9B36A]" />
              <span>Book on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className={`lg:hidden inline-flex items-center justify-center rounded-full p-2.5 transition-colors ${
                isSolid
                  ? "text-[#1E3A2B] hover:bg-[#1E3A2B]/10"
                  : "text-[#F5EEDD] hover:bg-white/10"
              }`}
            >
              {mobileOpen ? (
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileOpen && (
          <div className="lg:hidden pb-5 pt-2 border-t border-[#1E3A2B]/10">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={`${homeLinksPrefix}${link.href}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1E3A2B] hover:bg-[#1E3A2B]/8 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#1E3A2B] text-[#F5EEDD] px-5 py-3 text-sm font-medium shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#D9B36A]" />
                <span>Book on WhatsApp</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
