"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, CalendarDays, Check, Star } from "lucide-react";
import BrandLogoReveal, { preloadTransitionLogos } from "@/components/brand-logo-reveal";

const NEW_WEBSITE_URL = "https://sprkcodingacademy.com";
const UPCOMING_IMPROVEMENTS = [
  "More flexible learning options",
  "At-home curriculum access",
  "Enhanced student learning experiences",
  "New programs and learning pathways",
];

function trackTransitionEvent(event: string) {
  try {
    const analyticsWindow = window as Window & {
      fbq?: (method: string, event: string) => void;
    };
    if (!analyticsWindow.fbq) return false;
    analyticsWindow.fbq("trackCustom", event);
    return true;
  } catch {
    // Existing analytics must never prevent navigation.
    return true;
  }
}

export default function TransitionAnnouncement() {
  const dialogRef = useRef<HTMLElement>(null);
  const viewedRef = useRef(false);

  useEffect(() => {
    preloadTransitionLogos();
    // Allow the site's existing Meta Pixel to initialize; do not add a tracker.
    let attempts = 0;
    const trackView = () => {
      if (viewedRef.current) return;
      viewedRef.current = trackTransitionEvent("TransitionModalViewed");
      if (!viewedRef.current && ++attempts < 10) timer = window.setTimeout(trackView, 500);
    };
    let timer = window.setTimeout(trackView, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
      }
      if (event.key !== "Tab") return;
      const controls = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex="0"]',
      );
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === dialogRef.current)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = "hidden";
    dialogRef.current?.focus({ preventScroll: true });
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <>
      <div className="w-full bg-[#252070] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 px-4 py-2.5 text-center sm:flex-row sm:gap-3 sm:py-3">
          <p className="text-sm font-semibold leading-snug sm:text-base">
            Exciting news! Skill Samurai Winnipeg is becoming SPRK Coding Academy.
          </p>
          <a
            href={NEW_WEBSITE_URL}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F7BF18] px-4 py-1.5 text-sm font-bold text-[#252070] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#252070]"
          >
            Visit Our New Website <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

        <div
          className="fixed inset-0 z-[2147483647] flex items-center justify-center bg-[#15133d]/90 px-[4vw] pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))] backdrop-blur-sm sm:p-5"
        >
          <section
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sprk-transition-title"
            aria-describedby="sprk-transition-description"
            className="relative flex max-h-[min(92dvh,calc(100dvh_-_env(safe-area-inset-top)_-_env(safe-area-inset-bottom)_-_2rem))] w-full max-w-[600px] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl outline-none motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-200"
          >
            <div className="min-h-0 overflow-y-auto overscroll-contain">
            <div className="bg-gradient-to-br from-white via-[#FBFAFF] to-[#EEECFF] px-5 pb-4 pt-5 sm:px-7">
              <BrandLogoReveal />
              <h2
                id="sprk-transition-title"
                className="mt-4 text-center text-[1.4rem] font-black leading-tight text-[#252070] sm:text-[1.75rem]"
              >
                Skill Samurai Winnipeg is now SPRK Coding Academy!
              </h2>
              <p className="mt-3 flex justify-center text-center">
                <span className="inline-flex rounded-2xl border border-[#695DEF]/15 bg-white/75 px-3 py-2 text-xs font-bold text-[#252070] sm:rounded-full sm:text-sm">
                Same Local Owners. Same Team. Same 3 Winnipeg Locations.
                </span>
              </p>
            </div>

            <div className="px-5 py-4 sm:px-7">
              <div
                id="sprk-transition-description"
                className="space-y-2.5 text-sm leading-relaxed text-slate-700"
              >
                <p>
                  We&apos;re excited to announce that Skill Samurai Winnipeg is
                  now SPRK Coding Academy (pronounced
                  &ldquo;Spark&rdquo;), our independent, locally owned coding
                  academy.
                </p>
                <p>
                  Since 2023, we&apos;ve been helping Winnipeg kids and teens build
                  confidence, develop real-world technology skills and discover their potential.
                </p>
              </div>

              <section aria-labelledby="sprk-whats-ahead" className="mt-4">
                <h3 id="sprk-whats-ahead" className="text-sm font-extrabold text-[#252070]">
                  What&apos;s Ahead
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  You&apos;ve shared your feedback, and we&apos;ve been listening!
                  We&apos;re working on exciting improvements for our students and families, including:
                </p>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {UPCOMING_IMPROVEMENTS.map((improvement) => (
                    <li key={improvement} className="flex items-start gap-2 text-sm leading-snug text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#695DEF]" aria-hidden="true" />
                      {improvement}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="sprk-class-announcement" className="mt-4 flex gap-3 rounded-2xl border border-[#695DEF]/20 bg-[#695DEF]/[0.07] px-4 py-3">
                <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-[#695DEF]" aria-hidden="true" />
                <div>
                  <h3 id="sprk-class-announcement" className="text-sm font-extrabold text-[#252070]">
                    December Transition Break
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    Regular weekly classes resume the week of{" "}
                    <strong className="font-extrabold text-[#252070]">January 4, 2027</strong>.
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    East Kildonan classes continue on <strong>December 4 and 11</strong>.
                  </p>
                </div>
              </section>

              <div className="mt-4 text-center">
                <div className="flex justify-center gap-0.5 text-[#695DEF]" role="img" aria-label="Five stars">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-1 text-sm font-bold text-[#252070]">160+ Five-Star Google Reviews</p>
                <p className="mt-0.5 text-xs text-slate-500">Proudly serving Winnipeg families since 2023.</p>
              </div>
            </div>
            </div>
            <div className="shrink-0 border-t border-[#695DEF]/10 bg-white px-6 py-4 sm:px-9 sm:py-5">
              <a
                href={NEW_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackTransitionEvent("SprkWebsiteCtaClicked")}
                aria-describedby="sprk-website-link-note"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#695DEF] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#695DEF]/20 transition-[background-color,transform] hover:bg-[#252070] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#252070] focus-visible:ring-offset-2 sm:text-base"
              >
                Explore SPRK Coding Academy
                <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
              <p id="sprk-website-link-note" className="mt-2 text-center text-xs text-slate-500">
                Opens sprkcodingacademy.com in a new tab.
              </p>
            </div>
          </section>
        </div>
    </>
  );
}
