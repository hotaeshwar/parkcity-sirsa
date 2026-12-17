import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { DEMO_CONTACT, SITE_META } from "@/lib/panoramas";

function FacebookIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2V11H7.5v3h2.7v8h3.3z" />
    </svg>
  );
}

function InstagramIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-ashar-navy text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo & Overview */}
          <div className="lg:col-span-1 flex flex-col items-start">
            <Link
              href="/"
              aria-label="Home"
              className="inline-flex rounded-full bg-ashar-light p-1.5 shadow-md transition-transform duration-300 hover:scale-105"
            >
              <img
                src="/images/logo.png"
                alt="Park City Logo"
                className="h-20 w-20 sm:h-24 sm:w-24 rounded-full object-contain"
              />
            </Link>
            <p className="mt-4 text-xs leading-relaxed text-white/75">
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
                  href="/#masterplan"
                  className="transition hover:text-ashar-gold"
                >
                  Masterplan &amp; Plots
                </Link>
              </li>
              <li>
                <Link
                  href="/#mall-views"
                  className="transition hover:text-ashar-gold"
                >
                  Mall Proposed Views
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

          {/* Contact & Socials */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ashar-gold">
              Contact
            </p>
            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-white/75">
              <li>{DEMO_CONTACT.office}</li>
              <li>
                <a
                  href="tel:9542970000"
                  className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-ashar-gold"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-ashar-gold shrink-0" />
                  <span>{DEMO_CONTACT.phone}</span>
                </a>
              </li>
              <li>{DEMO_CONTACT.email}</li>
              <li>{DEMO_CONTACT.hours}</li>
            </ul>
            <div className="mt-6 space-y-3 border-t border-white/10 pt-4 text-[11px]">
              <p className="font-bold uppercase tracking-[0.2em] text-ashar-gold">
                Follow Us
              </p>

              <div className="space-y-2.5 text-white/75">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-white min-w-[96px]">
                    Park City:
                  </span>
                  <a
                    href="https://www.facebook.com/park.cityofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Park City Facebook"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-white transition hover:border-ashar-gold hover:text-ashar-gold"
                  >
                    <FacebookIcon className="h-3 w-3 shrink-0" />
                    <span>Facebook</span>
                  </a>
                  <a
                    href="https://www.instagram.com/park.cityofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Park City Instagram"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-white transition hover:border-ashar-gold hover:text-ashar-gold"
                  >
                    <InstagramIcon className="h-3 w-3 shrink-0" />
                    <span>Instagram</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-white min-w-[96px]">
                    Parkcity Mall:
                  </span>
                  <a
                    href="https://www.facebook.com/parkcitymall.pcm"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Parkcity Mall Facebook"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-white transition hover:border-ashar-gold hover:text-ashar-gold"
                  >
                    <FacebookIcon className="h-3 w-3 shrink-0" />
                    <span>Facebook</span>
                  </a>
                  <a
                    href="https://www.instagram.com/parkcity.mall"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Parkcity Mall Instagram"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-white transition hover:border-ashar-gold hover:text-ashar-gold"
                  >
                    <InstagramIcon className="h-3 w-3 shrink-0" />
                    <span>Instagram</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-white min-w-[96px]">
                    Anantam Homes:
                  </span>
                  <a
                    href="https://www.facebook.com/anantamhomes.sirsa/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Anantam Homes Facebook"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-white transition hover:border-ashar-gold hover:text-ashar-gold"
                  >
                    <FacebookIcon className="h-3 w-3 shrink-0" />
                    <span>Facebook</span>
                  </a>
                  <a
                    href="https://www.instagram.com/anantamhomes.sirsa/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Anantam Homes Instagram"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-white transition hover:border-ashar-gold hover:text-ashar-gold"
                  >
                    <InstagramIcon className="h-3 w-3 shrink-0" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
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
