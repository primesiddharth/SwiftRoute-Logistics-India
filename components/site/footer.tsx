"use client";

import Link from "next/link";
import { Truck, MapPin, Phone, Mail, Heart, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const footerNav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Fleet", href: "#fleet" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

const footerServices = [
  "Full Truck Load",
  "Part Load Transportation",
  "Express Delivery",
  "Freight Transportation",
  "Last-Mile Delivery",
  "Supply Chain Support",
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-brand-deep text-white">
      <div className="absolute inset-0 bg-grid opacity-[0.06]" />
      <div className="absolute -left-32 -top-32 h-72 w-72 rounded-full bg-brand-blue/20 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-brand-sky/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-20">
          {/* Brand */}
          <div>
            <Link
              href="#home"
              className="flex items-center gap-2.5"
              aria-label="SwiftRoute Logistics India home"
            >
              {/* Logo */}
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-blue to-brand-sky shadow-glow">
                <Image
                  src="/logo.jpg"
                  alt="SwiftRoute Logistics India logo"
                  fill
                  priority
                  className="object-contain"
                  sizes="40px"
                />
              </span>

              {/* Brand */}
              <span className="flex flex-col leading-tight">
                <span className="font-display text-base font-bold tracking-tight text-white">
                  SwiftRoute
                </span>

                <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/60">
                  Logistics India
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
              Moving business forward, one route at a time. Premium logistics &
              transport services across India, engineered for reliability.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {["in", "X", "f"].map((s) => (
                <span
                  key={s}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-xs font-semibold text-white/70 transition-colors hover:border-brand-sky/40 hover:bg-brand-sky/10 hover:text-white"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/90">
              Navigation
            </h4>
            <ul className="mt-5 space-y-3">
              {footerNav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="group inline-flex items-center gap-1 text-sm text-white/65 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-brand-sky transition-all duration-300 group-hover:w-3" />
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/90">
              Services
            </h4>
            <ul className="mt-5 space-y-3">
              {footerServices.map((s) => (
                <li key={s}>
                  <Link
                    href="#services"
                    className="group inline-flex items-center gap-1 text-sm text-white/65 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-brand-sky transition-all duration-300 group-hover:w-3" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/90">
              Get in Touch
            </h4>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-sky" />
                44, Transport Nagar, Bengaluru – 560022
              </li>
              <li>
                <a
                  href="tel:9845072631"
                  className="flex items-center gap-3 text-white/70 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-sky" />
                  98450 72631
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@swiftroute.co.in"
                  className="flex items-center gap-3 text-white/70 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-sky" />
                  hello@swiftroute.co.in
                </a>
              </li>
            </ul>
            <a
              href="#contact"
              className="group mt-6 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-brand-sky/40 hover:bg-brand-sky/10"
            >
              Get a Quote
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/55 sm:text-sm">
            &copy; {new Date().getFullYear()} SwiftRoute Logistics India Pvt.
            Ltd. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-white/55 sm:text-sm">
            Made with
            <span
              className="animate-soft-pulse inline-flex text-rose-400"
              aria-label="love"
            >
              <Heart className="h-3.5 w-3.5 fill-current" />
            </span>
            by{" "}
            <a
              href="https://creyotech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white/70 transition-colors duration-200 hover:text-brand-sky"
            >
              Creyotech IT Services
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
