import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { GallerySection } from "@/components/GallerySection";
import { FloatingActions } from "@/components/FloatingActions";
import { Reveal } from "@/components/Reveal";
import {
  AmenityIcon,
  CheckIcon,
  InstagramIcon,
  LeafLogoIcon,
  MapPinIcon,
  PhoneIcon,
  StarIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import {
  ABOUT_STATS,
  AMENITIES,
  BUSINESS,
  NAV_LINKS,
  ROOM_OPTIONS,
  TESTIMONIALS,
  getGeneralWhatsAppUrl,
  getRoomWhatsAppUrl,
} from "@/lib/farmstay";
import { SITE_URL, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title:
    "Aishwaryam Farmstay, Coimbatore | Peaceful Nature Farmstay & Private Pool",
  description:
    "Tired of city noise? Come feel nature again at Aishwaryam Farmstay in Coimbatore, Tamil Nadu. Family-friendly private pool farmhouse, big lawn, cottages & group stays starting from ₹15,000 for up to 15 guests.",
  path: "/",
  absoluteTitle: true,
});

const lodgingJsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: BUSINESS.name,
  description:
    "Peaceful, family-friendly farmstay in Coimbatore with private swimming pool, big green lawn, and stays for up to 15 guests.",
  url: SITE_URL,
  image: `${SITE_URL}/images/hero-farmhouse.jpg`,
  telephone: BUSINESS.primaryPhoneDisplay,
  priceRange: "₹3,500 - ₹15,000+",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Coimbatore",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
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
              src="/images/hero-farmhouse.jpg"
              alt="Aishwaryam Farmstay in Coimbatore surrounded by lush greenery and private swimming pool"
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
                      src="/images/about-veranda.jpg"
                      alt="Shaded wooden veranda at Aishwaryam Farmstay in Coimbatore"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Secondary Inset Frame */}
                  <div className="hidden sm:block absolute -bottom-6 -right-4 md:-right-6 w-48 md:w-56 aspect-[4/3] overflow-hidden rounded-2xl border-4 border-[#F5EEDD] shadow-2xl">
                    <Image
                      src="/images/gallery-pool.jpg"
                      alt="Private swimming pool surrounded by tropical palms"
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
                  Escape from city noise, breathe fresh air, and spend unhurried
                  time with family in a calm, green farmstay near Coimbatore.
                  Designed for genuine warmth and privacy, our estate is perfect
                  for family getaways, friends trips, birthdays &amp; small
                  celebrations.
                </p>
                <p className="mt-4 text-base text-[#52665A] leading-relaxed">
                  Wake up to birdsong beneath coconut palms, lounge beside your
                  private swimming pool, and gather under warm string lights
                  around an evening campfire.
                </p>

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

        {/* 4. ROOMS / STAY OPTIONS */}
        <section id="rooms" className="py-20 sm:py-28 bg-[#F5EEDD]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-14">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C47A3A] mb-3">
                  Stay Options
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E3A2B] leading-tight">
                  Choose Your Peaceful Stay
                </h2>
                <p className="mt-3 text-[#52665A] text-base sm:text-lg">
                  Select a room or book the full farmhouse for your group. Click
                  below to message us directly on WhatsApp with your stay choice.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
              {ROOM_OPTIONS.map((room, index) => (
                <Reveal key={room.id} delayMs={index * 90} className="h-full">
                  <article
                    className={`group flex flex-col h-full overflow-hidden rounded-3xl bg-[#FAF6EC] border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                      room.featured
                        ? "border-[#D9B36A] shadow-lg ring-1 ring-[#D9B36A]/40"
                        : "border-[#1E3A2B]/12 shadow-sm"
                    }`}
                  >
                    {/* Room Image */}
                    <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#1E3A2B]/10">
                      <Image
                        src={room.image}
                        alt={room.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#14281D]/50 via-transparent to-transparent" />
                      <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
                            room.featured
                              ? "bg-[#D9B36A] text-[#14281D]"
                              : "bg-[#1E3A2B]/85 text-[#F5EEDD] backdrop-blur-sm"
                          }`}
                        >
                          {room.badge}
                        </span>
                      </div>
                      <span className="absolute bottom-3 left-3.5 rounded-full bg-[#FAF6EC]/92 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-[#1E3A2B]">
                        {room.sleeps}
                      </span>
                    </div>

                    {/* Room Details */}
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <h3 className="font-serif text-2xl font-semibold text-[#1E3A2B]">
                        {room.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#52665A] leading-relaxed">
                        {room.description}
                      </p>

                      {/* Features List */}
                      <ul className="mt-5 space-y-2.5 flex-1">
                        {room.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-sm text-[#1E3A2B]/90"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1E3A2B]/10 text-[#C47A3A]">
                              <CheckIcon className="w-3.5 h-3.5" />
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Price & WhatsApp Booking Button */}
                      <div className="mt-6 pt-5 border-t border-[#1E3A2B]/10">
                        <div className="flex items-baseline gap-1.5 mb-4">
                          <span className="font-serif text-2xl font-semibold text-[#1E3A2B]">
                            {room.priceLabel}
                          </span>
                          <span className="text-xs text-[#52665A]">
                            {room.priceSubtext}
                          </span>
                        </div>

                        <a
                          href={getRoomWhatsAppUrl(room.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
                            room.featured
                              ? "bg-[#1E3A2B] hover:bg-[#C47A3A] text-[#F5EEDD] shadow-md"
                              : "bg-[#1E3A2B] hover:bg-[#14281D] text-[#F5EEDD]"
                          }`}
                        >
                          <WhatsAppIcon className="w-4 h-4 text-[#D9B36A]" />
                          <span>Book This Room</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <p className="mt-6 text-center text-xs text-[#52665A]">
              *Indicative individual room rates shown for demo. Tap &ldquo;Book
              This Room&rdquo; to confirm exact dates &amp; availability directly
              on WhatsApp.
            </p>
          </div>
        </section>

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

        {/* 6. PRICING / PACKAGE SECTION */}
        <section id="pricing" className="py-16 sm:py-24 bg-[#F5EEDD]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="relative overflow-hidden rounded-[2rem] bg-[#1E3A2B] text-[#F5EEDD] p-8 sm:p-12 lg:p-14 shadow-2xl border border-[#D9B36A]/35">
                {/* Soft decorative glow */}
                <div
                  aria-hidden="true"
                  className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#D9B36A]/15 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#C47A3A]/20 blur-3xl"
                />

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  <div className="max-w-xl">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#D9B36A]/15 border border-[#D9B36A]/40 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B36A]">
                      Full Estate Package
                    </span>
                    <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold text-[#F5EEDD] leading-snug">
                      Group Package &ndash; {BUSINESS.groupPriceDisplay} for up
                      to 15 members
                    </h2>
                    <p className="mt-2 text-base sm:text-lg font-medium text-[#D9B36A]">
                      {BUSINESS.groupPriceCaption}
                    </p>
                    <p className="mt-3 text-sm sm:text-base text-[#F5EEDD]/85 leading-relaxed">
                      Call / WhatsApp for custom dates, weekends &amp; events.
                      Includes private access to the swimming pool, lush lawn,
                      and farmhouse spaces.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                    <a
                      href={getRoomWhatsAppUrl("Group Package (Up to 15 Guests)")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D9B36A] hover:bg-[#C47A3A] text-[#14281D] hover:text-[#F5EEDD] px-7 py-4 text-sm sm:text-base font-semibold shadow-lg transition-all duration-300"
                    >
                      <WhatsAppIcon className="w-5 h-5" />
                      <span>Check Availability on WhatsApp</span>
                    </a>
                    <a
                      href={BUSINESS.primaryPhoneHref}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F5EEDD]/30 hover:border-[#D9B36A] px-6 py-3 text-sm font-medium text-[#F5EEDD] transition-colors"
                    >
                      <PhoneIcon className="w-4 h-4 text-[#D9B36A]" />
                      <span>Call {BUSINESS.primaryPhoneDisplay}</span>
                    </a>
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
              {/* Map Placeholder for Coimbatore */}
              <Reveal className="lg:col-span-7">
                <div className="relative h-full min-h-[340px] sm:min-h-[400px] overflow-hidden rounded-3xl bg-[#E9DFC8] border border-[#1E3A2B]/15 shadow-sm flex flex-col justify-between p-6 sm:p-8">
                  {/* Stylized Topographic Coimbatore Map Backdrop */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 800 500"
                    className="absolute inset-0 h-full w-full object-cover opacity-55"
                    preserveAspectRatio="xMidYMid slice"
                  >
                    <defs>
                      <pattern
                        id="grid"
                        width="40"
                        height="40"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 40 0 L 0 0 0 40"
                          fill="none"
                          stroke="#1E3A2B"
                          strokeOpacity="0.08"
                          strokeWidth="1"
                        />
                      </pattern>
                    </defs>
                    <rect width="800" height="500" fill="url(#grid)" />
                    <path
                      d="M-20 120 Q 180 70, 360 150 T 820 110"
                      fill="none"
                      stroke="#1E3A2B"
                      strokeOpacity="0.16"
                      strokeWidth="3"
                    />
                    <path
                      d="M-20 260 Q 220 310, 440 230 T 820 290"
                      fill="none"
                      stroke="#C47A3A"
                      strokeOpacity="0.28"
                      strokeWidth="3.5"
                      strokeDasharray="8 8"
                    />
                    <path
                      d="M150 -10 Q 210 180, 170 510"
                      fill="none"
                      stroke="#1E3A2B"
                      strokeOpacity="0.14"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M520 -10 Q 470 220, 560 510"
                      fill="none"
                      stroke="#1E3A2B"
                      strokeOpacity="0.14"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="410"
                      cy="240"
                      r="95"
                      fill="#1E3A2B"
                      fillOpacity="0.06"
                    />
                    <circle
                      cx="410"
                      cy="240"
                      r="45"
                      fill="#C47A3A"
                      fillOpacity="0.12"
                    />
                  </svg>

                  {/* Top Map Badge */}
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#FAF6EC]/95 border border-[#1E3A2B]/15 px-4 py-1.5 text-xs font-semibold text-[#1E3A2B] shadow-xs">
                      <MapPinIcon className="w-4 h-4 text-[#C47A3A]" />
                      <span>Coimbatore Map Embed Placeholder</span>
                    </span>
                    <span className="rounded-full bg-[#1E3A2B] px-3 py-1 text-[11px] font-medium text-[#D9B36A]">
                      Tamil Nadu
                    </span>
                  </div>

                  {/* Center Pin */}
                  <div className="relative z-10 my-auto flex flex-col items-center text-center py-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1E3A2B] text-[#D9B36A] shadow-xl ring-4 ring-[#FAF6EC]">
                      <MapPinIcon className="w-7 h-7" />
                    </div>
                    <div className="mt-3 rounded-2xl bg-[#FAF6EC]/95 backdrop-blur-sm border border-[#1E3A2B]/15 px-5 py-3 shadow-md">
                      <p className="font-serif text-lg font-semibold text-[#1E3A2B]">
                        {BUSINESS.name}
                      </p>
                      <p className="text-xs sm:text-sm text-[#52665A]">
                        {BUSINESS.location}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Map Actions */}
                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-2">
                    <span className="text-xs text-[#1E3A2B]/75 font-medium">
                      Exact Google Pin shared on booking confirmation
                    </span>
                    <a
                      href="https://maps.google.com/?q=Coimbatore,Tamil+Nadu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1E3A2B] hover:bg-[#14281D] text-[#F5EEDD] px-4 py-2 text-xs font-semibold transition-colors"
                    >
                      <span>View Coimbatore on Maps</span>
                      <span aria-hidden="true">&rarr;</span>
                    </a>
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
                      <p className="text-sm sm:text-base text-[#52665A]">
                        {BUSINESS.location}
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
