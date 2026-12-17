import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { ClockIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import {
  ADDITIONAL_STAY_INFO,
  BUSINESS,
  FULL_STAY_GUIDELINES,
  getGeneralWhatsAppUrl,
} from "@/lib/farmstay";
import { SITE_URL, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Terms, House Rules & Stay Guidelines",
  description:
    "Official guest house rules, check-in (1:00 PM) and check-out (11:00 AM) timings, ID verification, and stay guidelines for Aishwaryam Farmstay in Semmedu, Coimbatore.",
  path: "/terms",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Terms & Stay Guidelines",
      item: `${SITE_URL}/terms`,
    },
  ],
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5EEDD] text-[#1E3A2B] pb-16 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar homeLinksPrefix="/" solid />

      <main className="flex-1 pt-28 sm:pt-32 pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C47A3A] hover:text-[#1E3A2B] transition-colors"
            >
              <span aria-hidden="true">&larr;</span>
              <span>Back to {BUSINESS.name}</span>
            </Link>

            <h1 className="mt-4 font-serif text-3xl sm:text-5xl font-semibold text-[#1E3A2B] leading-tight">
              Terms, House Rules &amp; Stay Guidelines
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#52665A]">
              To ensure a safe, peaceful, and memorable experience for every
              family and group visiting {BUSINESS.name}, please review our
              official stay terms prior to check-in.
            </p>
          </div>

          {/* Check-in / Check-out Summary Card */}
          <div className="rounded-3xl bg-[#1E3A2B] text-[#F5EEDD] p-6 sm:p-8 shadow-lg border border-[#D9B36A]/40 mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#14281D] text-[#D9B36A] border border-[#D9B36A]/35">
                  <ClockIcon className="w-5 h-5" />
                </span>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-[#D9B36A]">
                    Standard Timings
                  </span>
                  <p className="font-serif text-lg sm:text-xl font-medium">
                    Check-In: {BUSINESS.checkInTime} &bull; Check-Out:{" "}
                    {BUSINESS.checkOutTime}
                  </p>
                </div>
              </div>
              <span className="text-xs text-[#F5EEDD]/75">
                {BUSINESS.fullAddress}
              </span>
            </div>
          </div>

          {/* Additional Information (from Receipt Page 1) */}
          <section className="rounded-3xl bg-[#FAF6EC] border border-[#1E3A2B]/12 p-6 sm:p-9 shadow-sm mb-8">
            <h2 className="font-serif text-2xl font-semibold text-[#1E3A2B]">
              Additional Information &amp; Check-In Requirements
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm sm:text-base text-[#1E3A2B]/90 leading-relaxed">
              {ADDITIONAL_STAY_INFO.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[#C47A3A] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 10 Guest House Rules & Stay Guidelines (from Receipt Page 2) */}
          <section className="rounded-3xl bg-[#FAF6EC] border border-[#1E3A2B]/12 p-6 sm:p-9 shadow-sm mb-10">
            <h2 className="font-serif text-2xl font-semibold text-[#1E3A2B]">
              Guest House Rules &amp; Stay Guidelines
            </h2>
            <ol className="mt-6 space-y-4">
              {FULL_STAY_GUIDELINES.map((rule, index) => (
                <li
                  key={rule}
                  className="flex items-start gap-4 rounded-2xl bg-[#F5EEDD] border border-[#1E3A2B]/10 p-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1E3A2B] text-xs font-semibold text-[#D9B36A]">
                    {index + 1}
                  </span>
                  <span className="text-sm sm:text-base text-[#1E3A2B]/90 leading-relaxed pt-0.5">
                    {rule}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {/* Booking & Questions CTA */}
          <div className="rounded-3xl bg-[#FAF6EC] border border-[#D9B36A]/50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#1E3A2B]">
                Questions about your stay or group event?
              </h3>
              <p className="mt-1 text-sm text-[#52665A]">
                Reach our team directly on WhatsApp or phone for clarifications.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1E3A2B] hover:bg-[#C47A3A] text-[#F5EEDD] px-5 py-3 text-sm font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href={BUSINESS.primaryPhoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#1E3A2B]/25 bg-[#F5EEDD] px-5 py-3 text-sm font-semibold text-[#1E3A2B] hover:border-[#C47A3A] transition-colors"
              >
                <PhoneIcon className="w-4 h-4 text-[#C47A3A]" />
                <span>{BUSINESS.primaryPhoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer homeLinksPrefix="/" />
      <FloatingActions />
    </div>
  );
}
