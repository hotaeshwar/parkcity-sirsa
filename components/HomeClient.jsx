"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MapPin, FileDown, Maximize2, X } from "lucide-react";
import EnquirySection from "./EnquirySection";
import {
  SITE_META,
  PROJECTS,
  TOWNSHIP_MAPS,
  PLOT_SCHEDULE,
  MALL_PROPOSED_VIEWS,
} from "@/lib/panoramas";

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGE = {
  src: "/images/hero-home.png",
  title: "Anantam Homes, Sirsa",
};

const ABOUT_SLIDES = [
  {
    key: "manifesto",
    eyebrow: "Brand Manifesto",
    titlePrefix: "Promises",
    titleAccent: "...Delivered",
    body: "Envisioned around clarity of form and lasting value, Parkcity Township & Monsoon Mall at Delhi Pull, Hisar Road, Sirsa bring together approved residential plots, modern homes, and a premier retail destination.",
    subtext: `${SITE_META.hrera} · ${SITE_META.dtcp}`,
    image: {
      src: "/images/extracted/sirsa-mall-views/img-p02-01.jpeg",
      title: "Monsoon Mall — Park City, Sirsa",
    },
  },
  {
    key: "philosophy",
    eyebrow: "Design Philosophy",
    titlePrefix: "Feel · Look",
    titleAccent: "· Live",
    body: "Masterplanned with 24M wide internal roads, 13 landscaped green zones, a 9,353 Sqm community facility, primary school, and anchor retail experiences including Sagar Ratna, MovieMax, and Hops & Brew.",
    subtext:
      "Balanced proportions across residential plots and commercial destinations.",
    image: {
      src: "/images/extracted/sirsa-mall-views/img-p24-01.jpeg",
      title: "MovieMax Multiplex — Box Office & Lobby",
    },
  },
  {
    key: "values",
    eyebrow: "Township Masterplan",
    titlePrefix: "Planned",
    titleAccent: "Connectivity",
    body: "From DDJAY residential plots and industrial plots to open gyms, kids play areas, and evening terrace dining at Hops & Brew, every zone is thoughtfully integrated.",
    subtext:
      "Explore the interactive township map, plot schedule, and proposed mall views below.",
    image: {
      src: "/images/extracted/flyer/page-01.jpg",
      title: "Park City Township — Aerial Masterplan",
    },
  },
];

