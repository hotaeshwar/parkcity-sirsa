"use client";

import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Compass } from "lucide-react";
import PanoramaViewer from "./PanoramaViewer";

export default function FullscreenPanoramaModal({
  panorama,
  playlist = [],
  onClose,
  onSelectPanorama,
}) {
  useEffect(() => {
    if (!panorama) return;

    if (window.__lenis) {
      window.__lenis.stop();
    }
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      if (window.__lenis) {
        window.__lenis.start();
      }
    };
  }, [panorama, playlist, onClose, onSelectPanorama]);

  if (!panorama) return null;

  const currentIndex = playlist.findIndex((p) => p.id === panorama.id);
  const hasPlaylist = playlist.length > 1 && currentIndex !== -1;

  const goPrev = () => {
    if (!hasPlaylist || !onSelectPanorama) return;
    onSelectPanorama(
      playlist[(currentIndex - 1 + playlist.length) % playlist.length]
    );
  };

  const goNext = () => {
    if (!hasPlaylist || !onSelectPanorama) return;
    onSelectPanorama(playlist[(currentIndex + 1) % playlist.length]);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-ashar-navy text-white"
      role="dialog"
      aria-modal="true"
      aria-label={`Fullscreen 360° view: ${panorama.title}`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/15 bg-ashar-navy px-4 py-3 sm:px-8 sm:py-4">
        <div className="flex items-center gap-3 min-w-0">
          <Compass className="h-4 w-4 shrink-0 text-ashar-gold" />
          <div className="min-w-0">
            <p className="truncate text-[10px] font-semibold uppercase tracking-[0.22em] text-ashar-gold">
              {panorama.projectName} · {panorama.category}
            </p>
            <h2 className="truncate font-display text-base sm:text-xl font-bold text-white">
              {panorama.title}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {hasPlaylist && (
            <div className="flex items-center gap-1.5 mr-1 sm:mr-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous panorama"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/25 bg-white/5 text-white transition hover:border-ashar-gold hover:text-ashar-gold"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="hidden sm:inline text-xs tracking-widest text-white/75 px-1.5">
                {currentIndex + 1} / {playlist.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next panorama"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/25 bg-white/5 text-white transition hover:border-ashar-gold hover:text-ashar-gold"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen 360° viewer"
            className="flex h-9 items-center gap-1.5 rounded-full bg-ashar-gold px-4 text-xs font-semibold uppercase tracking-[0.16em] text-ashar-navy transition-all duration-300 hover:scale-105 hover:bg-ashar-gold-dark active:scale-95"
          >
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">Close</span>
          </button>
        </div>
      </div>

      {/* Interactive 360 Canvas */}
      <div className="relative flex-1 min-h-0">
        <PanoramaViewer
          key={panorama.id}
          src={panorama.src}
          title={panorama.title}
          subtitle={panorama.description}
          category={panorama.category}
          isEquirectangular={panorama.isEquirectangular}
          initialYaw={panorama.initialYaw}
          initialPitch={panorama.initialPitch}
          isFullscreenModal={true}
          showBadge={true}
          showControls={true}
          className="h-full w-full"
        />
      </div>
    </div>
  );
}
