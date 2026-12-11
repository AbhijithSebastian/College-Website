"use client";

import React, { useState, useRef, useSyncExternalStore, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Volume2,
  VolumeX,
  ArrowRight,
  ChevronDown,
  ChevronRight,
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

  const [isMuted, setIsMuted] = useState(false);
  const [textVisible, setTextVisible] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    // Browsers often auto-mute autoplay videos; try to enable audio.
    // If the browser blocks it, the video stays muted and the user can
    // click the unmute button.
    video.muted = false;
    video.volume = 1;
    setIsMuted(false);

    const timer = setTimeout(() => setTextVisible(false), 4000);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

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
      {/* HERO: Video background with centered text that fades, and bottom nav */}
      <section
        id="hero"
        className="flex flex-col min-h-[100svh] w-full overflow-hidden bg-[#0a0a0c] text-white"
      >
        {/* Video background fills the section */}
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
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={HERO_VIDEO.localSrc} type="video/mp4" />
        </video>

        {/* Scrim overlay for text readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-black/30"
        />

        {/* Fading title and subtitle - centered, fills remaining space */}
        <div className="relative z-2 flex-1 flex items-center justify-center pt-20 pb-12 px-4 sm:px-8 text-center">
          <div className="max-w-[900px] mx-auto">
            {textVisible && (
              <h1 className="font-display text-[48px] sm:text-[64px] lg:text-[78px] font-bold uppercase leading-[1.02] tracking-[0.02em] text-white/85 drop-shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
                25 Years of Excellence
              </h1>
            )}

            {textVisible && (
              <p className="mt-3 text-[16px] sm:text-[20px] font-normal leading-[1.4] text-white/80 max-w-xl mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
                St. Joseph&apos;s College of Engineering &amp; Technology, Palai
              </p>
            )}
          </div>
        </div>

        {/* Mute/unmute control - bottom right of hero, just above the Start your journey bar */}
        <button
          type="button"
          onClick={toggleMute}
          aria-pressed={isMuted}
          aria-label={
            isMuted ? "Unmute campus background video" : "Mute campus background video"
          }
          title={isMuted ? "Unmute audio" : "Mute audio"}
          className="absolute bottom-[168px] right-4 md:bottom-[76px] md:right-6 z-3 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/85 bg-black/40 backdrop-blur-xs text-white hover:bg-white hover:text-[#1d1d1f] transition-colors"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>

        {/* Bottom text and link - centered, stays visible after title fades, above the nav */}
        <div className="relative z-2 flex flex-col items-center text-center pb-2 pt-4">
          {textVisible && (
            <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-white/75 mb-2">
              The SJCET Palai · Autonomous
            </p>
          )}
          <Link
            href="/sjcet-overview"
            className="inline-flex items-center gap-2 text-[15px] sm:text-[16px] font-semibold text-white/85 underline decoration-white/60 decoration-2 underline-offset-[6px] hover:text-white hover:decoration-white transition-colors"
          >
            <span>Explore our story</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Bottom navigation bar - stays at exact bottom of hero */}
        <div
          role="region"
          aria-label="Start your journey at SJCET Palai"
          className="relative mt-auto w-full bg-[#1d1d1f]/88 backdrop-blur-xl border-t border-white/15 py-3 px-4 sm:px-6"
        >
          <div className="max-w-[740px] mx-auto flex flex-col md:flex-row items-center justify-center gap-3 sm:gap-4">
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
    </>
  );
}
