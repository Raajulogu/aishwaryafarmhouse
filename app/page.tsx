import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { GallerySection } from "@/components/GallerySection";
import { RoomsSection } from "@/components/RoomsSection";
import { FloatingActions } from "@/components/FloatingActions";
import { Reveal } from "@/components/Reveal";
import {
  AmenityIcon,
  ClockIcon,
  InstagramIcon,
  LeafLogoIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  StarIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import {
  ABOUT_STATS,
  AMENITIES,
  BUSINESS,
  HOUSE_GUIDELINES,
  IDEAL_FOR,
  MEAL_PACKAGES,
  NAV_LINKS,
  TARIFF_TIERS,
  TESTIMONIALS,
  getGeneralWhatsAppUrl,
  getRoomWhatsAppUrl,
} from "@/lib/farmstay";
import { SITE_URL, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title:
    "Aishwaryam Farmstay, Coimbatore | Resort Luxury in Nature & Private Pool",
  description:
    "Tired of city noise? Come feel nature again at Aishwaryam Farmstay in Semmedu, Coimbatore. Private swimming pool, vast green lawns, outdoor dining & stays from ₹15,000 (Sun–Thu), ₹20,000 (Fri), and ₹25,000 (Sat).",
  path: "/",
  absoluteTitle: true,
});

const lodgingJsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: BUSINESS.name,
  description:
    "Resort luxury in nature at Semmedu, Coimbatore. Private swimming pool, vast green lawns, outdoor dining, and stays for up to 15 guests.",
  url: SITE_URL,
  image: `${SITE_URL}/images/hero-farmhouse-aerial.jpg`,
  telephone: BUSINESS.primaryPhoneDisplay,
  priceRange: "₹15,000 - ₹25,000",
  checkinTime: "13:00",
  checkoutTime: "11:00",
  petsAllowed: false,
  address: {
    "@type": "PostalAddress",
    streetAddress: "303/3, Kulatheri, Muttathuvayal, Semmedu",
    addressLocality: "Coimbatore",
    addressRegion: "Tamil Nadu",
    postalCode: "641114",
    addressCountry: "IN",
  },
  hasMap: BUSINESS.googleMapsUrl,
  email: BUSINESS.email,
  sameAs: [BUSINESS.instagramUrl],
  amenityFeature: AMENITIES.map((item) => ({
    "@type": "LocationFeatureSpecification",
    name: item.title,
    value: true,
  })),
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: String(TESTIMONIALS.length),
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5EEDD] text-[#1E3A2B] pb-16 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(lodgingJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section
          id="home"
          className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#14281D]"
        >
          {/* Background Photo with Slow Zoom */}
          <div className="absolute inset-0">
            <Image
              src="/images/hero-farmhouse-aerial.jpg"
              alt="Aerial view of Aishwaryam Farmstay in Coimbatore surrounded by green farmland, Western Ghats hills, and private swimming pool"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center animate-hero-zoom"
            />
          </div>

          {/* Dark Forest Green Gradient Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#14281D]/80 via-[#1E3A2B]/55 to-[#14281D]/90"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-radial from-transparent via-transparent to-[#14281D]/55"
          />

          {/* Hero Content */}
          <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-24 pb-20 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#14281D]/65 backdrop-blur-md border border-[#D9B36A]/45 px-4 py-1.5 text-xs sm:text-sm font-medium text-[#D9B36A] mb-6 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D9B36A]" />
              <span>{BUSINESS.location}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold tracking-tight text-[#F5EEDD] leading-[1.12] drop-shadow-sm">
              Tired of city noise?{" "}
              <span className="block sm:inline text-[#D9B36A] italic font-medium">
                Come feel nature again.
              </span>
            </h1>

            <p className="mt-6 mx-auto max-w-2xl text-base sm:text-lg md:text-xl text-[#F5EEDD]/90 font-normal leading-relaxed">
              Aishwaryam Farmstay, Coimbatore &mdash; {BUSINESS.vibe}
            </p>

            {/* Primary Hero CTAs */}
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1E3A2B] hover:bg-[#C47A3A] text-[#F5EEDD] border border-[#D9B36A]/65 px-7 py-4 text-sm sm:text-base font-semibold shadow-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                <span>Check Availability on WhatsApp</span>
              </a>

              <a
                href="#rooms"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#F5EEDD]/12 hover:bg-[#F5EEDD]/22 backdrop-blur-md text-[#F5EEDD] border border-[#F5EEDD]/35 px-7 py-4 text-sm sm:text-base font-medium transition-all duration-300"
              >
                <span>Explore Rooms</span>
                <span aria-hidden="true" className="text-[#D9B36A]">
                  &darr;
                </span>
              </a>
            </div>

            {/* Small Trust Badges */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[#F5EEDD]/85">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D9B36A]" />
                Family Friendly
              </span>
              <span className="hidden sm:inline text-[#D9B36A]/50">|</span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D9B36A]" />
                Up to 15 Guests
              </span>
              <span className="hidden sm:inline text-[#D9B36A]/50">|</span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D9B36A]" />
                Coimbatore
              </span>
            </div>
          </div>
        </section>

        {/* 2. ABOUT SECTION */}
        <section id="about" className="py-20 sm:py-28 bg-[#F5EEDD]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              {/* Left: Editorial Farmhouse Imagery */}
              <Reveal className="lg:col-span-6">
                <div className="relative">
                  <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-xl border border-[#1E3A2B]/10">
                    <Image
                      src="/images/palm-walkway-day.jpg"
                      alt="Palm-lined stone garden walkway at Aishwaryam Farmstay in Coimbatore"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Secondary Inset Frame */}
                  <div className="hidden sm:block absolute -bottom-6 -right-4 md:-right-6 w-48 md:w-56 aspect-[4/3] overflow-hidden rounded-2xl border-4 border-[#F5EEDD] shadow-2xl">
                    <Image
                      src="/images/pool-lawn-aerial.jpg"
                      alt="Private swimming pool and manicured green lawn at Aishwaryam Farmstay"
                      fill
                      sizes="240px"
                      className="object-cover"
                    />
                  </div>

                  {/* Gold Accent Pill */}
                  <div className="absolute top-5 left-5 rounded-full bg-[#1E3A2B]/90 backdrop-blur-sm border border-[#D9B36A]/50 px-4 py-1.5 text-xs font-medium text-[#F5EEDD] shadow-md">
                    Lush &amp; Private Estate
                  </div>
                </div>
              </Reveal>

              {/* Right: Narrative & Stats */}
              <Reveal delayMs={120} className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C47A3A] mb-3">
                  Our Sanctuary
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E3A2B] leading-tight">
                  A Farmhouse That Feels Like Home
                </h2>
                <p className="mt-5 text-base sm:text-lg text-[#52665A] leading-relaxed">
                  Experience the perfect blend of luxury, comfort, and nature.
                  Aishwaryam Farm Stay is your private escape into serene
                  surroundings, modern amenities, and authentic farm life near
                  Coimbatore.
                </p>
                <blockquote className="mt-4 border-l-2 border-[#D9B36A] pl-4 font-serif italic text-lg text-[#1E3A2B]">
                  &ldquo;{BUSINESS.quote}&rdquo;
                </blockquote>

                {/* Ideal For Chips */}
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C47A3A] mr-1">
                    Ideal For:
                  </span>
                  {IDEAL_FOR.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[#FAF6EC] border border-[#1E3A2B]/15 px-3.5 py-1 text-xs font-medium text-[#1E3A2B]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Stats Grid */}
                <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-5">
                  {ABOUT_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl bg-[#FAF6EC] border border-[#1E3A2B]/10 p-4 sm:p-5 shadow-xs"
                    >
                      <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E3A2B]">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-xs sm:text-sm font-medium text-[#C47A3A]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 3. GALLERY SECTION (with Lightbox) */}
        <GallerySection />

        {/* 4. ROOMS / STAY OPTIONS (with Booking-style Photo Slider) */}
        <RoomsSection />

        {/* 5. AMENITIES SECTION */}
        <section id="amenities" className="py-20 sm:py-28 bg-[#FAF6EC]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-14">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C47A3A] mb-3">
                  Thoughtful Comforts
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E3A2B] leading-tight">
                  Everything for a Relaxing Stay
                </h2>
                <p className="mt-3 text-[#52665A] text-base sm:text-lg">
                  Nature-first tranquility paired with all the modern essentials
                  your family needs.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
              {AMENITIES.map((amenity, idx) => (
                <Reveal key={amenity.id} delayMs={idx * 40}>
                  <div className="group h-full rounded-2xl bg-[#F5EEDD] border border-[#1E3A2B]/10 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#D9B36A] hover:shadow-md">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E3A2B] text-[#D9B36A] transition-colors duration-300 group-hover:bg-[#C47A3A] group-hover:text-[#F5EEDD]">
                      <AmenityIcon id={amenity.id} className="w-6 h-6" />
                    </div>
                    <h3 className="mt-4 font-serif text-base sm:text-lg font-semibold text-[#1E3A2B]">
                      {amenity.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#52665A] leading-relaxed">
                      {amenity.subtitle}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6. PRICING / ROOM TARIFF & GUIDELINES SECTION */}
        <section id="pricing" className="py-16 sm:py-24 bg-[#F5EEDD]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="relative overflow-hidden rounded-[2rem] bg-[#1E3A2B] text-[#F5EEDD] p-7 sm:p-11 lg:p-14 shadow-2xl border border-[#D9B36A]/35">
                {/* Soft decorative glow */}
                <div
                  aria-hidden="true"
                  className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#D9B36A]/15 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#C47A3A]/20 blur-3xl"
                />

                <div className="relative z-10 space-y-9">
                  {/* Top Header + Check-In/Out */}
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                    <div className="max-w-2xl">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#D9B36A]/15 border border-[#D9B36A]/40 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B36A]">
                        Official Room Tariff
                      </span>
                      <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold text-[#F5EEDD] leading-snug">
                        Starting from {BUSINESS.groupPriceDisplay} / up to 15
                        guests
                      </h2>
                      <p className="mt-2 text-sm sm:text-base text-[#F5EEDD]/85 leading-relaxed">
                        {BUSINESS.experienceNote} Call or WhatsApp for custom
                        dates, corporate offsites, private celebrations &amp;
                        event bookings.
                      </p>
                    </div>

                    {/* Check-in & Check-out Pill */}
                    <div className="inline-flex items-center gap-4 rounded-2xl bg-[#14281D]/80 border border-[#D9B36A]/35 px-5 py-3.5 shrink-0">
                      <ClockIcon className="w-5 h-5 text-[#D9B36A] shrink-0" />
                      <div className="flex items-center gap-4 text-xs sm:text-sm">
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.18em] text-[#D9B36A]">
                            Check In
                          </span>
                          <span className="font-semibold text-[#F5EEDD]">
                            {BUSINESS.checkInTime}
                          </span>
                        </div>
                        <span className="h-7 w-px bg-[#F5EEDD]/15" />
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.18em] text-[#D9B36A]">
                            Check Out
                          </span>
                          <span className="font-semibold text-[#F5EEDD]">
                            {BUSINESS.checkOutTime}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 3 Tariff Tier Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                    {TARIFF_TIERS.map((tier) => (
                      <div
                        key={tier.id}
                        className={`rounded-2xl p-5 sm:p-6 border transition-colors ${
                          tier.highlight
                            ? "bg-[#14281D] border-[#D9B36A] shadow-lg"
                            : "bg-[#14281D]/60 border-[#F5EEDD]/15"
                        }`}
                      >
                        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9B36A]">
                          {tier.days}
                        </div>
                        <div className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#F5EEDD]">
                          {tier.price}
                        </div>
                        <div className="mt-1.5 text-xs text-[#F5EEDD]/75">
                          {tier.note}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Optional Meal Packages + House Guidelines */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 border-t border-[#F5EEDD]/12">
                    <div className="lg:col-span-5 space-y-3">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B36A]">
                        Optional Farmstay Meal Packages
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                        {MEAL_PACKAGES.map((meal) => (
                          <div
                            key={meal.id}
                            className="flex items-center justify-between rounded-xl bg-[#14281D]/65 border border-[#F5EEDD]/12 px-4 py-3"
                          >
                            <span className="text-sm font-medium text-[#F5EEDD]">
                              {meal.label}
                            </span>
                            <span className="text-sm font-semibold text-[#D9B36A]">
                              {meal.price}{" "}
                              <span className="text-[11px] font-normal text-[#F5EEDD]/70">
                                / {meal.unit}
                              </span>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-7 space-y-3">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B36A]">
                        Stay Guidelines
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 text-xs text-[#F5EEDD]/80">
                        {HOUSE_GUIDELINES.map((rule) => (
                          <li key={rule} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#D9B36A] shrink-0" />
                            <span>{rule}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Bottom CTAs */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2 border-t border-[#F5EEDD]/12">
                    <p className="text-xs sm:text-sm text-[#F5EEDD]/75">
                      For reservations &amp; custom dates, message us directly
                      on WhatsApp.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                      <a
                        href={getRoomWhatsAppUrl(
                          "Group Package (Up to 15 Guests)"
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D9B36A] hover:bg-[#C47A3A] text-[#14281D] hover:text-[#F5EEDD] px-7 py-3.5 text-sm sm:text-base font-semibold shadow-lg transition-all duration-300"
                      >
                        <WhatsAppIcon className="w-5 h-5" />
                        <span>Check Availability on WhatsApp</span>
                      </a>
                      <a
                        href={BUSINESS.primaryPhoneHref}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F5EEDD]/30 hover:border-[#D9B36A] px-6 py-3.5 text-sm font-medium text-[#F5EEDD] transition-colors"
                      >
                        <PhoneIcon className="w-4 h-4 text-[#D9B36A]" />
                        <span>Call {BUSINESS.primaryPhoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 7. TESTIMONIALS / GUEST LOVE */}
        <section id="testimonials" className="py-20 sm:py-28 bg-[#FAF6EC]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-14">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C47A3A] mb-3">
                  Guest Love
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E3A2B] leading-tight">
                  Warm Memories from Our Guests
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {TESTIMONIALS.map((review, idx) => (
                <Reveal key={review.id} delayMs={idx * 90}>
                  <blockquote className="flex flex-col justify-between h-full rounded-3xl bg-[#F5EEDD] border border-[#1E3A2B]/10 p-7 sm:p-8 shadow-xs">
                    <div>
                      <div
                        className="flex items-center gap-1 text-[#D9B36A] mb-4"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <StarIcon key={i} className="w-4 h-4" />
                        ))}
                      </div>
                      <p className="font-serif text-lg sm:text-xl text-[#1E3A2B] leading-relaxed">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="mt-6 pt-4 border-t border-[#1E3A2B]/10">
                      <div className="text-sm font-semibold text-[#1E3A2B]">
                        {review.author}
                      </div>
                      <div className="text-xs text-[#C47A3A] mt-0.5">
                        {review.groupType}
                      </div>
                    </footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 8. LOCATION & CONTACT SECTION */}
        <section id="contact" className="py-20 sm:py-28 bg-[#F5EEDD]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-14">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C47A3A] mb-3">
                  Visit &amp; Connect
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E3A2B] leading-tight">
                  Plan Your Coimbatore Escape
                </h2>
                <p className="mt-3 text-[#52665A] text-base sm:text-lg">
                  Just a peaceful drive away from Coimbatore city. Message or
                  call us directly for exact directions and open dates.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Live Google Maps Embed + Direct Pin Link */}
              <Reveal className="lg:col-span-7">
                <div className="relative h-full min-h-[380px] sm:min-h-[440px] overflow-hidden rounded-3xl bg-[#E9DFC8] border border-[#1E3A2B]/15 shadow-sm flex flex-col justify-between">
                  {/* Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#FAF6EC] border-b border-[#1E3A2B]/10">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E3A2B]">
                      <MapPinIcon className="w-4 h-4 text-[#C47A3A]" />
                      <span>Semmedu, Coimbatore &ndash; 641114</span>
                    </span>
                    <a
                      href={BUSINESS.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1E3A2B] hover:bg-[#C47A3A] text-[#F5EEDD] px-3.5 py-1.5 text-xs font-semibold transition-colors"
                    >
                      <span>Open in Google Maps</span>
                      <span aria-hidden="true">&rarr;</span>
                    </a>
                  </div>

                  {/* Google Maps Iframe */}
                  <div className="relative flex-1 min-h-[300px] w-full bg-[#E9DFC8]">
                    <iframe
                      title="Aishwaryam Farmstay Location Map"
                      src={BUSINESS.googleMapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="absolute inset-0 h-full w-full border-0"
                      allowFullScreen
                    />
                  </div>

                  {/* Bottom Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 bg-[#FAF6EC] border-t border-[#1E3A2B]/10 text-xs text-[#52665A]">
                    <span>{BUSINESS.fullAddress}</span>
                  </div>
                </div>
              </Reveal>

              {/* Contact Card */}
              <Reveal delayMs={100} className="lg:col-span-5">
                <div className="h-full rounded-3xl bg-[#FAF6EC] border border-[#1E3A2B]/12 p-7 sm:p-9 shadow-sm flex flex-col justify-between gap-7">
                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47A3A]">
                        Address
                      </span>
                      <p className="mt-1.5 font-serif text-xl font-semibold text-[#1E3A2B]">
                        {BUSINESS.name}
                      </p>
                      <p className="mt-1 text-sm sm:text-base text-[#52665A] leading-relaxed">
                        {BUSINESS.fullAddress}
                      </p>
                    </div>

                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47A3A]">
                        Phone &amp; WhatsApp
                      </span>
                      <div className="mt-2.5 space-y-2.5">
                        <a
                          href={BUSINESS.primaryPhoneHref}
                          className="flex items-center justify-between rounded-2xl bg-[#F5EEDD] border border-[#1E3A2B]/10 px-4 py-3 hover:border-[#C47A3A] transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <PhoneIcon className="w-4 h-4 text-[#C47A3A]" />
                            <span className="font-semibold text-[#1E3A2B]">
                              {BUSINESS.primaryPhoneDisplay}
                            </span>
                          </div>
                          <span className="rounded-full bg-[#1E3A2B]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#1E3A2B]">
                            Primary Booking
                          </span>
                        </a>

                        <a
                          href={BUSINESS.secondaryPhoneHref}
                          className="flex items-center gap-3 rounded-2xl bg-[#F5EEDD] border border-[#1E3A2B]/10 px-4 py-3 hover:border-[#C47A3A] transition-colors"
                        >
                          <PhoneIcon className="w-4 h-4 text-[#C47A3A]" />
                          <span className="font-semibold text-[#1E3A2B]">
                            {BUSINESS.secondaryPhoneDisplay}
                          </span>
                        </a>

                        <a
                          href={`mailto:${BUSINESS.email}`}
                          className="flex items-center gap-3 rounded-2xl bg-[#F5EEDD] border border-[#1E3A2B]/10 px-4 py-3 hover:border-[#C47A3A] transition-colors"
                        >
                          <MailIcon className="w-4 h-4 text-[#C47A3A] shrink-0" />
                          <span className="text-sm font-medium text-[#1E3A2B] truncate">
                            {BUSINESS.email}
                          </span>
                        </a>
                      </div>
                    </div>

                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C47A3A]">
                        Instagram
                      </span>
                      <div className="mt-2.5 flex items-center justify-between gap-3 rounded-2xl bg-[#F5EEDD] border border-[#1E3A2B]/10 px-4 py-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <InstagramIcon className="w-5 h-5 text-[#C47A3A] shrink-0" />
                          <span className="text-sm font-semibold text-[#1E3A2B] truncate">
                            {BUSINESS.instagramHandle}
                          </span>
                        </div>
                        <a
                          href={BUSINESS.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 rounded-full bg-[#1E3A2B] hover:bg-[#C47A3A] text-[#F5EEDD] px-4 py-1.5 text-xs font-semibold transition-colors"
                        >
                          Follow
                        </a>
                      </div>
                    </div>
                  </div>

                  <a
                    href={getGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1E3A2B] hover:bg-[#C47A3A] text-[#F5EEDD] px-6 py-4 text-sm sm:text-base font-semibold shadow-md transition-all duration-300"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                    <span>Message Us on WhatsApp</span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* 9. FOOTER */}
      <footer className="bg-[#14281D] text-[#F5EEDD] border-t border-[#D9B36A]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#F5EEDD]/12">
            {/* Brand */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1E3A2B] border border-[#D9B36A]/60">
                  <LeafLogoIcon className="w-5 h-5" />
                </span>
                <span className="font-serif text-2xl font-semibold tracking-tight text-[#F5EEDD]">
                  {BUSINESS.name}
                </span>
              </div>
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

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9B36A] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F5EEDD]/80">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-[#D9B36A] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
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
                  <span>
                    {BUSINESS.name}, {BUSINESS.location}
                  </span>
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
              </ul>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F5EEDD]/65">
            <p>&copy; {BUSINESS.name} - Coimbatore</p>
            <p className="text-[#D9B36A]/85">{BUSINESS.agencyCredit}</p>
          </div>
        </div>
      </footer>

      <FloatingActions />
    </div>
  );
}
