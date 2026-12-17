"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  BUSINESS,
  ROOM_OPTIONS,
  type RoomOption,
  getRoomWhatsAppUrl,
} from "@/lib/farmstay";
import { CheckIcon, WhatsAppIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface ActiveGalleryState {
  room: RoomOption;
  index: number;
}

export function RoomsSection() {
  const [activeGallery, setActiveGallery] =
    useState<ActiveGalleryState | null>(null);

  const close = useCallback(() => setActiveGallery(null), []);

  const showPrev = useCallback(() => {
    setActiveGallery((prev) => {
      if (!prev) return null;
      const total = prev.room.photos.length;
      return { ...prev, index: (prev.index - 1 + total) % total };
    });
  }, []);

  const showNext = useCallback(() => {
    setActiveGallery((prev) => {
      if (!prev) return null;
      const total = prev.room.photos.length;
      return { ...prev, index: (prev.index + 1) % total };
    });
  }, []);

  useEffect(() => {
    if (!activeGallery) return;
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
  }, [activeGallery, close, showPrev, showNext]);

  const currentPhoto = activeGallery
    ? activeGallery.room.photos[activeGallery.index]
    : null;

  return (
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
              Browse photos of each room and space just like a booking guide,
              then tap to enquire directly on WhatsApp.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {ROOM_OPTIONS.map((room, index) => {
            const thumbs = room.photos.slice(1, 4);
            const remainingCount = Math.max(0, room.photos.length - 4);

            return (
              <Reveal key={room.id} delayMs={index * 90} className="h-full">
                <article
                  className={`group flex flex-col h-full overflow-hidden rounded-3xl bg-[#FAF6EC] border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                    room.featured
                      ? "border-[#D9B36A] shadow-lg ring-1 ring-[#D9B36A]/40"
                      : "border-[#1E3A2B]/12 shadow-sm"
                  }`}
                >
                  {/* Booking.com-style Main Image + 3-Thumbnail Strip */}
                  <div className="p-2.5 pb-0">
                    <button
                      type="button"
                      onClick={() => setActiveGallery({ room, index: 0 })}
                      className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#1E3A2B]/10 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C47A3A]"
                      aria-label={`View ${room.name} photos (${room.photos.length} photos)`}
                    >
                      <Image
                        src={room.image}
                        alt={room.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#14281D]/55 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 flex items-center gap-2">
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
                      <span className="absolute bottom-3 left-3 rounded-full bg-[#FAF6EC]/92 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-[#1E3A2B]">
                        {room.sleeps}
                      </span>
                      <span className="absolute bottom-3 right-3 rounded-full bg-[#14281D]/80 backdrop-blur-sm border border-[#D9B36A]/40 px-2.5 py-1 text-[11px] font-medium text-[#F5EEDD]">
                        {room.photos.length} photos
                      </span>
                    </button>

                    {/* 3-Thumbnail Strip with "+N photos" on last tile */}
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {thumbs.map((thumb, tIdx) => {
                        const photoIdx = tIdx + 1;
                        const isLastTile =
                          tIdx === thumbs.length - 1 && remainingCount > 0;
                        return (
                          <button
                            key={thumb.src + tIdx}
                            type="button"
                            onClick={() =>
                              setActiveGallery({ room, index: photoIdx })
                            }
                            aria-label={
                              isLastTile
                                ? `Show all ${room.photos.length} photos for ${room.name}`
                                : thumb.alt
                            }
                            className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#1E3A2B]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C47A3A]"
                          >
                            <Image
                              src={thumb.src}
                              alt={thumb.alt}
                              fill
                              sizes="(max-width: 768px) 30vw, 10vw"
                              className="object-cover transition-transform duration-500 hover:scale-105"
                            />
                            {isLastTile && (
                              <span className="absolute inset-0 flex items-center justify-center bg-[#14281D]/68 backdrop-blur-[1px] text-xs font-semibold text-[#F5EEDD] transition-colors hover:bg-[#14281D]/55">
                                +{remainingCount} photos
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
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
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-[#52665A]">
          Check-In: {BUSINESS.checkInTime} &bull; Check-Out:{" "}
          {BUSINESS.checkOutTime}. Tap any room photo to slide through all views,
          or tap &ldquo;Book This Room&rdquo; to confirm dates on WhatsApp.
        </p>
      </div>

      {/* Room Photo Slider Modal */}
      {activeGallery && currentPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeGallery.room.name} photo slider`}
          onClick={close}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0F1F16]/95 backdrop-blur-md p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto w-full max-w-5xl flex items-center justify-between gap-4 text-[#F5EEDD]"
          >
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#D9B36A]">
                {activeGallery.room.name} &bull; {activeGallery.index + 1} /{" "}
                {activeGallery.room.photos.length}
              </span>
              <h3 className="font-serif text-lg sm:text-2xl font-medium">
                {currentPhoto.alt}
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={getRoomWhatsAppUrl(activeGallery.room.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#D9B36A] hover:bg-[#C47A3A] text-[#14281D] hover:text-[#F5EEDD] px-4 py-2 text-xs font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Book {activeGallery.room.name}</span>
              </a>
              <button
                type="button"
                onClick={close}
                aria-label="Close room slider"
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
          </div>

          {/* Main Slide */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto w-full max-w-5xl flex-1 my-3 min-h-[260px]"
          >
            <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#14281D] border border-[#D9B36A]/20 shadow-2xl">
              <Image
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous room photo"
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
              aria-label="Next room photo"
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

          {/* Bottom Thumbnail Filmstrip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto w-full max-w-5xl overflow-x-auto pb-1"
          >
            <div className="flex items-center gap-2 w-max mx-auto">
              {activeGallery.room.photos.map((photo, idx) => {
                const isSelected = idx === activeGallery.index;
                return (
                  <button
                    key={photo.src + idx}
                    type="button"
                    onClick={() =>
                      setActiveGallery((prev) =>
                        prev ? { ...prev, index: idx } : null
                      )
                    }
                    aria-label={`View photo ${idx + 1}: ${photo.alt}`}
                    className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                      isSelected
                        ? "border-[#D9B36A] scale-105 opacity-100"
                        : "border-transparent opacity-55 hover:opacity-90"
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
