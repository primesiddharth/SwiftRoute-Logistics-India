"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Truck, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Fleet", href: "#fleet" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "flex items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-300 sm:px-6",
            scrolled
              ? "glass-strong border-border/60 shadow-premium"
              : "border-transparent bg-transparent",
          )}
        >
          <Link
            href="#home"
            className="group flex items-center gap-2.5"
            aria-label="SwiftRoute Logistics India home"
          >
            {/* Logo */}
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-blue to-brand-sky shadow-glow transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.jpg"
                alt="SwiftRoute Logistics India logo"
                fill
                priority
                className="object-contain"
                sizes="40px"
              />

              {/* Glow */}
              <span className="absolute -inset-1 -z-10 rounded-xl bg-brand-blue/20 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
            </span>

            {/* Brand */}
            <span className="flex flex-col leading-tight">
              <span className="font-display text-base font-bold tracking-tight text-brand-deep">
                SwiftRoute
              </span>

              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Logistics India
              </span>
            </span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative rounded-lg px-4 py-2 text-sm font-medium text-brand-ink/80 transition-colors hover:text-brand-blue"
              >
                {link.label}
                <span className="absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-brand-blue to-brand-sky transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="tel:9845072631"
              className="flex items-center gap-2 text-sm font-medium text-brand-ink transition-colors hover:text-brand-blue"
            >
              <Phone className="h-4 w-4" />
              98450 72631
            </a>
            <Button
              asChild
              size="sm"
              className="group rounded-full shadow-glow"
            >
              <Link href="#contact">
                Get a Quote
                <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>
          </div>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white/70 text-brand-deep lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-brand-deep/30 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-4 top-24 rounded-3xl border border-border bg-white p-6 shadow-premium"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium text-brand-ink transition-colors hover:bg-accent hover:text-brand-blue"
                    >
                      {link.label}
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
                <a
                  href="tel:9845072631"
                  className="flex items-center gap-2 px-4 text-sm font-medium text-brand-ink"
                >
                  <Phone className="h-4 w-4 text-brand-blue" />
                  98450 72631
                </a>
                <Button asChild className="rounded-full" size="lg">
                  <Link href="#contact" onClick={() => setOpen(false)}>
                    Get a Quote
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
