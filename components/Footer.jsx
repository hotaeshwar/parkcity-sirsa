import Link from "next/link";
import { DEMO_CONTACT, SITE_META } from "@/lib/panoramas";

export default function Footer() {
  return (
    <footer className="bg-ashar-navy text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <p className="font-display text-xl font-bold tracking-[0.08em] uppercase text-white">
              Parkcity <span className="text-ashar-gold">&amp;</span> Anantam
            </p>
            <p className="mt-3 text-xs leading-relaxed text-white/70">
              {SITE_META.supportingHeadline}
            </p>
          </div>

          {/* Developments */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ashar-gold">
              Developments
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  href="/projects/parkcity-mall"
                  className="font-medium text-white transition hover:text-ashar-gold"
                >
                  Parkcity Mall
                </Link>
                <span className="block text-[11px] text-white/60">
                  Commercial / Retail (Demo Location)
                </span>
              </li>
              <li>
                <Link
                  href="/projects/anantam-homes-sirsa"
                  className="font-medium text-white transition hover:text-ashar-gold"
                >
                  Anantam Homes, Sirsa
                </Link>
                <span className="block text-[11px] text-white/60">
                  Residential Development · Sirsa, Haryana
                </span>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ashar-gold">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition hover:text-ashar-gold">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#experiences"
                  className="transition hover:text-ashar-gold"
                >
                  Architectural Experiences
                </Link>
              </li>
              <li>
                <Link
                  href="/#gallery"
                  className="transition hover:text-ashar-gold"
                >
                  360° Panorama Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/#enquiry"
                  className="transition hover:text-ashar-gold"
                >
                  Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Demo Contact & Socials */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ashar-gold">
              Contact (Editable Demo Data)
            </p>
            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-white/75">
              <li>{DEMO_CONTACT.office}</li>
              <li>{DEMO_CONTACT.phone}</li>
              <li>{DEMO_CONTACT.email}</li>
              <li>{DEMO_CONTACT.hours}</li>
            </ul>
            <div className="mt-5 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
              <a href="#enquiry" className="transition hover:text-ashar-gold">
                Instagram
              </a>
              <a href="#enquiry" className="transition hover:text-ashar-gold">
                LinkedIn
              </a>
              <a href="#enquiry" className="transition hover:text-ashar-gold">
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[11px] text-white/60">
          <p className="max-w-3xl leading-relaxed">{SITE_META.disclaimer}</p>
          <p className="shrink-0">© 2026 Parkcity Mall &amp; Anantam Homes</p>
        </div>
      </div>
    </footer>
  );
}
