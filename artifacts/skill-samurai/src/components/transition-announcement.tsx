"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import BrandLogoReveal, { preloadTransitionLogos } from "@/components/brand-logo-reveal";

const ANNOUNCEMENT_KEY = "sprk-transition-announcement-seen";
const NEW_WEBSITE_URL = "https://www.sprkcodingacademy.com/";

function hasSeenAnnouncement() {
  try {
    return window.sessionStorage.getItem(ANNOUNCEMENT_KEY) === "true";
  } catch {
    return false;
  }
}

function markAnnouncementSeen() {
  try {
    window.sessionStorage.setItem(ANNOUNCEMENT_KEY, "true");
  } catch {
    // The announcement remains usable when browser storage is unavailable.
  }
}

export default function TransitionAnnouncement() {
  const [isOpen, setIsOpen] = useState(false);
  const [headlineVisible, setHeadlineVisible] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    preloadTransitionLogos();
    if (hasSeenAnnouncement()) return;

    const timer = window.setTimeout(() => {
      if (hasSeenAnnouncement()) return;
      markAnnouncementSeen();
      setIsOpen(true);
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

  const revealHeadline = useCallback(() => setHeadlineVisible(true), []);
  const replayAnimation = useCallback(() => setHeadlineVisible(false), []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const openAnnouncement = () => {
    markAnnouncementSeen();
    setIsOpen(true);
  };

  return (
    <>
      <div className="w-full bg-[#252070] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 px-4 py-2.5 text-center sm:flex-row sm:gap-3 sm:py-3">
          <p className="text-sm font-semibold leading-snug sm:text-base">
            Exciting news! Skill Samurai Winnipeg is becoming SPRK Coding Academy.
          </p>
          <button
            type="button"
            onClick={openAnnouncement}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F7BF18] px-4 py-1.5 text-sm font-bold text-[#252070] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#252070]"
          >
            Learn More <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-[#15133d]/70 p-0 backdrop-blur-sm sm:items-center sm:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="sprk-transition-title"
            aria-describedby="sprk-transition-description"
            className="relative max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close transition announcement"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#252070]/10 bg-white/85 text-[#252070] shadow-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#695DEF]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="bg-gradient-to-br from-white via-[#FBFAFF] to-[#EEECFF] px-6 pb-6 pt-7 sm:px-9 sm:pb-7 sm:pt-8">
              <BrandLogoReveal onComplete={revealHeadline} onReplayStart={replayAnimation} />
              <h2
                id="sprk-transition-title"
                className={`mt-2 max-w-lg text-center text-2xl font-black leading-tight text-[#252070] transition-[opacity,transform] duration-300 motion-reduce:transition-none sm:text-3xl ${headlineVisible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
              >
                Skill Samurai Winnipeg is now SPRK Coding Academy!
              </h2>
              <p className={`mt-3 flex justify-center text-center transition-opacity duration-300 motion-reduce:transition-none ${headlineVisible ? "opacity-100" : "opacity-0"}`}>
                <span className="inline-flex rounded-full border border-[#695DEF]/15 bg-white/75 px-4 py-2 text-sm font-bold text-[#252070]">
                Same Local Owners. Same Team. Same Locations.
                </span>
              </p>
            </div>

            <div className="px-6 py-6 sm:px-9 sm:py-8">
              <div
                id="sprk-transition-description"
                className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base"
              >
                <p>
                  We&apos;re excited to announce that Skill Samurai Winnipeg is
                  transitioning to SPRK Coding Academy (pronounced
                  &ldquo;Spark&rdquo;), our independent, locally owned coding
                  academy.
                </p>
                <p>
                  We&apos;re working on exciting improvements, more flexible
                  learning options, new programs and enhanced learning
                  experiences to help your child build confidence, discover
                  their passions and prepare for their future.
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-[#695DEF]/20 bg-[#695DEF]/[0.07] px-4 py-3.5">
                <p className="text-sm font-extrabold text-[#252070]">
                  New Website Launching December 2026
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-600">
                  Regular classes resume the week of January 4, 2027.
                </p>
              </div>

              <a
                href={NEW_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#695DEF] px-6 py-3 text-base font-extrabold text-white shadow-lg shadow-[#695DEF]/20 transition-colors hover:bg-[#252070] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#252070] focus-visible:ring-offset-2"
              >
                Get a Sneak Peek
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <p className="mt-3 text-center text-xs text-slate-500">
                Opens the SPRK Coding Academy website in a new tab.
              </p>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
