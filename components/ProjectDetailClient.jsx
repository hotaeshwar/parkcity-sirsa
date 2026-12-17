"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight, FileDown, Maximize2, X } from "lucide-react";
import EnquirySection from "./EnquirySection";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectDetailClient({ project, relatedProject }) {
  const pageRef = useRef(null);
  const [selectedScene, setSelectedScene] = useState(project.panoramas[0]);
  const [lightboxItem, setLightboxItem] = useState(null);

  const exteriorScenes = project.panoramas.filter((p) =>
    ["Exterior", "Arrival", "Landscape"].includes(p.category)
  );
  const interiorScenes = project.panoramas.filter((p) =>
    ["Interior", "Dining", "Leisure", "Lifestyle"].includes(p.category)
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".project-hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.utils.toArray(".project-reveal").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, [project.slug]);

  useEffect(() => {
    if (!lightboxItem) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxItem]);

  return (
    <div ref={pageRef} className="bg-ashar-light text-ashar-text">
      {/* CLEAN UNCLUTTERED HERO */}
      <section className="relative h-[58vh] min-h-[300px] sm:min-h-[400px] sm:h-[66vh] lg:h-[74vh] w-full overflow-hidden bg-ashar-navy text-white">
        <img
          src={project.heroImage}
          alt={project.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ashar-navy/85 via-ashar-navy/15 to-transparent" />

        <div className="relative z-10 flex h-full flex-col justify-end px-4 pb-6 sm:px-8 sm:pb-10 lg:px-12 lg:pb-12">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Link
                href="/"
                className="project-hero-stagger inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-ashar-navy/60 px-4 py-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-xs transition hover:border-ashar-gold hover:text-ashar-gold"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Home</span>
              </Link>
              <h1 className="project-hero-stagger mt-3 font-display text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white drop-shadow-sm">
                {project.name}
              </h1>
            </div>

            {project.pdfUrl && (
              <a
                href={project.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-hero-stagger inline-flex w-fit items-center gap-2 rounded-full bg-ashar-gold px-5 py-2.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-ashar-navy shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-ashar-gold-dark hover:shadow-md active:scale-95"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Download Plan PDF</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* PROJECT INTRODUCTION */}
      <section className="bg-ashar-light py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="project-reveal grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
                Design Philosophy · {project.location}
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

      {/* ARCHITECTURAL VIEWS & PLANS */}
      <section className="border-t border-ashar-dark/10 bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="project-reveal">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
              Visual Showcase
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-ashar-dark">
              Architectural Views &amp; Plans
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
                  className={`rounded-full px-4 py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-95 ${
                    active
                      ? "bg-ashar-gold text-ashar-navy shadow-sm"
                      : "border border-ashar-dark/15 bg-ashar-light text-ashar-dark hover:border-ashar-gold"
                  }`}
                >
                  {pano.title.replace(" Panorama", "")}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setLightboxItem(selectedScene)}
            className="project-reveal group mt-8 block w-full overflow-hidden rounded-md border border-ashar-dark/10 bg-ashar-light text-left shadow-sm"
          >
            <div className="h-[260px] sm:h-[380px] md:h-[460px] lg:h-[520px] w-full overflow-hidden bg-white flex items-center justify-center p-2 sm:p-4">
              <img
                src={selectedScene.src}
                alt={selectedScene.title}
                className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-ashar-dark/10">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ashar-dark">
                  {selectedScene.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-ashar-muted">
                  {selectedScene.description}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ashar-gold">
                <Maximize2 className="h-4 w-4" />
                <span>Zoom View</span>
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* INTERIOR & EXTERIOR EXPERIENCES */}
      <section className="border-t border-ashar-dark/10 bg-ashar-light py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-16">
          {exteriorScenes.length > 0 && (
            <div className="project-reveal">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
                Exterior &amp; Masterplan
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-ashar-dark">
                Arrival &amp; Architectural Setting
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {exteriorScenes.map((pano) => (
                  <button
                    key={pano.id}
                    type="button"
                    onClick={() => setLightboxItem(pano)}
                    className="group overflow-hidden rounded-md border border-ashar-dark/10 bg-white text-left transition hover:border-ashar-gold hover:shadow-md"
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
                    onClick={() => setLightboxItem(pano)}
                    className="group overflow-hidden rounded-md border border-ashar-dark/10 bg-white text-left transition hover:border-ashar-gold hover:shadow-md"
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
              Key Approvals &amp; Specifications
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
        <section className="border-t border-ashar-dark/10 bg-ashar-light py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <div className="project-reveal flex flex-col gap-6 rounded-md border border-ashar-dark/10 border-l-4 border-l-ashar-gold bg-white p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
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
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-ashar-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ashar-navy transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-ashar-gold-dark hover:shadow-md active:scale-95"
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

      {/* CLEAN IMAGE LIGHTBOX */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-ashar-navy/95 p-4 sm:p-8 text-white backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <div className="flex items-center justify-between pb-4">
            <h3 className="font-display text-base sm:text-xl font-bold text-white">
              {lightboxItem.title}
            </h3>
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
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
              src={lightboxItem.src}
              alt={lightboxItem.title}
              className="max-h-full max-w-full rounded-md object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
