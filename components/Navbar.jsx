"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, PhoneCall } from "lucide-react";

const MENU_ITEMS = [
  {
    key: "home",
    label: "Home",
    href: "/",
  },
  {
    key: "about",
    label: "About",
    children: [
      { label: "Brand Manifesto", href: "/#manifesto" },
      { label: "Project Highlights", href: "/#highlights" },
    ],
  },
  {
    key: "residential",
    label: "Residential",
    children: [
      { label: "Anantam Homes, Sirsa", href: "/projects/anantam-homes-sirsa" },
      { label: "Masterplan & Plots (1–348)", href: "/#masterplan" },
    ],
  },
  {
    key: "retail",
    label: "Retail",
    children: [
      { label: "Parkcity Mall", href: "/projects/parkcity-mall" },
      { label: "Monsoon Mall Views", href: "/#mall-views" },
    ],
  },
  {
    key: "commercial",
    label: "Commercial",
    children: [
      { label: "Parkcity Mall — Commercial", href: "/projects/parkcity-mall" },
      { label: "Our Current Projects", href: "/#projects" },
    ],
  },
  {
    key: "community",
    label: "Community",
    children: [
      { label: "Township Masterplan", href: "/#masterplan" },
      { label: "Mall Proposed Views", href: "/#mall-views" },
    ],
  },
  {
    key: "contact",
    label: "Contact",
    children: [
      { label: "Enquire Now", href: "/#enquiry" },
      { label: "Site Locations (Sirsa)", href: "/#enquiry" },
    ],
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState("about");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const onKeyDown = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const toggleAccordion = (key) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 w-full">
      {/* Main Header: Transparent at top, Warm Off-White (#F7F5F3) on scroll */}
      <div
        className={`text-ashar-dark transition-all duration-300 ${
          scrolled || drawerOpen
            ? "border-b border-ashar-dark/10 bg-ashar-light/95 shadow-md backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:px-6 sm:py-2.5 lg:px-10">
          {/* Left: Circular Brand Logo */}
          <div className="flex shrink-0 items-center justify-start">
            <Link
              href="/"
              aria-label="Home"
              className="block rounded-full bg-white p-1 shadow-md transition-transform duration-300 hover:scale-105"
            >
              <img
                src="/images/logo.png"
                alt="Park City Logo"
                className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 lg:h-[112px] lg:w-[112px] rounded-full object-contain"
              />
            </Link>
          </div>

          {/* Center: Small Responsive Enquire Now Button */}
          <div className="flex justify-center min-w-0">
            <a
              href="tel:9542970000"
              className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-ashar-gold px-2.5 py-1.5 sm:px-3.5 sm:py-1.5 md:px-4 md:py-2 text-[9px] sm:text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.06em] sm:tracking-[0.12em] text-ashar-navy shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-ashar-gold-dark hover:shadow-md active:scale-95 whitespace-nowrap"
            >
              <PhoneCall className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span className="hidden sm:inline">Enquire Now · 9542970000</span>
              <span className="sm:hidden">9542970000</span>
            </a>
          </div>

          {/* Right: Hamburger Button on ALL screens */}
          <div className="flex shrink-0 items-center justify-end">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-ashar-gold hover:text-ashar-gold hover:shadow-sm active:scale-95 ${
                scrolled || drawerOpen
                  ? "border-ashar-dark/15 bg-ashar-light text-ashar-navy"
                  : "border-white/40 bg-ashar-navy/45 text-white backdrop-blur-xs"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Ashar-style Right-Side Dark Teal-Navy Accordion Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div
            className="fixed inset-0"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="relative z-10 flex h-full w-full max-w-sm flex-col bg-ashar-navy text-white shadow-2xl overflow-y-auto"
            aria-label="Site navigation"
          >
            <div className="flex items-center justify-end px-6 pt-5 pb-2">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center text-white/85 transition hover:text-ashar-gold"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex-1 px-8 py-4 space-y-1">
              {MENU_ITEMS.map((item) => {
                if (item.href) {
                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="block py-3.5 text-base font-medium tracking-wide text-white transition hover:text-ashar-gold"
                    >
                      {item.label}
                    </Link>
                  );
                }

                const isOpen = openAccordion === item.key;
                return (
                  <div key={item.key}>
                    <button
                      type="button"
                      onClick={() => toggleAccordion(item.key)}
                      className={`flex w-full items-center justify-between py-3.5 text-base font-medium tracking-wide transition ${
                        isOpen
                          ? "text-ashar-gold"
                          : "text-white hover:text-ashar-gold"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-ashar-gold" : "text-white/80"
                        }`}
                      />
                    </button>

                    {isOpen && item.children && (
                      <div className="mb-2 ml-3 border-l border-white/15 pl-4 space-y-2">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setDrawerOpen(false)}
                            className="block py-1.5 text-sm text-white/80 transition hover:text-ashar-gold"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </aside>
        </div>
      )}
    </header>
  );
}
