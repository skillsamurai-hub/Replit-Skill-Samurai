"use client";

import { useEffect, useRef } from "react";
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  CalendarDays,
  Code2,
  Cpu,
  ExternalLink,
  Layers,
  Laptop,
  Monitor,
  Star,
  Terminal,
  Wifi,
} from "lucide-react";
import BrandLogoReveal, { preloadTransitionLogos } from "@/components/brand-logo-reveal";
import { useTransitionSchedule } from "@/hooks/use-transition-schedule";
import styles from "./transition-announcement.module.css";

const NEW_WEBSITE_URL = "https://sprkcodingacademy.com";

const UPCOMING_IMPROVEMENTS = [
  { title: "New Programs & Pathways", text: "More opportunities to explore interests and develop new skills.", Icon: Code2 },
  { title: "Flexible Learning", text: "Learning options that better support your family's schedule.", Icon: Layers },
  { title: "At-Home Curriculum Access", text: "More opportunities to continue learning outside the classroom.", Icon: Laptop },
  { title: "Student Learning Experience", text: "Enhanced learning experiences and better visibility into your child's progress.", Icon: BarChart3 },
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
  const { launched, showEastKildonanNotice, showDecemberBreak } = useTransitionSchedule();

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
      <div className="w-full bg-[#252070] text-white" aria-hidden="true" inert>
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

      <div className={`${styles.gate} fixed inset-0 z-[2147483647] flex items-center justify-center overflow-hidden bg-[#0f0d33]/85 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-sm sm:p-6`}>
        <section
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby="sprk-transition-title"
          aria-describedby="sprk-transition-description"
          className="relative flex max-h-[min(94dvh,calc(100dvh_-_env(safe-area-inset-top)_-_env(safe-area-inset-bottom)_-_1.5rem))] w-full min-w-0 max-w-[760px] flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_80px_-20px_rgba(15,13,51,0.55),0_8px_24px_-12px_rgba(37,32,112,0.35)] outline-none motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-300"
        >
          <div
            tabIndex={0}
            role="region"
            aria-label="Announcement details"
            className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#25AFF4]"
          >
            {/* Header */}
            <header className="relative isolate overflow-hidden bg-gradient-to-br from-[#252070] via-[#1f2a68] to-[#1A3660] px-5 pb-6 pt-5 text-center sm:px-10 sm:pb-8 sm:pt-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18]"
                style={{
                  backgroundImage: "radial-gradient(rgba(233,234,247,0.9) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                  maskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
                  WebkitMaskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
                }}
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 text-[#E9EAF7] opacity-[0.07]">
                <Cpu className="absolute -left-3 top-6 h-20 w-20" strokeWidth={1.25} />
                <Terminal className="absolute right-4 top-4 h-14 w-14 sm:right-8" strokeWidth={1.25} />
                <Monitor className="absolute -right-4 bottom-4 hidden h-24 w-24 sm:block" strokeWidth={1.25} />
                <Wifi className="absolute bottom-6 left-10 hidden h-12 w-12 sm:block" strokeWidth={1.25} />
              </div>

              <div className="mx-auto max-w-[420px]">
                <BrandLogoReveal />
              </div>

              <p className="mt-3 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-[#25AFF4] sm:text-xs">
                A New Chapter for Winnipeg Families
              </p>
              <h2
                id="sprk-transition-title"
                className="mt-2 font-heading text-[1.65rem] font-extrabold leading-[1.1] text-white sm:text-[2.35rem]"
              >
                <span className="block">A New Name.</span>
                <span className="block bg-gradient-to-r from-[#695DEF] to-[#25AFF4] bg-clip-text text-transparent">
                  An Exciting New Chapter.
                </span>
              </h2>
              <p className="mt-4 flex justify-center">
                <span className="inline-block rounded-2xl border border-white/15 bg-white/[0.08] px-4 py-2 text-xs font-semibold leading-snug text-[#E9EAF7] sm:rounded-full sm:text-sm">
                  Same Local Owners. Same Trusted Team. Same 3 Winnipeg Locations.
                </span>
              </p>
            </header>

            {/* Body */}
            <div className="space-y-6 px-5 py-6 sm:px-10 sm:py-8">
              <div id="sprk-transition-description" className="space-y-3 text-[0.95rem] leading-relaxed text-[#1A3660]/85">
                <p>
                  We&apos;re excited to announce that Skill Samurai Winnipeg is {launched ? "now" : "becoming"}{" "}
                  <strong className="font-bold text-[#252070]">SPRK Coding Academy</strong> (pronounced{" "}
                  &ldquo;Spark&rdquo;), our independent, locally owned coding academy.
                </p>
                <p>
                  Since 2023, we&apos;ve been helping Winnipeg kids and teens build confidence, develop
                  real-world technology skills and discover their potential.
                </p>
              </div>

              <section aria-labelledby="sprk-whats-ahead">
                <h3 id="sprk-whats-ahead" className="font-heading text-lg font-extrabold text-[#252070] sm:text-xl">
                  You&apos;ve Asked. We&apos;ve Listened.
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#1A3660]/75">
                  We&apos;re working on exciting improvements based on feedback from our students and families.
                </p>
                <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4">
                  {UPCOMING_IMPROVEMENTS.map(({ title, text, Icon }) => (
                    <li
                      key={title}
                      className="flex min-w-0 flex-col rounded-2xl border border-[#E9EAF7] bg-[#E9EAF7]/60 p-3 shadow-[0_2px_10px_-4px_rgba(37,32,112,0.12)] sm:p-4"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#695DEF]">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span className="mt-3 text-[0.82rem] font-bold leading-snug text-[#252070] [overflow-wrap:anywhere] sm:text-sm">
                        {title}
                      </span>
                      <span className="mt-1 text-xs leading-snug text-[#1A3660]/70">{text}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section
                aria-labelledby="sprk-launch"
                className="flex items-start gap-3.5 rounded-2xl bg-[#E9EAF7]/70 p-4 sm:items-center sm:p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#695DEF] shadow-sm">
                  {launched ? (
                    <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <CalendarDays className="h-5 w-5" aria-hidden="true" />
                  )}
                </span>
                <div className="min-w-0">
                  <h3 id="sprk-launch" className="font-heading text-base font-extrabold text-[#252070] sm:text-lg">
                    {launched ? (
                      "We've Officially Launched!"
                    ) : (
                      <>
                        Official Launch: <span className="text-[#695DEF]">December 4, 2026</span>
                      </>
                    )}
                  </h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#1A3660]/80">
                    {launched
                      ? "Our new brand and website are now live. Visit sprkcodingacademy.com for programs, locations and updates."
                      : "Our new brand and website officially launch on December 4."}
                  </p>
                </div>
              </section>

              {showDecemberBreak && (
                <section
                  aria-labelledby="sprk-class-announcement"
                  className="overflow-hidden rounded-2xl border border-[#252070]/15 bg-white shadow-[0_2px_12px_-6px_rgba(37,32,112,0.2)]"
                >
                  <div className="flex items-center gap-2.5 border-b border-[#252070]/10 bg-[#252070] px-4 py-3 sm:px-5">
                    <CalendarDays className="h-4 w-4 shrink-0 text-[#25AFF4]" aria-hidden="true" />
                    <h3 id="sprk-class-announcement" className="font-heading text-base font-extrabold text-white">
                      December Transition Break
                    </h3>
                  </div>
                  <div className="px-4 py-4 sm:px-5">
                    <ul className="space-y-2.5 text-sm leading-relaxed text-[#1A3660]/90">
                      <li className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#695DEF]" />
                        <span>
                          North East and Seven Oaks regular classes are paused during{" "}
                          <strong className="font-bold text-[#252070]">December</strong>.
                        </span>
                      </li>
                      {showEastKildonanNotice && (
                        <li className="flex gap-2.5">
                          <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#695DEF]" />
                          <span>
                            East Kildonan classes continue on{" "}
                            <strong className="font-bold text-[#252070]">December 4 and 11</strong>.
                          </span>
                        </li>
                      )}
                      <li className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#695DEF]" />
                        <span>
                          Regular weekly classes resume at all three locations the week of{" "}
                          <strong className="font-bold text-[#252070]">January 4, 2027</strong>.
                        </span>
                      </li>
                    </ul>
                    <p className="mt-4 rounded-xl bg-[#E9EAF7]/60 px-3.5 py-2.5 text-xs leading-relaxed text-[#1A3660]/80">
                      December tuition is fully credited towards January to guarantee your child&apos;s spot.
                      Families receiving this credit will not be charged again for January tuition.
                    </p>
                  </div>
                </section>
              )}

              <div className="pt-1 text-center">
                <div className="flex justify-center gap-0.5 text-[#695DEF]" role="img" aria-label="Five stars">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#252070]">160+ Five-Star Google Reviews</p>
                <p className="mt-0.5 text-xs text-[#1A3660]/60">Proudly serving Winnipeg families since 2023.</p>
              </div>
            </div>
          </div>

          {/* Pinned CTA */}
          <div className="shrink-0 border-t border-[#E9EAF7] bg-white px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 shadow-[0_-8px_20px_-14px_rgba(37,32,112,0.3)] sm:px-10 sm:py-5">
            <a
              href={NEW_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackTransitionEvent("SprkWebsiteCtaClicked")}
              aria-describedby="sprk-website-link-note"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#695DEF] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(105,93,239,0.7)] transition-[background-color,transform] duration-200 hover:bg-[#5a4fe0] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25AFF4] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:active:scale-100 sm:text-base"
            >
              {launched ? "Visit Our New Website" : "Explore SPRK Coding Academy"}
              <ArrowRight className="h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
              <ExternalLink className="h-4 w-4 shrink-0 opacity-80" aria-hidden="true" />
            </a>
            <p id="sprk-website-link-note" className="mt-2 text-center text-xs text-[#1A3660]/60">
              Opens sprkcodingacademy.com in a new tab.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
