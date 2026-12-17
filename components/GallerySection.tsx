"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  BUSINESS,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/lib/farmstay";
import { InstagramIcon } from "./Icons";
import { Reveal } from "./Reveal";

const INITIAL_ALL_COUNT = 8;

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categoryItems =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const visibleItems =
    selectedCategory === "All" && !showAllPhotos
      ? categoryItems.slice(0, INITIAL_ALL_COUNT)
      : categoryItems;

  const lightboxItems =
    selectedCategory === "All" ? GALLERY_ITEMS : categoryItems;

  const close = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + lightboxItems.length) % lightboxItems.length
    );
  }, [lightboxItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % lightboxItems.length
    );
  }, [lightboxItems.length]);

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

  const activeItem =
    activeIndex !== null ? lightboxItems[activeIndex] ?? null : null;

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FAF6EC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C47A3A] mb-3">
                Inside Aishwaryam
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E3A2B] leading-tight">
                Real Moments Across the Farmstay
              </h2>
              <p className="mt-3 text-[#52665A] text-base sm:text-lg">
                Explore all {GALLERY_ITEMS.length} photos of our private pool,
                sunlit lawn, AC suites, pavilion dining, night cinema, and fresh
                food menus. Tap any frame to slide through full screen.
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
            </div>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter gallery photos"
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            const count =
              category === "All"
                ? GALLERY_ITEMS.length
                : GALLERY_ITEMS.filter((i) => i.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 ${
                  isSelected
                    ? "bg-[#1E3A2B] text-[#F5EEDD] shadow-sm border border-[#1E3A2B]"
                    : "bg-[#F5EEDD] text-[#1E3A2B]/80 border border-[#1E3A2B]/15 hover:border-[#C47A3A] hover:text-[#1E3A2B]"
                }`}
              >
                {category}{" "}
                <span
                  className={
                    isSelected ? "text-[#D9B36A]" : "text-[#52665A]/80"
                  }
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[230px] sm:auto-rows-[240px] gap-4 sm:gap-5">
          {visibleItems.map((item, idx) => {
            const isLastPreviewCard =
              selectedCategory === "All" &&
              !showAllPhotos &&
              idx === visibleItems.length - 1 &&
              categoryItems.length > INITIAL_ALL_COUNT;
            const hiddenCount = categoryItems.length - INITIAL_ALL_COUNT;

            return (
              <div
                key={item.id}
                className={`${
                  selectedCategory === "All"
                    ? item.spanClass
                    : item.portrait
                      ? "md:col-span-2 md:row-span-2"
                      : "md:col-span-2 md:row-span-1"
                } h-full`}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (isLastPreviewCard) {
                      setShowAllPhotos(true);
                    } else {
                      setActiveIndex(idx);
                    }
                  }}
                  className="group relative h-full w-full overflow-hidden rounded-2xl bg-[#1E3A2B]/10 text-left shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C47A3A]"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={`transition-transform duration-700 ease-out group-hover:scale-105 ${
                      item.category === "Food Menu"
                        ? "object-cover object-top"
                        : "object-cover"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14281D]/80 via-[#14281D]/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                  {isLastPreviewCard ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#14281D]/70 backdrop-blur-[2px] text-center p-4 transition-colors group-hover:bg-[#14281D]/60">
                      <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#D9B36A]">
                        +{hiddenCount}
                      </span>
                      <span className="mt-1 text-sm font-semibold text-[#F5EEDD]">
                        Show All {GALLERY_ITEMS.length} Photos
                      </span>
                    </div>
                  ) : (
                    <>
                      <span className="absolute top-3 left-3 rounded-full bg-[#14281D]/72 backdrop-blur-sm border border-[#D9B36A]/40 px-3 py-1 text-[11px] font-medium text-[#F5EEDD]">
                        {item.category}
                      </span>

                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-2">
                        <div>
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
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Expand / Collapse & Lightbox Trigger */}
        {selectedCategory === "All" &&
          categoryItems.length > INITIAL_ALL_COUNT && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setShowAllPhotos((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-[#1E3A2B]/25 bg-[#F5EEDD] hover:border-[#C47A3A] text-[#1E3A2B] px-6 py-3 text-sm font-semibold transition-colors"
              >
                {showAllPhotos
                  ? "Show Fewer Photos"
                  : `View All ${GALLERY_ITEMS.length} Photos`}
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex(0)}
                className="inline-flex items-center gap-2 rounded-full bg-[#1E3A2B] hover:bg-[#C47A3A] text-[#F5EEDD] px-6 py-3 text-sm font-semibold transition-colors"
              >
                Open Full-Screen Slider
              </button>
            </div>
          )}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={close}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0F1F16]/95 backdrop-blur-md p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto w-full max-w-5xl flex items-center justify-between text-[#F5EEDD]"
          >
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#D9B36A]">
                {activeItem.category} &bull; {(activeIndex ?? 0) + 1} /{" "}
                {lightboxItems.length}
              </span>
              <h3 className="font-serif text-lg sm:text-2xl font-medium">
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

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto w-full max-w-5xl flex-1 my-3 min-h-[260px]"
          >
            <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#14281D] shadow-2xl border border-[#D9B36A]/20">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#14281D]/80 hover:bg-[#1E3A2B] border border-[#D9B36A]/40 text-[#F5EEDD] transition-colors"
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
              className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#14281D]/80 hover:bg-[#1E3A2B] border border-[#D9B36A]/40 text-[#F5EEDD] transition-colors"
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

          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto w-full max-w-5xl text-center text-xs sm:text-sm text-[#F5EEDD]/80"
          >
            {activeItem.alt}
          </div>
        </div>
      )}
    </section>
  );
}
