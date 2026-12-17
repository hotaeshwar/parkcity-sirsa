"use client";

import { useEffect, useRef, useState } from "react";
import {
  Compass,
  Maximize2,
  RotateCcw,
  Eye,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
} from "lucide-react";

export default function PanoramaViewer({
  src,
  title,
  subtitle,
  category,
  isEquirectangular = true,
  initialYaw = 0,
  initialPitch = 0,
  isFullscreenModal = false,
  onOpenFullscreen,
  className = "h-[52vh] sm:h-[58vh] lg:h-[65vh]",
  showBadge = true,
  showControls = true,
}) {
  const containerRef = useRef(null);
  const viewerMountRef = useRef(null);
  const viewerInstanceRef = useRef(null);

  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const rotateBy = (deltaYaw, deltaPitch) => {
    const viewer = viewerInstanceRef.current;
    if (!viewer) return;
    try {
      const pos = viewer.getPosition();
      const nextPitch = Math.max(
        -Math.PI / 2.2,
        Math.min(Math.PI / 2.2, pos.pitch + deltaPitch)
      );
      viewer.animate({
        yaw: pos.yaw + deltaYaw,
        pitch: nextPitch,
        speed: 350,
      });
    } catch {
      // Ignore if viewer is not ready
    }
  };

  useEffect(() => {
    if (!isEquirectangular || !viewerMountRef.current) return;

    let destroyed = false;
    let viewer = null;

    const initViewer = async () => {
      try {
        const { Viewer } = await import("@photo-sphere-viewer/core");
        if (destroyed || !viewerMountRef.current) return;

        viewer = new Viewer({
          container: viewerMountRef.current,
          panorama: src,
          navbar: false,
          defaultYaw: initialYaw,
          defaultPitch: initialPitch,
          defaultZoomLvl: 45,
          minFov: 35,
          maxFov: 95,
          mousewheel: isFullscreenModal,
          mousewheelCtrlKey: false,
          touchmoveTwoFingers: !isFullscreenModal,
          moveInertia: true,
          loadingTxt: "",
        });

        viewerInstanceRef.current = viewer;

        viewer.addEventListener("ready", () => {
          if (!destroyed) setIsLoaded(true);
        });
      } catch (err) {
        console.error("PanoramaViewer initialization failed:", err);
        if (!destroyed) setHasError(true);
      }
    };

    initViewer();

    return () => {
      destroyed = true;
      if (viewer) {
        try {
          viewer.destroy();
        } catch {
          // Ignore teardown errors
        }
      }
      viewerInstanceRef.current = null;
    };
  }, [src, isEquirectangular, initialYaw, initialPitch, isFullscreenModal]);

  // Keyboard arrow navigation to rotate 360° view when in fullscreen
  useEffect(() => {
    if (!isFullscreenModal || !isEquirectangular) return;

    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        rotateBy(-0.45, 0);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        rotateBy(0.45, 0);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        rotateBy(0, 0.25);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        rotateBy(0, -0.25);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isFullscreenModal, isEquirectangular]);

  const handleResetView = () => {
    if (!viewerInstanceRef.current) return;
    viewerInstanceRef.current.animate({
      yaw: initialYaw,
      pitch: initialPitch,
      zoom: 45,
      speed: 600,
    });
  };

  if (!isEquirectangular || hasError) {
    return (
      <div
        ref={containerRef}
        className={`relative flex items-center justify-center w-full overflow-hidden bg-ashar-navy ${
          isFullscreenModal ? "p-3 sm:p-6 md:p-8" : ""
        } ${className}`}
      >
        <img
          src={src}
          alt={title || "Architectural visualisation"}
          className="max-h-full max-w-full object-contain"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ashar-navy/60 via-transparent to-ashar-navy/20" />
        <div className="absolute left-4 top-4 sm:left-6 sm:top-6 flex items-center gap-2 rounded-full bg-ashar-navy/85 px-3 py-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-white">
          <Eye className="h-3.5 w-3.5 text-ashar-gold" />
          <span>Conceptual Preview</span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`group relative w-full overflow-hidden bg-ashar-navy select-none ${className}`}
    >
      {/* Photo Sphere Viewer Mount */}
      <div ref={viewerMountRef} className="h-full w-full" />

      {/* Subtle Loading Veil */}
      {!isLoaded && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-ashar-navy text-white/80">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-ashar-gold/30 border-t-ashar-gold" />
          <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-white/70">
            Loading 360° Environment
          </p>
        </div>
      )}

      {/* Top & Bottom Gradients */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ashar-navy/50 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ashar-navy/85 via-ashar-navy/25 to-transparent" />

      {/* Top-Left 360° Indicator */}
      {showBadge && (
        <div className="pointer-events-none absolute left-4 top-4 sm:left-6 sm:top-6 flex items-center gap-2 rounded-sm bg-ashar-navy/80 px-3.5 py-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
          <Compass className="h-3.5 w-3.5 text-ashar-gold" />
          <span>Explore in 360°</span>
        </div>
      )}

      {/* Top-Right Controls (Reset & Fullscreen) */}
      {showControls && (
        <div className="absolute right-4 top-4 sm:right-6 sm:top-6 flex items-center gap-2 z-10">
          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset camera view"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-ashar-navy/80 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-ashar-gold hover:text-ashar-gold active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          {onOpenFullscreen && !isFullscreenModal && (
            <button
              type="button"
              onClick={onOpenFullscreen}
              aria-label="Open fullscreen 360° view"
              className="flex h-9 items-center gap-1.5 rounded-full bg-ashar-gold px-4 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-ashar-navy transition-all duration-300 hover:scale-105 hover:bg-ashar-gold-dark active:scale-95"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Fullscreen</span>
            </button>
          )}
        </div>
      )}

      {/* On-Screen Directional Navigation Keys to Rotate 360° */}
      {showControls && (
        <div className="absolute bottom-6 right-4 sm:bottom-8 sm:right-6 z-10 flex flex-col items-center gap-1">
          <button
            type="button"
            onClick={() => rotateBy(0, 0.25)}
            aria-label="Rotate up"
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-white/25 bg-ashar-navy/80 text-white backdrop-blur-md transition hover:border-ashar-gold hover:text-ashar-gold"
          >
            <ChevronUp className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => rotateBy(-0.45, 0)}
              aria-label="Rotate left"
              className="flex h-8 w-8 items-center justify-center rounded-sm border border-white/25 bg-ashar-navy/80 text-white backdrop-blur-md transition hover:border-ashar-gold hover:text-ashar-gold"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Center view"
              className="flex h-8 w-8 items-center justify-center rounded-sm border border-ashar-gold/60 bg-ashar-navy/80 text-ashar-gold backdrop-blur-md transition hover:bg-ashar-gold hover:text-white"
            >
              <Compass className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => rotateBy(0.45, 0)}
              aria-label="Rotate right"
              className="flex h-8 w-8 items-center justify-center rounded-sm border border-white/25 bg-ashar-navy/80 text-white backdrop-blur-md transition hover:border-ashar-gold hover:text-ashar-gold"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => rotateBy(0, -0.25)}
            aria-label="Rotate down"
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-white/25 bg-ashar-navy/80 text-white backdrop-blur-md transition hover:border-ashar-gold hover:text-ashar-gold"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Bottom Caption (Compact & Media-Responsive) */}
      {(title || subtitle) && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 pr-36 sm:p-5 sm:pr-40 md:p-6 md:pr-44">
          <div className="max-w-xl">
            {category && (
              <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-ashar-gold">
                {category}
              </p>
            )}
            {title && (
              <h3 className="mt-0.5 font-display text-sm sm:text-base md:text-lg lg:text-xl font-semibold leading-snug tracking-tight text-white">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="mt-0.5 line-clamp-2 text-[11px] sm:text-xs leading-relaxed text-white/75">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
