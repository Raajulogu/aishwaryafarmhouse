"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { BUSINESS, GALLERY_ITEMS } from "@/lib/farmstay";
import { InstagramIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, showPrev, showNext]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FAF6EC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C47A3A] mb-3">
                Showcase Farmhouse
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E3A2B] leading-tight">
                Glimpses of Calm &amp; Green Living
              </h2>
              <p className="mt-3 text-[#52665A] text-base sm:text-lg">
                From morning dips in the private pool to starlit evenings on the lawn.
                Tap any frame to view in full screen.
              </p>
            </div>
            <div className="flex flex-col items-start md:items-end gap-2">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#1E3A2B]/20 bg-[#F5EEDD] px-4 py-2 text-sm font-medium text-[#1E3A2B] hover:border-[#C47A3A] hover:text-[#C47A3A] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>{BUSINESS.instagramHandle}</span>
              </a>
              <span className="text-xs text-[#52665A]">
                Demo gallery — slots labeled for easy Instagram photo swap
              </span>
            </div>
          </div>
        </Reveal>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[230px] sm:auto-rows-[240px] gap-4 sm:gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal
              key={item.id}
              delayMs={idx * 60}
              className={`${item.spanClass} h-full`}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group relative h-full w-full overflow-hidden rounded-2xl bg-[#1E3A2B]/10 text-left shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C47A3A]"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14281D]/80 via-[#14281D]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                {/* Top slot label so photos can be swapped easily */}
                <span className="absolute top-3 left-3 rounded-full bg-[#14281D]/70 backdrop-blur-sm border border-[#D9B36A]/40 px-3 py-1 text-[11px] font-medium text-[#F5EEDD]">
                  {item.placeholderTag}
                </span>

                {/* Bottom title */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-2">
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.2em] text-[#D9B36A] font-medium">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-medium text-[#F5EEDD]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5EEDD]/15 text-[#F5EEDD] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={close}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1F16]/92 backdrop-blur-md p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl"
          >
            <div className="flex items-center justify-between text-[#F5EEDD] mb-3 px-1">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#D9B36A]">
                  {activeItem.placeholderTag}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-medium">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-[#F5EEDD] transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#14281D] shadow-2xl border border-[#D9B36A]/20">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-sm text-[#F5EEDD]/80 px-1">
              <span>{activeItem.alt}</span>
              <div className="flex items-center gap-2 shrink-0 ml-4">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 hover:bg-white/20 text-[#F5EEDD] transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 hover:bg-white/20 text-[#F5EEDD] transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
