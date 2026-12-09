"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight, Compass, MapPin } from "lucide-react";
import FullscreenPanoramaModal from "./FullscreenPanoramaModal";
import EnquirySection from "./EnquirySection";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectDetailClient({ project, relatedProject }) {
  const pageRef = useRef(null);
  const [selectedScene, setSelectedScene] = useState(project.panoramas[0]);
  const [activeFullscreen, setActiveFullscreen] = useState(null);

  const exteriorScenes = project.panoramas.filter((p) =>
    ["Exterior", "Arrival", "Landscape"].includes(p.category)
  );
  const interiorScenes = project.panoramas.filter((p) =>
    ["Interior", "Dining", "Leisure", "Lifestyle"].includes(p.category)
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".project-hero-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.utils.toArray(".project-reveal").forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, [project.slug]);

  return (
    <div ref={pageRef} className="bg-white text-ashar-text">
      {/* HERO (NORMAL IMAGE -> CLICK TO OPEN 360° VIEW) */}
      <section className="relative h-[64vh] min-h-[480px] sm:h-[70vh] lg:h-[76vh] w-full overflow-hidden bg-ashar-navy text-white">
        <div
          onClick={() => setActiveFullscreen(project.panoramas[0])}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setActiveFullscreen(project.panoramas[0]);
            }
          }}
          className="absolute inset-0 cursor-pointer"
        >
          <img
            src={project.panoramas[0].src}
            alt={project.panoramas[0].title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ashar-navy/95 via-ashar-navy/35 to-ashar-navy/20" />
        </div>

        <div className="pointer-events-none relative z-10 flex h-full flex-col justify-end px-4 pb-12 pt-20 sm:px-6 sm:pb-14 lg:px-10 lg:pb-16">
          <div className="mx-auto w-full max-w-7xl">
            <Link
              href="/"
              className="project-hero-stagger pointer-events-auto inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/85 transition hover:text-ashar-gold"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </Link>

            <p className="project-hero-stagger mt-4 text-[11px] font-bold uppercase tracking-[0.26em] text-ashar-gold">
              Project {project.number} · {project.category}
            </p>
            <h1 className="project-hero-stagger mt-2 font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
              {project.name}
            </h1>
            <p className="project-hero-stagger mt-2.5 flex items-center gap-2 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-white/80">
              <MapPin className="h-4 w-4 text-ashar-gold" />
              <span>{project.location}</span>
            </p>
            <p className="project-hero-stagger mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-white/85">
              {project.tagline}
            </p>

            <div className="project-hero-stagger pointer-events-auto mt-6">
              <button
                type="button"
                onClick={() => setActiveFullscreen(project.panoramas[0])}
                className="inline-flex items-center gap-2 rounded-sm bg-ashar-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-ashar-gold-dark"
              >
                <Compass className="h-4 w-4" />
                <span>Explore in 360°</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT INTRODUCTION */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="project-reveal grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
                Design Philosophy
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold leading-tight text-ashar-dark">
                Designed Around{" "}
                <span className="font-serif italic font-normal text-ashar-gold">
                  Light &amp; Proportion.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base leading-relaxed text-ashar-muted">
              <p className="text-ashar-dark font-medium text-base sm:text-lg">
                {project.editorialIntro}
              </p>
              {project.storyParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 360° ARCHITECTURAL EXPLORATION (PREVIEW IMAGE -> CLICK FOR 360° VIEW) */}
      <section className="border-t border-ashar-dark/10 bg-ashar-cream py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="project-reveal">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
              Interactive 360° Studio
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-ashar-dark">
              360° Architectural Exploration
            </h2>
          </div>

          <div className="project-reveal mt-7 flex flex-wrap gap-2.5">
            {project.panoramas.map((pano) => {
              const active = selectedScene.id === pano.id;
              return (
                <button
                  key={pano.id}
                  type="button"
                  onClick={() => setSelectedScene(pano)}
                  className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    active
                      ? "bg-ashar-gold text-white"
                      : "border border-ashar-dark/15 bg-white text-ashar-dark hover:border-ashar-gold"
                  }`}
                >
                  {pano.title.replace(" Panorama", "")}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setActiveFullscreen(selectedScene)}
            className="project-reveal group mt-8 block w-full overflow-hidden rounded-md border border-ashar-dark/10 bg-white text-left shadow-sm"
          >
            <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
              <img
                src={selectedScene.src}
                alt={selectedScene.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ashar-dark">
                  {selectedScene.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-ashar-muted">
                  {selectedScene.description}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ashar-gold">
                <Compass className="h-4 w-4" />
                <span>Open 360° View</span>
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* INTERIOR & EXTERIOR EXPERIENCES */}
      <section className="border-t border-ashar-dark/10 bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-16">
          {exteriorScenes.length > 0 && (
            <div className="project-reveal">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
                Exterior &amp; Grounds
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-ashar-dark">
                Arrival &amp; Architectural Setting
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {exteriorScenes.map((pano) => (
                  <button
                    key={pano.id}
                    type="button"
                    onClick={() => setActiveFullscreen(pano)}
                    className="group overflow-hidden rounded-md border border-ashar-dark/10 bg-ashar-cream text-left transition hover:border-ashar-gold hover:shadow-md"
                  >
                    <div className="aspect-[16/9] overflow-hidden">
                      <img
                        src={pano.src}
                        alt={pano.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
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
          )}

          {interiorScenes.length > 0 && (
            <div className="project-reveal">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
                Interior Environments
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-ashar-dark">
                Spatial Atmosphere &amp; Materiality
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {interiorScenes.map((pano) => (
                  <button
                    key={pano.id}
                    type="button"
                    onClick={() => setActiveFullscreen(pano)}
                    className="group overflow-hidden rounded-md border border-ashar-dark/10 bg-ashar-cream text-left transition hover:border-ashar-gold hover:shadow-md"
                  >
                    <div className="aspect-[16/9] overflow-hidden">
                      <img
                        src={pano.src}
                        alt={pano.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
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
          )}
        </div>
      </section>

      {/* PROJECT HIGHLIGHTS */}
      <section className="bg-ashar-navy py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="project-reveal max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
              Summary &amp; Demo Specifications
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
              {project.shortName} Highlights
            </h2>
          </div>

          <div className="project-reveal mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {project.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-md border border-white/10 border-t-4 border-t-ashar-gold bg-white/5 p-6 sm:p-7"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ashar-gold">
                  {item.label}
                </p>
                <p className="mt-2 font-display text-xl sm:text-2xl font-bold text-white">
                  {item.value}
                </p>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-white/75">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED CONTENT */}
      {relatedProject && (
        <section className="border-t border-ashar-dark/10 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <div className="project-reveal flex flex-col gap-6 rounded-md border border-ashar-dark/10 border-l-4 border-l-ashar-gold bg-ashar-cream p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
                  Explore Sister Development
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-ashar-dark">
                  {relatedProject.shortName}
                </h2>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-ashar-muted">
                  {relatedProject.category} · {relatedProject.location}
                </p>
                <p className="mt-3 max-w-xl text-sm text-ashar-muted">
                  {relatedProject.tagline}
                </p>
              </div>
              <Link
                href={`/projects/${relatedProject.slug}`}
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-sm bg-ashar-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-ashar-gold-dark"
              >
                <span>Discover {relatedProject.shortName}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* PROJECT ENQUIRY */}
      <EnquirySection defaultProject={project.shortName} />

      {/* FULLSCREEN MODAL */}
      <FullscreenPanoramaModal
        panorama={activeFullscreen}
        playlist={project.panoramas}
        onClose={() => setActiveFullscreen(null)}
        onSelectPanorama={(next) => setActiveFullscreen(next)}
      />
    </div>
  );
}
