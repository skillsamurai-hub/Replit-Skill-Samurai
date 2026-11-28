"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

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
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (hasSeenAnnouncement()) return;

    const timer = window.setTimeout(() => {
      if (hasSeenAnnouncement()) return;
      markAnnouncementSeen();
      setIsOpen(true);
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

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
            <div className="h-2 w-full bg-[#F7BF18]" />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close transition announcement"
              className="absolute right-4 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7BF18]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="bg-[#252070] px-6 pb-7 pt-8 text-white sm:px-9 sm:pb-8 sm:pt-10">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#F7BF18]">
                An Exciting New Chapter
              </p>
              <h2
                id="sprk-transition-title"
                className="max-w-md pr-8 text-3xl font-black leading-tight text-white sm:text-4xl"
              >
                We&apos;re Becoming SPRK Coding Academy!
              </h2>
              <p className="mt-4 inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-bold text-white">
                Same Local Owners. Same Team. Same Locations.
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
