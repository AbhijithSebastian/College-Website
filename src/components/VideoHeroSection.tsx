"use client";

import React, { useState, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Volume2,
  VolumeX,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Film,
  X,
} from "lucide-react";
import { HERO_VIDEO, AUDIENCE_GATEWAY_OPTIONS } from "@/data/navigation";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function VideoHeroSection() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const [isMuted, setIsMuted] = useState(true);
  const [theaterOpen, setTheaterOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(AUDIENCE_GATEWAY_OPTIONS[0].id);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    if (!nextMuted) {
      video.volume = 1;
      if (video.paused) {
        video.play().catch(() => {});
      }
    }
    setIsMuted(nextMuted);
  };

  const openTheater = () => {
    if (videoRef.current) {
      videoRef.current.muted = true;
    }
    setIsMuted(true);
    setTheaterOpen(true);
  };

  const selectedOption =
    AUDIENCE_GATEWAY_OPTIONS.find((opt) => opt.id === selectedId) ??
    AUDIENCE_GATEWAY_OPTIONS[0];

  const handleGatewayGo = () => {
    if (selectedOption.external) {
      window.open(selectedOption.href, "_blank", "noopener,noreferrer");
    } else {
      router.push(selectedOption.href);
    }
  };

  return (
    <>
      {/* HERO: Native HTML5 Full-Bleed SJCET Campus Video with Bottom Bar Pinned at Exact Bottom */}
      <section
        id="hero"
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0a0a0c] text-white"
      >
        {/* Native HTML5 Video Background */}
        <video
          ref={videoRef}
          autoPlay={!reducedMotion}
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          poster={HERO_VIDEO.posterUrl}
          onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
          aria-label={HERO_VIDEO.description}
          className="absolute inset-0 h-full w-full object-cover z-0"
        >
          <source src={HERO_VIDEO.localSrc} type="video/mp4" />
        </video>

        {/* Two-part USF-inspired Scrim: Soft top header contrast + airy center so video shines */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-gradient-to-b from-black/55 via-black/15 to-black/45"
        />

        {/* Upper Hero Stage (Centers text & anchors Play/Pause above the bottom bar) */}
        <div className="relative z-[2] flex-1 flex items-center justify-center pt-28 pb-20 md:pt-36 md:pb-24 px-5 sm:px-8 text-center">
          <div className="max-w-[900px] mx-auto mix-blend-screen">
            <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-white/75 mb-2">
              SJCET Palai · Autonomous
            </p>

            <h1 className="font-display text-[48px] sm:text-[64px] lg:text-[78px] font-bold uppercase leading-[1.02] tracking-[0.02em] text-white/85 drop-shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
              25 Years of Excellence
            </h1>

            <p className="mt-3 text-[16px] sm:text-[20px] font-normal leading-[1.4] text-white/80 max-w-xl mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
              St. Joseph&apos;s College of Engineering &amp; Technology, Palai
            </p>

            {/* Compact Underlined Arrow CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              <Link
                href="/sjcet-overview"
                className="group inline-flex items-center gap-2 text-[15px] sm:text-[16px] font-semibold text-white/85 underline decoration-white/60 decoration-2 underline-offset-[6px] hover:text-white hover:decoration-white transition-colors"
              >
                <span>Explore our story</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <button
                type="button"
                onClick={openTheater}
                className="group inline-flex items-center gap-2 text-[15px] sm:text-[16px] font-semibold text-white/85 underline decoration-white/60 decoration-2 underline-offset-[6px] hover:text-white hover:decoration-white transition-colors"
              >
                <Film className="h-4 w-4" />
                <span>Watch film</span>
              </button>
            </div>
          </div>

          {/* Bottom-Right Mute/Unmute Control cleanly positioned above the bottom bar */}
          <div className="absolute bottom-5 right-5 sm:bottom-6 sm:right-8 z-[3]">
            <button
              type="button"
              onClick={toggleMute}
              aria-pressed={!isMuted}
              aria-label={
                isMuted
                  ? "Unmute campus background video"
                  : "Mute campus background video"
              }
              title={isMuted ? "Unmute audio" : "Mute audio"}
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/85 bg-black/30 backdrop-blur-xs text-white hover:bg-white hover:text-[#1d1d1f] transition-colors"
            >
              {isMuted ? (
                <VolumeX className="h-5 w-5" />
              ) : (
                <Volume2 className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Bottom Bar Aligned to the Exact Bottom Area of the Hero Section */}
        <div
          role="region"
          aria-label="Start your journey at SJCET Palai"
          className="relative z-[3] mt-auto w-full bg-[#1d1d1f]/88 backdrop-blur-xl border-t border-white/15 py-2.5 sm:py-3 px-4 sm:px-6"
        >
          <div className="max-w-[740px] mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-center gap-2.5 sm:gap-3">
            <label
              htmlFor="audience-select"
              className="text-[15px] sm:text-[16px] font-semibold tracking-tight text-white text-center md:text-left shrink-0"
            >
              Start your journey:
            </label>

            <div className="relative flex-1 min-w-0">
              <select
                id="audience-select"
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                className="w-full h-9 appearance-none rounded border border-white/40 bg-[#2a2a2e] hover:border-white/70 text-white font-display text-[14.5px] sm:text-[15px] font-semibold uppercase tracking-wide pl-3.5 pr-9 focus:outline-none focus:border-[#2997ff] cursor-pointer"
              >
                {AUDIENCE_GATEWAY_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id} className="bg-[#1d1d1f]">
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="h-4 w-4 text-white pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
            </div>

            <button
              type="button"
              onClick={handleGatewayGo}
              aria-live="polite"
              aria-label={`Get info: ${selectedOption.label}`}
              className="inline-flex items-center justify-center gap-1 h-9 rounded bg-[#0071e3] hover:bg-[#0077ed] text-white text-[13px] font-semibold px-4 sm:px-5 transition-colors shrink-0"
            >
              <span>Get Info</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Theater Modal for Full SJCET Film with Audio */}
      {theaterOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          onClick={() => setTheaterOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 bg-[#1d1d1f] text-white border-b border-white/10">
              <p className="text-[13.5px] font-semibold truncate">
                {HERO_VIDEO.title} — Official SJCET Palai Campus Film
              </p>
              <button
                type="button"
                onClick={() => setTheaterOpen(false)}
                aria-label="Close video player"
                className="rounded-full p-1.5 hover:bg-white/10 text-white/80 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <video
                src={HERO_VIDEO.localSrc}
                poster={HERO_VIDEO.posterUrl}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain bg-black"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
