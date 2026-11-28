"use client";

import React from "react";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Twitter,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
} from "lucide-react";
import logoUrl from "@assets/SkillSamurai_Logo_Full_(1)_(1)_(1)_1776400767722.png";
import { openMakeupModal } from "@/components/ui/modal-events";

const locations = [
  {
    name: "North East",
    address: "1199 Rothesay St.",
    city: "Winnipeg, MB",
    mapsHref: "https://www.google.com/maps/place/Scout:+Coffee+%2B+Community/@49.93695,-97.0822149,17z/data=!3m1!4b1!4m15!1m8!3m7!1s0x52ea70687b88eb87:0xbf9ac5a2210a5553!2s1199+Rothesay+St,+Winnipeg,+MB+R2G+1T6!3b1!8m2!3d49.93695!4d-97.07964!16s%2Fg%2F11rq8kcfmn!3m5!1s0x52ea71db14dd06d5:0xa6c92b43e48a88e3!8m2!3d49.93695!4d-97.07964!16s%2Fg%2F11rqz03s3h?entry=ttu&g_ep=EgoyMDI2MDUyMC4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    name: "Seven Oaks",
    address: "745 Kingsbury Ave.",
    city: "Winnipeg, MB",
    mapsHref: "https://www.google.com/maps/place/Skill+Samurai+-+Coding,+Robotics+%26+STEM+Academy+(Coding+For+Kids+in+Winnipeg)/@49.9482295,-97.1417296,17z/data=!3m1!4b1!4m6!3m5!1s0x41383ce25378dcb3:0x568e52da29e10a8f!8m2!3d49.9482295!4d-97.1391547!16s%2Fg%2F11l5kgf4s7?entry=ttu&g_ep=EgoyMDI2MDUyMC4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    name: "East Kildonan",
    address: "343 Munroe Avenue",
    city: "Winnipeg, MB",
    mapsHref: "https://www.google.com/maps/search/?api=1&query=343+Munroe+Avenue+Winnipeg+MB",
  },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-white relative overflow-hidden">
      <div className="absolute -top-40 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-32 w-96 h-96 bg-accent/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <section
          aria-labelledby="sprk-footer-transition-title"
          className="relative top-8 rounded-3xl border border-white/15 bg-[#252070] p-6 shadow-xl sm:p-8"
        >
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-3xl">
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#F7BF18]">
                Skill Samurai Winnipeg
              </p>
              <h2
                id="sprk-footer-transition-title"
                className="text-2xl font-black leading-tight text-white sm:text-3xl"
              >
                We&apos;re Growing Into Something New!
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                Skill Samurai Winnipeg is becoming SPRK Coding Academy, our
                independent, locally owned coding academy. We&apos;re proud to
                continue supporting Winnipeg families with the same local
                owners, dedicated team and commitment to your child&apos;s
                future.
              </p>
            </div>
            <a
              href="https://www.sprkcodingacademy.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-[#F7BF18] px-6 py-3 text-sm font-extrabold text-[#252070] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#252070] lg:self-center"
            >
              Visit the New Website
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 border-t border-white/20 pt-5">
            <p className="mb-3 text-sm font-bold text-white">
              Questions? We&apos;re here to help!
            </p>
            <div className="grid gap-3 text-sm text-white/90 sm:grid-cols-2 lg:grid-cols-3">
              <a
                href="https://www.sprkcodingacademy.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="break-words underline decoration-white/40 underline-offset-4 hover:text-[#F7BF18]"
              >
                sprkcodingacademy.com
              </a>
              <a
                href="mailto:winnipeg@sprkcodingacademy.com"
                className="break-words underline decoration-white/40 underline-offset-4 hover:text-[#F7BF18]"
              >
                winnipeg@sprkcodingacademy.com
              </a>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                <a
                  href="tel:+14319982155"
                  className="underline decoration-white/40 underline-offset-4 hover:text-[#F7BF18]"
                >
                  Office (Calls Only): 431-998-2155
                </a>
                <a
                  href="tel:+14315002155"
                  className="underline decoration-white/40 underline-offset-4 hover:text-[#F7BF18]"
                >
                  Call or Text: 431-500-2155
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="border-b border-white/10 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-black font-heading leading-tight tracking-tight">
              Ready to see your child light up?
            </h3>
            <p className="text-white/70 font-medium mt-2">
              Book a free trial class — no pressure, no contracts.
            </p>
          </div>
          <a
            href="/#locations"
            className="inline-flex items-center justify-center gap-2 self-start md:self-auto rounded-full bg-primary px-7 py-3.5 text-base font-black uppercase tracking-wide text-white shadow-xl shadow-primary/30 hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all"
          >
            Try a Free Class
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>

        <div className="py-16 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <Link
              href="/"
              className="inline-flex items-center mb-6 group"
              data-testid="link-footer-home"
            >
              <img
                src={logoUrl.src ?? logoUrl}
                alt="Skill Samurai — Coding, Robotics & STEM Academy"
                className="h-20 w-auto"
                loading="lazy"
                decoding="async"
              />
            </Link>
            <p className="text-white/75 max-w-sm mb-8 font-medium leading-relaxed">
              Turning screen time into something parents feel great about. We
              help kids ages 6–18 build confidence, focus, and real-world skills
              through coding and STEM.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/skillsamuraiwinnipeg/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="h-11 w-11 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:border-primary hover:scale-110 transition-all"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="h-11 w-11 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:border-primary hover:scale-110 transition-all"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="h-11 w-11 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:border-primary hover:scale-110 transition-all"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-heading font-black text-sm mb-5 text-accent uppercase tracking-[0.15em]">
              Our Locations
            </h4>
            <div className="grid sm:grid-cols-2 gap-4">
              {locations.map((loc) => (
                <a
                  key={loc.name}
                  href={loc.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-primary/40 hover:bg-white/10 transition-colors group"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-8 w-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <span className="font-bold font-heading text-white">
                      {loc.name}
                    </span>
                  </div>
                  <p className="text-white/75 text-sm leading-relaxed font-medium">
                    {loc.address}
                    <br />
                    {loc.city}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-primary group-hover:underline">
                    <MapPin className="h-3 w-3" />
                    Get Directions
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-5 grid sm:grid-cols-2 gap-8">
            <div>
              <h4 className="font-heading font-black text-sm mb-5 text-accent uppercase tracking-[0.15em]">
                Contact
              </h4>
              <ul className="space-y-4 text-white/75 font-medium text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                  <a
                    href="tel:+14319982155"
                    className="hover:text-white transition-colors"
                  >
                    431-998-2155
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                  <a
                    href="mailto:winnipeg@skillsamurai.com"
                    className="hover:text-white transition-colors break-words"
                  >
                    winnipeg@skillsamurai.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-white font-semibold mb-0.5">
                      Learning Center Hours
                    </div>
                    <div>By Appointment Only</div>
                    <div className="text-white/50 text-xs mt-0.5">Sat – Sun, 12–6 PM</div>
                    <div className="text-white/50 text-xs">Mon – Fri, 4–8 PM</div>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-black text-sm mb-5 text-accent uppercase tracking-[0.15em]">
                Quick Links
              </h4>
              <ul className="space-y-4 text-white/75 font-medium text-sm">
                <li>
                  <Link
                    href="/#locations"
                    className="hover:text-primary transition-colors cursor-pointer"
                  >
                    Book a Free Trial
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={openMakeupModal}
                    className="hover:text-primary transition-colors cursor-pointer"
                  >
                    Book Makeup Class
                  </button>
                </li>
                <li>
                  <a href="/#weekly-classes" className="hover:text-primary transition-colors">
                    Programs
                  </a>
                </li>
                <li>
                  <a href="/schools-community" className="hover:text-primary transition-colors">
                    School Workshops
                  </a>
                </li>
                <li>
                  <a href="/schools-community" className="hover:text-primary transition-colors">
                    Non-Profit Partnerships
                  </a>
                </li>
                <li>
                  <Link href="/student-projects" className="hover:text-primary transition-colors">
                    Student Projects
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-primary transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-primary transition-colors">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 text-sm text-white/55 flex flex-col md:grid md:grid-cols-3 items-center gap-3 text-center">
          <p className="md:text-left">© 2026 Skill Samurai Winnipeg. All rights reserved.</p>
          <p>
            Built by{" "}
            <a
              href="https://www.firstcallai.io"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              FirstCall AI
            </a>
          </p>
          <div className="flex gap-6 md:justify-end">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
