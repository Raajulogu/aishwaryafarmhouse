import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { BUSINESS } from "@/lib/farmstay";
import { SITE_URL, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "How Aishwaryam Farmstay handles guest booking inquiries and check-in registration information in Coimbatore, Tamil Nadu.",
  path: "/privacy",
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
      name: "Privacy Policy",
      item: `${SITE_URL}/privacy`,
    },
  ],
};

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#52665A]">
              Your privacy matters to us. Here is how {BUSINESS.name} collects
              and uses guest information for bookings and check-in.
            </p>
          </div>

          <div className="space-y-6">
            <section className="rounded-3xl bg-[#FAF6EC] border border-[#1E3A2B]/12 p-6 sm:p-8 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-[#1E3A2B]">
                1. Website Browsing &amp; Direct WhatsApp Enquiries
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#52665A] leading-relaxed">
                This website does not require account registration, does not
                process online card payments, and does not collect form
                submissions directly on the site. When you tap a booking button,
                your device opens WhatsApp or your phone dialer to message or
                call our reservation desk directly at{" "}
                <span className="font-semibold text-[#1E3A2B]">
                  {BUSINESS.primaryPhoneDisplay}
                </span>
                .
              </p>
            </section>

            <section className="rounded-3xl bg-[#FAF6EC] border border-[#1E3A2B]/12 p-6 sm:p-8 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-[#1E3A2B]">
                2. Booking &amp; Check-In Registration Details
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#52665A] leading-relaxed">
                For confirmed reservations and statutory guest verification at
                check-in, {BUSINESS.name} records only standard hospitality
                details on our booking receipt and guest register:
              </p>
              <ul className="mt-4 space-y-2 text-sm sm:text-base text-[#1E3A2B]/90">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C47A3A] shrink-0" />
                  <span>Guest full name and mobile phone number</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C47A3A] shrink-0" />
                  <span>
                    Valid Aadhaar ID / government ID details &amp; guest
                    acknowledgement signature
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C47A3A] shrink-0" />
                  <span>
                    Check-in / check-out dates, guest count, and mode of payment
                  </span>
                </li>
              </ul>
            </section>

            <section className="rounded-3xl bg-[#FAF6EC] border border-[#1E3A2B]/12 p-6 sm:p-8 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-[#1E3A2B]">
                3. Use &amp; Protection of Information
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#52665A] leading-relaxed">
                Guest contact and ID records are used strictly for managing your
                stay, providing directions, coordinating meals or event setups,
                and fulfilling local hospitality compliance. We do not sell,
                rent, or share guest contact details with third-party marketers.
              </p>
            </section>

            <section className="rounded-3xl bg-[#FAF6EC] border border-[#1E3A2B]/12 p-6 sm:p-8 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-[#1E3A2B]">
                4. Contact Us
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#52665A] leading-relaxed">
                For any questions about your booking data or this policy, please
                email{" "}
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="font-semibold text-[#1E3A2B] underline decoration-[#C47A3A]"
                >
                  {BUSINESS.email}
                </a>{" "}
                or call{" "}
                <a
                  href={BUSINESS.primaryPhoneHref}
                  className="font-semibold text-[#1E3A2B] underline decoration-[#C47A3A]"
                >
                  {BUSINESS.primaryPhoneDisplay}
                </a>
                .
              </p>
              <p className="mt-2 text-xs text-[#52665A]">
                {BUSINESS.name} &bull; {BUSINESS.fullAddress}
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer homeLinksPrefix="/" />
      <FloatingActions />
    </div>
  );
}
