"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Compass,
  MapPin,
} from "lucide-react";
import FullscreenPanoramaModal from "./FullscreenPanoramaModal";
import EnquirySection from "./EnquirySection";
import {
  SITE_META,
  PROJECTS,
  ALL_PANORAMAS,
  FEATURED_EXPERIENCES,
} from "@/lib/panoramas";

gsap.registerPlugin(ScrollTrigger);

const HERO_SLIDES = [
  PROJECTS["parkcity-mall"].panoramas[0],
  PROJECTS["parkcity-mall"].panoramas[1],
  PROJECTS["anantam-homes-sirsa"].panoramas[0],
  PROJECTS["anantam-homes-sirsa"].panoramas[2],
];

const ABOUT_SLIDES = [
  {
    key: "manifesto",
    eyebrow: "Brand Manifesto",
    titlePrefix: "Promises",
    titleAccent: "...Delivered",
    body: "Envisioned around clarity of form and lasting architectural value, Parkcity Mall and Anantam Homes, Sirsa bring together contemporary commercial destinations and serene residential living.",
    subtext:
      "Guided by natural daylight, honest materiality, and human-scaled spaces.",
    panorama: PROJECTS["parkcity-mall"].panoramas[1],
  },
  {
    key: "philosophy",
    eyebrow: "Design Philosophy",
    titlePrefix: "Feel · Look",
    titleAccent: "· Live",
    body: "Our architectural approach is inspired by the modern urban environment and executed for the honest purpose of enriching everyday life across retail atriums and tranquil homes.",
    subtext:
      "Balanced proportions, open sightlines, and timeless interior materiality.",
    panorama: PROJECTS["anantam-homes-sirsa"].panoramas[2],
  },
  {
    key: "values",
    eyebrow: "Core Values",
    titlePrefix: "Spatial",
    titleAccent: "Authenticity",
    body: "We believe in creating destinations that authentically reflect the aspirations of those who visit and dwell in them—presented transparently with conceptual 360° visualisations.",
    subtext:
      "Click any architectural scene to explore its full 360-degree perspective.",
    panorama: PROJECTS["anantam-homes-sirsa"].panoramas[4],
  },
];