export default function HomeClient() {
  const pageRef = useRef(null);
  const [aboutIndex, setAboutIndex] = useState(0);
  const [projectStatusTab, setProjectStatusTab] = useState("Ongoing");
  const [activeMapTab, setActiveMapTab] = useState(TOWNSHIP_MAPS[0].id);
  const [mallCategory, setMallCategory] = useState("All");
  const [lightboxImage, setLightboxImage] = useState(null);
  const [heroLayout, setHeroLayout] = useState({
    height: "100vh",
    minHeight: "400px",
    objectPosition: "center center",
  });

  const parkcity = PROJECTS["parkcity-mall"];
  const anantam = PROJECTS["anantam-homes-sirsa"];
  const allProjects = [parkcity, anantam];
  const filteredProjects =
    projectStatusTab === "All"
      ? allProjects
      : allProjects.filter((p) => p.demoStatus === projectStatusTab);

  const selectedMap =
    TOWNSHIP_MAPS.find((m) => m.id === activeMapTab) || TOWNSHIP_MAPS[0];

  const filteredMallViews =
    mallCategory === "All"
      ? MALL_PROPOSED_VIEWS
      : MALL_PROPOSED_VIEWS.filter((v) => v.category === mallCategory);

  // Hero responsive height & 16:9 aspect-ratio calculation matching mobile, iPad, and desktop
  useEffect(() => {
    const updateHeroLayout = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      const isIPad =
        (width === 768 && height === 1024) ||
        (width === 820 && height === 1180) ||
        (width === 834 && height === 1194) ||
        (width === 1024 && height === 1366) ||
        (height === 768 && width === 1024) ||
        (height === 820 && width === 1180) ||
        (height === 834 && width === 1194) ||
        (height === 1024 && width === 1366) ||
        navigator.userAgent.includes("iPad") ||
        (navigator.userAgent.includes("Macintosh") && "ontouchend" in document);

      const isSmall = width < 768 && !isIPad;
      const screenRatio = width / height;
      const mediaRatio = 16 / 9;

      let containerHeight = "100vh";
      if (width < 768 && !isIPad) {
        containerHeight = `${Math.min(height * 0.6, 500)}px`;
      } else if (isIPad) {
        containerHeight = `${Math.min(width * 0.5625, height * 0.6)}px`;
      } else if (width < 1024) {
        containerHeight = `${Math.min(height * 0.7, 600)}px`;
      }

      const objectPosition =
        isIPad || screenRatio > mediaRatio ? "center center" : "center 40%";

      setHeroLayout({
        height: containerHeight,
        minHeight: isSmall ? "300px" : "400px",
        objectPosition,
      });
    };

    updateHeroLayout();

    let resizeTimeout;
    const onResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(updateHeroLayout, 150);
    };
    const onOrientationChange = () => {
      setTimeout(updateHeroLayout, 250);
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onOrientationChange, {
      passive: true,
    });
    return () => {
      clearTimeout(resizeTimeout);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onOrientationChange);
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setAboutIndex((prev) => (prev + 1) % ABOUT_SLIDES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.utils.toArray(".reveal-up").forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!lightboxImage) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxImage(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxImage]);

  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
    return () => clearTimeout(timer);
  }, [projectStatusTab, activeMapTab, mallCategory]);

  const currentAboutSlide = ABOUT_SLIDES[aboutIndex];

  return (
    <div ref={pageRef} className="bg-ashar-light text-ashar-text">
      {/* 01 — HERO SECTION */}
      <section
        className="relative w-full overflow-hidden bg-ashar-navy text-white"
        style={{
          height: heroLayout.height,
          minHeight: heroLayout.minHeight,
        }}
      >
        <img
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.title}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: heroLayout.objectPosition }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ashar-navy/85 via-ashar-navy/20 to-transparent" />

        <div className="relative z-20 flex h-full flex-col justify-end px-4 pb-5 sm:px-8 sm:pb-8 lg:px-12 lg:pb-12">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="hero-stagger font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-white drop-shadow-sm">
                Spaces That{" "}
                <span className="font-serif italic font-normal text-ashar-gold">
                  Inspire.
                </span>
              </h1>
              <p className="hero-stagger mt-1 hidden sm:block max-w-md text-xs md:text-sm text-white/85">
                {SITE_META.supportingHeadline}
              </p>
            </div>

            <div className="hero-stagger flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
              <Link
                href="/projects/parkcity-mall"
                className="inline-flex items-center gap-1 rounded-full bg-ashar-gold px-4 py-2 sm:px-5 sm:py-2.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-ashar-navy shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-ashar-gold-dark hover:shadow-md active:scale-95"
              >
                <span>Parkcity Mall</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
              <Link
                href="/projects/anantam-homes-sirsa"
                className="inline-flex items-center gap-1 rounded-full border border-white/40 bg-ashar-navy/60 px-4 py-2 sm:px-5 sm:py-2.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-ashar-gold hover:text-ashar-gold active:scale-95"
              >
                <span>Anantam Homes</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — ABOUT US / BRAND MANIFESTO & OUR CURRENT PROJECTS */}
      <section
        id="manifesto"
        className="bg-ashar-light py-12 sm:py-16 lg:py-24 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6">
            <div className="flex-1 overflow-hidden">
              <div
                key={currentAboutSlide.key}
                className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-14"
              >
                {/* Left: Architectural Image (slides bottom-to-top) */}
                <div className="animate-about-slide-up lg:col-span-6">
                  <button
                    type="button"
                    onClick={() => setLightboxImage(currentAboutSlide.image)}
                    className="group block w-full overflow-hidden rounded-md border border-ashar-dark/10 border-b-4 border-b-ashar-gold bg-white text-left shadow-md"
                  >
                    <div className="aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={currentAboutSlide.image.src}
                        alt={currentAboutSlide.image.title}
                        loading="eager"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between bg-white px-4 py-3 sm:px-5">
                      <span className="text-xs font-semibold text-ashar-dark truncate pr-2">
                        {currentAboutSlide.image.title}
                      </span>
                      <Maximize2 className="h-3.5 w-3.5 shrink-0 text-ashar-gold" />
                    </div>
                  </button>
                </div>

                {/* Right: Editorial Text (slides in reverse: top-to-bottom) */}
                <div className="animate-about-slide-down lg:col-span-6 space-y-3 sm:space-y-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-ashar-gold">
                    {currentAboutSlide.eyebrow}
                  </p>
                  <h2 className="font-display text-2xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] text-ashar-dark">
                    {currentAboutSlide.titlePrefix}{" "}
                    <span className="font-serif italic font-normal text-ashar-gold">
                      {currentAboutSlide.titleAccent}
                    </span>
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-ashar-muted">
                    {currentAboutSlide.body}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-ashar-dark/80 border-l-2 border-ashar-gold pl-3.5">
                    {currentAboutSlide.subtext}
                  </p>
                </div>
              </div>
            </div>

            {/* Vertical Slide Indicators */}
            <div className="flex lg:flex-col items-center justify-center gap-2.5 shrink-0">
              {ABOUT_SLIDES.map((slide, idx) => (
                <button
                  key={slide.key}
                  type="button"
                  onClick={() => setAboutIndex(idx)}
                  aria-label={`Show ${slide.eyebrow}`}
                  className={`rounded-full transition-all ${
                    idx === aboutIndex
                      ? "h-2.5 w-7 lg:h-7 lg:w-2.5 bg-ashar-gold"
                      : "h-2.5 w-2.5 bg-ashar-dark/20 hover:bg-ashar-gold/60"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Our Current Projects Tabs: Ongoing | Upcoming | Completed */}
          <div
            id="projects"
            className="reveal-up mt-14 border-t border-ashar-dark/10 pt-12"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
                  Our Current Projects
                </p>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-ashar-dark">
                  Explore Developments in Sirsa
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {["All", "Ongoing", "Upcoming", "Completed"].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setProjectStatusTab(tab)}
                    className={`rounded-full px-4 py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-95 ${
                      projectStatusTab === tab
                        ? "bg-ashar-gold text-ashar-navy shadow-sm"
                        : "border border-ashar-dark/15 bg-white text-ashar-dark hover:border-ashar-gold"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {filteredProjects.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {filteredProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="group overflow-hidden rounded-md border border-ashar-dark/10 border-t-4 border-t-ashar-gold bg-white transition hover:shadow-md"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={project.heroImage}
                        alt={project.shortName}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-ashar-gold">
                          {project.demoStatus} · {project.category}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-ashar-navy transition group-hover:text-ashar-gold" />
                      </div>
                      <h4 className="mt-2 font-display text-2xl font-bold text-ashar-dark">
                        {project.name}
                      </h4>
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-ashar-muted">
                        <MapPin className="h-3.5 w-3.5 text-ashar-gold shrink-0" />
                        <span>{project.location}</span>
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ashar-muted">
                        {project.tagline}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-md border border-ashar-dark/10 bg-white p-8 text-center">
                <p className="font-display text-xl font-bold text-ashar-dark">
                  {projectStatusTab} Projects — Pending Official Announcement
                </p>
                <p className="mt-2 text-sm text-ashar-muted">
                  No {projectStatusTab.toLowerCase()} developments are listed
                  currently. Contact us at 9542970000 for upcoming releases.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 03 — TOWNSHIP MASTERPLAN & PLOT LAYOUT SECTION (EXTRACTED MAPS & PLOT SCHEDULE) */}
      <section
        id="masterplan"
        className="border-t border-ashar-dark/10 bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="reveal-up flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
                {SITE_META.hrera} · {SITE_META.dtcp}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ashar-dark">
                Masterplan &amp; Plot Layout
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {TOWNSHIP_MAPS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveMapTab(m.id)}
                  className={`rounded-full px-4 py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-95 ${
                    activeMapTab === m.id
                      ? "bg-ashar-gold text-ashar-navy shadow-sm"
                      : "border border-ashar-dark/15 bg-ashar-light text-ashar-dark hover:border-ashar-gold"
                  }`}
                >
                  {m.id === "aerial-flyer"
                    ? "Aerial Masterplan"
                    : "Plot Layout (1–348)"}
                </button>
              ))}
            </div>
          </div>

          <div className="reveal-up mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            {/* Map Preview Image (Click to Zoom) */}
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: selectedMap.image,
                    title: selectedMap.title,
                  })
                }
                className="group relative block w-full overflow-hidden rounded-md border border-ashar-dark/15 bg-ashar-light text-left shadow-sm"
              >
                <div className="flex h-[320px] sm:h-[420px] md:h-[500px] lg:h-[540px] w-full items-center justify-center overflow-hidden bg-white p-2 sm:p-4">
                  <img
                    src={selectedMap.image}
                    alt={selectedMap.title}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-ashar-dark/10 bg-ashar-light px-4 py-3">
                  <span className="text-xs font-semibold text-ashar-dark">
                    Click to Inspect Full-Resolution Plan
                  </span>
                  <Maximize2 className="h-4 w-4 text-ashar-gold" />
                </div>
              </button>
            </div>

            {/* Map Details & Plot Summary */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ashar-gold">
                  {selectedMap.subtitle}
                </p>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-ashar-dark">
                  {selectedMap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ashar-muted">
                  {selectedMap.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedMap.amenities.map((item) => (
                  <div
                    key={item}
                    className="rounded-md border border-ashar-dark/10 border-l-4 border-l-ashar-gold bg-ashar-light px-3.5 py-2.5 text-xs font-semibold text-ashar-dark"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={selectedMap.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ashar-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ashar-navy shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-ashar-gold-dark hover:shadow-md active:scale-95"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Download PDF Plan</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: selectedMap.image,
                      title: selectedMap.title,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-ashar-dark/20 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ashar-dark transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-ashar-gold active:scale-95"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Zoom Plan</span>
                </button>
              </div>
            </div>
          </div>

          {/* Responsive Plot Schedule Table */}
          <div className="reveal-up mt-12 rounded-md border border-ashar-dark/10 bg-ashar-light p-5 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-ashar-dark/10">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ashar-gold">
                  Township Plot Dimensions
                </p>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-ashar-dark">
                  Plot Schedule (Plots 1–348)
                </h3>
              </div>
              <p className="text-xs font-medium text-ashar-muted">
                45 DDJAY Residential Plots (7,856.166 Sq. Yd.) · 60 Industrial
                Plots (36,476.70 Sq. Yd.)
              </p>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-ashar-dark/15 text-[10px] font-bold uppercase tracking-[0.16em] text-ashar-gold">
                    <th className="py-3 pr-4">Sr.</th>
                    <th className="py-3 pr-4">Plot No.</th>
                    <th className="py-3 pr-4">Width (ft)</th>
                    <th className="py-3 pr-4">Length (ft)</th>
                    <th className="py-3 pr-4">Area (Sq. Yds.)</th>
                    <th className="py-3">Total Plots</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ashar-dark/10 text-ashar-dark">
                  {PLOT_SCHEDULE.map((row) => (
                    <tr key={row.sr} className="hover:bg-white/70">
                      <td className="py-2.5 pr-4 font-semibold">{row.sr}</td>
                      <td className="py-2.5 pr-4 font-semibold">{row.plots}</td>
                      <td className="py-2.5 pr-4">{row.width}</td>
                      <td className="py-2.5 pr-4">{row.length}</td>
                      <td className="py-2.5 pr-4 font-medium">{row.area}</td>
                      <td className="py-2.5">{row.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — PROPOSED MALL VIEWS GALLERY (EXTRACTED FROM SIRSA MALL PDF) */}
      <section
        id="mall-views"
        className="border-t border-ashar-dark/10 bg-ashar-light py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="reveal-up flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
                Proposed Mall at Park City, Sirsa
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ashar-dark">
                Monsoon Mall — Proposed Views
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                "All",
                "Façade & Lobby",
                "Sagar Ratna",
                "MovieMax",
                "Hops & Brew",
              ].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setMallCategory(cat)}
                  className={`rounded-full px-4 py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-95 ${
                    mallCategory === cat
                      ? "bg-ashar-gold text-ashar-navy shadow-sm"
                      : "border border-ashar-dark/15 bg-white text-ashar-dark hover:border-ashar-gold"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMallViews.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setLightboxImage({ src: item.src, title: item.title })
                }
                className="group overflow-hidden rounded-md border border-ashar-dark/10 bg-white text-left shadow-sm transition hover:border-ashar-gold hover:shadow-md"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ashar-gold">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-ashar-dark">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-ashar-muted">
                    {item.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <a
              href="/docs/sirsa-mall-proposed-views.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ashar-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ashar-navy shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-ashar-gold-dark hover:shadow-md active:scale-95"
            >
              <FileDown className="h-4 w-4" />
              <span>Download Full Mall Proposal PDF (69 Pages)</span>
            </a>
          </div>
        </div>
      </section>

      {/* 05 — PROJECT HIGHLIGHTS */}
      <section
        id="highlights"
        className="bg-ashar-navy py-16 sm:py-20 lg:py-24 text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="reveal-up max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
              Key Approvals &amp; Specifications
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Project Highlights
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {[parkcity, anantam].map((project) => (
              <div
                key={project.id}
                className="reveal-up rounded-md border border-white/10 border-t-4 border-t-ashar-gold bg-white/5 p-6 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ashar-gold">
                      Project {project.number}
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                      {project.shortName}
                    </h3>
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-xs font-semibold uppercase tracking-[0.16em] text-ashar-gold hover:underline"
                  >
                    View More
                  </Link>
                </div>

                <div className="mt-5 space-y-4">
                  {project.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="border-b border-white/10 pb-3.5 last:border-none last:pb-0"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ashar-gold">
                        {item.label}
                      </p>
                      <p className="mt-1 text-base font-semibold text-white">
                        {item.value}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-white/75">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — ENQUIRY SECTION */}
      <EnquirySection defaultProject="Parkcity Mall" />

      {/* LIGHTBOX FOR MAPS & ARCHITECTURAL VIEWS */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-ashar-navy/95 p-4 sm:p-8 text-white backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
        >
          <div className="flex items-center justify-between pb-4">
            <h3 className="font-display text-base sm:text-xl font-bold text-white">
              {lightboxImage.title}
            </h3>
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close preview"
              className="flex h-9 items-center gap-1.5 rounded-full bg-ashar-gold px-4 text-xs font-semibold uppercase tracking-[0.14em] text-ashar-navy transition hover:bg-ashar-gold-dark"
            >
              <X className="h-4 w-4" />
              <span>Close</span>
            </button>
          </div>
          <div
            className="flex-1 min-h-0 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxImage.src}
              alt={lightboxImage.title}
              className="max-h-full max-w-full rounded-md object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
