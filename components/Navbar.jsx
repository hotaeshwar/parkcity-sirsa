"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Phone } from "lucide-react";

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
      { label: "Ongoing Projects (Demo)", href: "/#projects" },
    ],
  },
  {
    key: "retail",
    label: "Retail",
    children: [
      { label: "Parkcity Mall — Retail", href: "/projects/parkcity-mall" },
      { label: "360° Retail Gallery", href: "/#gallery" },
    ],
  },
  {
    key: "commercial",
    label: "Commercial",
    children: [
      { label: "Parkcity Mall — Commercial", href: "/projects/parkcity-mall" },
      { label: "Commercial Overview", href: "/#projects" },
    ],
  },
  {
    key: "community",
    label: "Community",
    children: [
      { label: "Architectural Experiences", href: "/#experiences" },
      { label: "360° Panorama Archive", href: "/#gallery" },
    ],
  },
  {
    key: "contact",
    label: "Contact",
    children: [
      { label: "Enquire Now", href: "/#enquiry" },
      { label: "Demo Contact Details", href: "/#enquiry" },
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
    <header className="sticky top-0 z-40 w-full">
      {/* Main White Header: Centered Logo + Right Hamburger (Desktop & Mobile) */}
      <div
        className={`bg-white text-ashar-dark transition-shadow duration-300 ${
          scrolled ? "shadow-md" : "border-b border-ashar-dark/10"
        }`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-3 items-center px-4 py-3.5 sm:px-6 lg:px-10">
          {/* Left: Enquire CTA on sm+ */}
          <div className="flex items-center justify-start">
            <Link
              href="/#enquiry"
              className="hidden sm:inline-flex items-center gap-2 rounded-sm bg-ashar-gold px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-ashar-gold-dark"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Enquire Now</span>
            </Link>
          </div>

          {/* Center: Brand Logo */}
          <div className="flex justify-center">
            <Link href="/" className="text-center leading-none">
              <span className="block font-display text-base sm:text-lg md:text-xl font-bold tracking-[0.08em] uppercase text-ashar-navy whitespace-nowrap">
                PARKCITY <span className="text-ashar-gold">&amp;</span> ANANTAM
              </span>
              <span className="hidden sm:block text-[9px] font-medium uppercase tracking-[0.22em] text-ashar-muted mt-1">
                Architectural Showcase
              </span>
            </Link>
          </div>

          {/* Right: Hamburger Button on ALL screens */}
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-ashar-dark/15 bg-white text-ashar-navy transition hover:border-ashar-gold hover:text-ashar-gold"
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

            <div className="border-t border-white/10 px-8 py-6">
              <Link
                href="/#enquiry"
                onClick={() => setDrawerOpen(false)}
                className="flex w-full items-center justify-center rounded-sm bg-ashar-gold py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-ashar-gold-dark"
              >
                Enquire Now
              </Link>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
