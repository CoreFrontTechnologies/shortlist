"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { SERVICES } from "@/data/services";

const NAV_LINKS = [
  { label: "Industries", href: "/industries/" },
  { label: "Our approach", href: "/approach/" },
  { label: "Work", href: "/work/" },
  { label: "Insights", href: "/insights/" },
  { label: "About", href: "/about/" },
  { label: "FAQs", href: "/faqs/" },
  { label: "Contact", href: "/contact/" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-border bg-parchment-light/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <Link
          href="/"
          className="font-editorial text-2xl font-medium tracking-tight text-ink transition-opacity hover:opacity-80"
        >
          Shortlist
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                isActive("/services")
                  ? "bg-parchment-dark text-ink"
                  : "text-ink-muted hover:bg-parchment-dark/60 hover:text-ink"
              }`}
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 mt-2 w-80 rounded-2xl border border-stone-border bg-parchment-light p-2 shadow-lg">
                <Link
                  href="/services/"
                  className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-parchment"
                >
                  Services overview
                  <span className="block text-xs font-normal text-ink-muted">
                    All six hiring and learning areas
                  </span>
                </Link>
                <div className="my-1.5 border-t border-stone-border" />
                <div className="space-y-0.5">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}/`}
                      className="flex items-start gap-2.5 rounded-xl px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-parchment hover:text-ink"
                    >
                      <span className="mt-0.5 font-mono text-[11px] text-ink-subtle">
                        {service.number}
                      </span>
                      <span className="leading-snug">{service.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "bg-parchment-dark text-ink"
                  : "text-ink-muted hover:bg-parchment-dark/60 hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/work/"
            className="rounded-full border border-stone-strong bg-white px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-parchment"
          >
            Illustrative scenario
          </Link>
          <Link
            href="/contact/"
            className="rounded-full bg-amber-accent px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-amber-hover"
          >
            Discuss a hiring or training need
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-full border border-stone-border bg-white p-2 text-ink lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-stone-border bg-parchment-light px-4 py-5 lg:hidden">
          <nav aria-label="Mobile navigation" className="space-y-1">
            <Link
              href="/services/"
              className="block rounded-xl px-3 py-2 text-sm font-semibold text-ink hover:bg-parchment"
            >
              Services overview
            </Link>
            <div className="ml-3 space-y-1 border-l border-stone-border pl-3">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}/`}
                  className="block rounded-lg px-2 py-1.5 text-sm text-ink-muted hover:bg-parchment hover:text-ink"
                >
                  {service.title}
                </Link>
              ))}
            </div>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-xl px-3 py-2 text-sm font-medium text-ink hover:bg-parchment"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-stone-border pt-4">
            <Link
              href="/contact/"
              className="w-full rounded-full bg-amber-accent px-5 py-2.5 text-center text-sm font-semibold text-white hover:bg-amber-hover"
            >
              Discuss a hiring or training need
            </Link>
            <Link
              href="/work/"
              className="w-full rounded-full border border-stone-strong bg-white px-5 py-2.5 text-center text-sm font-semibold text-ink hover:bg-parchment"
            >
              See an illustrative scenario
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