export default function HomeClient() {
  const pageRef = useRef(null);
  const [heroIndex, setHeroIndex] = useState(0);
  const [aboutIndex, setAboutIndex] = useState(0);
  const [activeFullscreen, setActiveFullscreen] = useState(null);
  const [galleryFilter, setGalleryFilter] = useState("all");
  const [projectStatusTab, setProjectStatusTab] = useState("Ongoing");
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

  const filteredGallery =
    galleryFilter === "all"
      ? ALL_PANORAMAS
      : ALL_PANORAMAS.filter((item) => item.projectId === galleryFilter);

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
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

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

  const currentSlide = HERO_SLIDES[heroIndex];

  return (
    <div ref={pageRef} className="bg-white text-ashar-text">
      {/* 01 — HERO IMAGE SLIDER (RESPONSIVE RATIO & IPAD/MOBILE HEIGHTS, CLICK TO OPEN 360° VIEW) */}
      <section
        className="relative w-full overflow-hidden bg-ashar-navy text-white"
        style={{
          height: heroLayout.height,
          minHeight: heroLayout.minHeight,
        }}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            onClick={() => setActiveFullscreen(slide)}
            role="button"
            tabIndex={idx === heroIndex ? 0 : -1}
            aria-hidden={idx !== heroIndex}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveFullscreen(slide);
              }
            }}
            aria-label={`Open ${slide.title} in 360° view`}
            className={`absolute inset-0 cursor-pointer transition-opacity duration-1000 ${
              idx === heroIndex
                ? "opacity-100 z-10"
                : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <img
              src={slide.src}
              alt={slide.title}
              className="h-full w-full object-cover"
              style={{ objectPosition: heroLayout.objectPosition }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ashar-navy/95 via-ashar-navy/45 to-ashar-navy/15" />
            <div className="absolute inset-0 bg-gradient-to-r from-ashar-navy/75 via-ashar-navy/25 to-transparent" />
          </div>
        ))}

        {/* Clean Embedded Hero Content */}
        <div className="pointer-events-none relative z-20 flex h-full flex-col justify-end px-5 pb-6 sm:px-8 sm:pb-10 lg:px-12 lg:pb-14">
          <div className="mx-auto w-full max-w-7xl">
            <p className="hero-stagger inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold drop-shadow-sm">
              {currentSlide.projectName}
            </p>
            <h1 className="hero-stagger mt-2 max-w-3xl font-display text-3xl sm:text-5xl md:text-6xl font-bold leading-[1.08] tracking-tight text-white drop-shadow-sm">
              Spaces That{" "}
              <span className="font-serif italic font-normal text-ashar-gold">
                Inspire.
              </span>{" "}
              <br />
              Experiences That{" "}
              <span className="font-serif italic font-normal text-ashar-gold">
                Last.
              </span>
            </h1>
            <p className="hero-stagger mt-3 max-w-xl text-xs sm:text-sm md:text-base leading-relaxed text-white/85">
              {SITE_META.supportingHeadline}
            </p>

            <div className="hero-stagger pointer-events-auto mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveFullscreen(currentSlide)}
                className="inline-flex items-center gap-2 rounded-sm bg-ashar-gold px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-ashar-gold-dark"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Explore in 360°</span>
              </button>
              <Link
                href="/projects/parkcity-mall"
                className="inline-flex items-center gap-1.5 rounded-sm border border-white/35 bg-ashar-navy/50 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-xs transition hover:border-ashar-gold hover:text-ashar-gold"
              >
                <span>Parkcity Mall</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/projects/anantam-homes-sirsa"
                className="inline-flex items-center gap-1.5 rounded-sm border border-white/35 bg-ashar-navy/50 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-xs transition hover:border-ashar-gold hover:text-ashar-gold"
              >
                <span>Anantam Homes</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — ABOUT US / BRAND MANIFESTO (AUTOMATIC BOTTOM-TO-TOP SLIDESHOW, RESPONSIVE ON ALL SCREENS) */}
      <section
        id="manifesto"
        className="bg-white py-12 sm:py-16 lg:py-24 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6">
            {/* Active Slide (natural height on small screens, instant zero-delay bottom-to-top animation) */}
            <div className="flex-1 overflow-hidden">
              {(() => {
                const slide = ABOUT_SLIDES[aboutIndex];
                return (
                  <div
                    key={slide.key}
                    className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-14"
                  >
                    {/* Left: Architectural Image (slides bottom-to-top) */}
                    <div className="animate-about-slide-up lg:col-span-6">
                      <button
                        type="button"
                        onClick={() => setActiveFullscreen(slide.panorama)}
                        className="group relative block w-full overflow-hidden rounded-md border border-ashar-dark/10 border-b-4 border-b-ashar-gold bg-ashar-cream text-left shadow-md"
                      >
                        <div className="aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={slide.panorama.src}
                            alt={slide.panorama.title}
                            loading="eager"
                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex items-center justify-between bg-ashar-cream px-4 py-3 sm:px-5">
                          <span className="text-xs font-semibold text-ashar-dark truncate pr-2">
                            {slide.panorama.title}
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ashar-gold">
                            <Compass className="h-3.5 w-3.5" />
                            <span>360° View</span>
                          </span>
                        </div>
                      </button>
                    </div>

                    {/* Right: Editorial Text (slides in reverse: top-to-bottom) */}
                    <div className="animate-about-slide-down lg:col-span-6 space-y-3 sm:space-y-4">
                      <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-ashar-gold">
                        {slide.eyebrow}
                      </p>
                      <h2 className="font-display text-2xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] text-ashar-dark">
                        {slide.titlePrefix}{" "}
                        <span className="font-serif italic font-normal text-ashar-gold">
                          {slide.titleAccent}
                        </span>
                      </h2>
                      <p className="text-sm sm:text-base leading-relaxed text-ashar-muted">
                        {slide.body}
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-ashar-dark/80 border-l-2 border-ashar-gold pl-3.5">
                        {slide.subtext}
                      </p>
                    </div>
                  </div>
                );
              })()}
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

          {/* Our Current Projects Tabs: Ongoing | Upcoming | Completed (Demo Status) */}
          <div
            id="projects"
            className="reveal-up mt-14 border-t border-ashar-dark/10 pt-12"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
                  Our Current Projects (Demo Status)
                </p>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-ashar-dark">
                  Explore Developments by Status
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {["All", "Ongoing", "Upcoming", "Completed"].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setProjectStatusTab(tab)}
                    className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                      projectStatusTab === tab
                        ? "bg-ashar-gold text-white"
                        : "border border-ashar-dark/15 bg-ashar-cream text-ashar-dark hover:border-ashar-gold"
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
                    className="group overflow-hidden rounded-md border border-ashar-dark/10 border-t-4 border-t-ashar-gold bg-ashar-cream transition hover:shadow-md"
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
                          {project.demoStatus} (Demo) · {project.category}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-ashar-navy transition group-hover:text-ashar-gold" />
                      </div>
                      <h4 className="mt-2 font-display text-2xl font-bold text-ashar-dark">
                        {project.name}
                      </h4>
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-ashar-muted">
                        <MapPin className="h-3.5 w-3.5 text-ashar-gold" />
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
              <div className="mt-8 rounded-md border border-ashar-dark/10 bg-ashar-cream p-8 text-center">
                <p className="font-display text-xl font-bold text-ashar-dark">
                  {projectStatusTab} Projects — Pending Official Announcement
                </p>
                <p className="mt-2 text-sm text-ashar-muted">
                  No {projectStatusTab.toLowerCase()} developments are listed in
                  this demo preview. Official project statuses and RERA
                  registrations will be updated upon release.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 03 — PARKCITY MALL SHOWCASE (NORMAL IMAGES -> CLICK FOR 360° VIEW) */}
      <section className="border-t border-ashar-dark/10 bg-ashar-cream py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="reveal-up flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
                Project 01 · {parkcity.category}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ashar-dark">
                {parkcity.name}
              </h2>
              <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.16em] text-ashar-muted">
                {parkcity.location}
              </p>
            </div>
            <Link
              href="/projects/parkcity-mall"
              className="inline-flex w-fit items-center gap-2 rounded-sm bg-ashar-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-ashar-gold-dark"
            >
              <span>Explore Mall</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <p className="reveal-up mt-5 max-w-3xl text-sm sm:text-base leading-relaxed text-ashar-muted">
            {parkcity.editorialIntro}
          </p>

          {/* Featured Exterior Image -> Click for 360° */}
          <button
            type="button"
            onClick={() => setActiveFullscreen(parkcity.panoramas[0])}
            className="reveal-up group relative mt-8 block w-full overflow-hidden rounded-md border border-ashar-dark/10 text-left shadow-sm"
          >
            <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
              <img
                src={parkcity.panoramas[0].src}
                alt={parkcity.panoramas[0].title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ashar-dark">
                  {parkcity.panoramas[0].title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-ashar-muted">
                  {parkcity.panoramas[0].description}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ashar-gold">
                <Compass className="h-4 w-4" />
                <span>Open 360° View</span>
              </span>
            </div>
          </button>

          {/* Grand Atrium & Retail Walkway Pair */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[parkcity.panoramas[1], parkcity.panoramas[2]].map((pano) => (
              <button
                key={pano.id}
                type="button"
                onClick={() => setActiveFullscreen(pano)}
                className="reveal-up group overflow-hidden rounded-md border border-ashar-dark/10 bg-white text-left shadow-sm transition hover:border-ashar-gold hover:shadow-md"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={pano.src}
                    alt={pano.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-display text-xl font-bold text-ashar-dark">
                    {pano.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-ashar-muted">
                    {pano.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — ANANTAM HOMES, SIRSA SHOWCASE (NORMAL IMAGES -> CLICK FOR 360° VIEW) */}
      <section className="bg-ashar-navy py-16 sm:py-20 lg:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="reveal-up flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
                Project 02 · {anantam.location}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                ANANTAM HOMES,{" "}
                <span className="font-serif italic font-normal text-ashar-gold">
                  Sirsa
                </span>
              </h2>
            </div>
            <Link
              href="/projects/anantam-homes-sirsa"
              className="inline-flex w-fit items-center gap-2 rounded-sm bg-ashar-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-ashar-gold-dark"
            >
              <span>Explore Homes</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <p className="reveal-up mt-5 max-w-3xl text-sm sm:text-base leading-relaxed text-white/75">
            {anantam.editorialIntro}
          </p>

          <button
            type="button"
            onClick={() => setActiveFullscreen(anantam.panoramas[0])}
            className="reveal-up group relative mt-8 block w-full overflow-hidden rounded-md border border-white/15 bg-white/5 text-left"
          >
            <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
              <img
                src={anantam.panoramas[0].src}
                alt={anantam.panoramas[0].title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {anantam.panoramas[0].title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-white/75">
                  {anantam.panoramas[0].description}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ashar-gold">
                <Compass className="h-4 w-4" />
                <span>Open 360° View</span>
              </span>
            </div>
          </button>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              anantam.panoramas[2],
              anantam.panoramas[4],
              anantam.panoramas[5],
            ].map((pano) => (
              <button
                key={pano.id}
                type="button"
                onClick={() => setActiveFullscreen(pano)}
                className="reveal-up group overflow-hidden rounded-md border border-white/15 bg-white/5 text-left transition hover:border-ashar-gold"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={pano.src}
                    alt={pano.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold text-white">
                    {pano.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-white/75">
                    {pano.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — ARCHITECTURAL EXPERIENCES */}
      <section id="experiences" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="reveal-up max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
              Curated Perspectives
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ashar-dark">
              Architectural Experiences
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_EXPERIENCES.map((pano) => (
              <button
                key={pano.id}
                type="button"
                onClick={() => setActiveFullscreen(pano)}
                className="group overflow-hidden rounded-md border border-ashar-dark/10 bg-ashar-cream text-left transition hover:border-ashar-gold hover:shadow-md"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={pano.src}
                    alt={pano.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ashar-gold">
                    {pano.projectName}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-ashar-dark">
                    {pano.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ashar-muted">
                    {pano.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — PROJECT HIGHLIGHTS */}
      <section
        id="highlights"
        className="bg-ashar-navy-deep py-16 sm:py-20 lg:py-24 text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="reveal-up max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
              Our Verticals &amp; Milestones
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Project Highlights
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-white/70">
              Items below include clearly marked demo placeholders pending
              official project specifications and RERA documentation.
            </p>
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

      {/* 07 — INTERACTIVE 360° GALLERY */}
      <section id="gallery" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="reveal-up flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
                360° Panoramic Archive
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-ashar-dark">
                Interactive Gallery
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: "All Scenes (11)" },
                { key: "parkcity-mall", label: "Parkcity Mall (5)" },
                { key: "anantam-homes-sirsa", label: "Anantam Homes (6)" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setGalleryFilter(tab.key)}
                  className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    galleryFilter === tab.key
                      ? "bg-ashar-gold text-white"
                      : "border border-ashar-dark/15 bg-ashar-cream text-ashar-dark hover:border-ashar-gold"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((pano) => (
              <button
                key={pano.id}
                type="button"
                onClick={() => setActiveFullscreen(pano)}
                className="group overflow-hidden rounded-md border border-ashar-dark/10 bg-ashar-cream text-left transition hover:border-ashar-gold hover:shadow-md"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={pano.src}
                    alt={pano.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ashar-gold">
                    {pano.projectName}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-ashar-dark">
                    {pano.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-ashar-muted">
                    {pano.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 08 — ENQUIRY SECTION */}
      <EnquirySection defaultProject="Parkcity Mall" />

      {/* FULLSCREEN 360° MODAL */}
      <FullscreenPanoramaModal
        panorama={activeFullscreen}
        playlist={ALL_PANORAMAS}
        onClose={() => setActiveFullscreen(null)}
        onSelectPanorama={(next) => setActiveFullscreen(next)}
      />
    </div>
  );
}
