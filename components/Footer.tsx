import React from "react";
import Link from "next/link";
import { BUSINESS, NAV_LINKS } from "@/lib/farmstay";
import { InstagramIcon, LeafLogoIcon, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

export function Footer({ homeLinksPrefix = "" }: { homeLinksPrefix?: string }) {
  return (
    <footer className="bg-[#14281D] text-[#F5EEDD] border-t border-[#D9B36A]/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#F5EEDD]/12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1E3A2B] border border-[#D9B36A]/60">
                <LeafLogoIcon className="w-5 h-5" />
              </span>
              <span className="font-serif text-2xl font-semibold tracking-tight text-[#F5EEDD]">
                {BUSINESS.name}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-[#F5EEDD]/75 leading-relaxed">
              &ldquo;{BUSINESS.tagline}&rdquo; &mdash; {BUSINESS.vibe}.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1E3A2B] hover:bg-[#C47A3A] border border-[#D9B36A]/35 px-4 py-2 text-xs font-medium text-[#F5EEDD] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>{BUSINESS.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Quick Links & Policies */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9B36A] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F5EEDD]/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`${homeLinksPrefix}${link.href}`}
                    className="hover:text-[#D9B36A] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/terms"
                  className="hover:text-[#D9B36A] transition-colors"
                >
                  Terms &amp; Stay Guidelines
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-[#D9B36A] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9B36A] mb-4">
              Booking &amp; Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#F5EEDD]/85">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="w-4 h-4 text-[#D9B36A] mt-0.5 shrink-0" />
                <span>{BUSINESS.fullAddress}</span>
              </li>
              <li>
                <a
                  href={BUSINESS.primaryPhoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#D9B36A] transition-colors"
                >
                  <PhoneIcon className="w-4 h-4 text-[#D9B36A] shrink-0" />
                  <span>{BUSINESS.primaryPhoneDisplay} (Booking)</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.secondaryPhoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#D9B36A] transition-colors"
                >
                  <PhoneIcon className="w-4 h-4 text-[#D9B36A] shrink-0" />
                  <span>{BUSINESS.secondaryPhoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#D9B36A] transition-colors"
                >
                  <MailIcon className="w-4 h-4 text-[#D9B36A] shrink-0" />
                  <span>{BUSINESS.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F5EEDD]/65">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
            <p>&copy; {BUSINESS.name} - Coimbatore</p>
            <span className="hidden sm:inline text-[#F5EEDD]/25">|</span>
            <Link href="/terms" className="hover:text-[#D9B36A] transition-colors">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-[#D9B36A] transition-colors">
              Privacy
            </Link>
            <a
              href="/sitemap.xml"
              className="hover:text-[#D9B36A] transition-colors"
            >
              Sitemap
            </a>
          </div>
          <p className="text-[#D9B36A]/90">{BUSINESS.agencyCredit}</p>
        </div>
      </div>
    </footer>
  );
}
