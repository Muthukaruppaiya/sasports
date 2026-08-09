"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Pause, Play, Volume2, VolumeX, ChevronRight } from "lucide-react";
import { statuses, type StatusItem } from "@/data/statuses";
import { cn } from "@/lib/utils";

function loadSeen(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem("sa-status-seen");
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

function saveSeen(ids: Set<string>) {
  try {
    localStorage.setItem("sa-status-seen", JSON.stringify([...ids]));
  } catch {
    /* ignore */
  }
}

export function StatusBar() {
  const [seen, setSeen] = React.useState<Set<string>>(new Set());
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setSeen(loadSeen());
    setMounted(true);
  }, []);

  const openStatus = (index: number) => {
    setActiveIndex(index);
  };

  const markSeen = (id: string) => {
    setSeen((prev) => {
      const next = new Set(prev);
      next.add(id);
      saveSeen(next);
      return next;
    });
  };

  return (
    <>
      <section className="border-b border-sky/15 bg-white">
        <div className="mx-auto max-w-[1440px] px-3 py-3 sm:px-6 lg:px-8">
          <div className="mb-2 flex items-center justify-between px-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy/55">
              Status
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-sky-dark">
              Tap to watch
            </p>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-1 scrollbar-thin">
            {/* My Status / brand */}
            <button
              type="button"
              onClick={() => openStatus(0)}
              className="flex w-[72px] shrink-0 flex-col items-center gap-1.5"
            >
              <span className="relative flex h-[64px] w-[64px] items-center justify-center rounded-full bg-gradient-to-tr from-sky via-bat-orange to-ball-red p-[3px]">
                <span className="relative h-full w-full overflow-hidden rounded-full border-2 border-white bg-ice">
                  <Image
                    src="/brand/logo.png"
                    alt="SA Sports"
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </span>
                <span className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#25D366] text-[11px] font-black text-white">
                  +
                </span>
              </span>
              <span className="w-full truncate text-center text-[11px] font-semibold text-navy">
                SA Sports
              </span>
            </button>

            {statuses.map((status, index) => {
              const isSeen = mounted && seen.has(status.id);
              return (
                <button
                  key={status.id}
                  type="button"
                  onClick={() => openStatus(index)}
                  className="flex w-[72px] shrink-0 flex-col items-center gap-1.5"
                >
                  <span
                    className={cn(
                      "relative flex h-[64px] w-[64px] items-center justify-center rounded-full p-[3px]",
                      isSeen
                        ? "bg-navy/20"
                        : "bg-gradient-to-tr from-[#25D366] via-sky to-bat-orange animate-status-pulse"
                    )}
                  >
                    <span className="relative h-full w-full overflow-hidden rounded-full border-2 border-white bg-ice">
                      <Image
                        src={status.thumb}
                        alt={status.title}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </span>
                  </span>
                  <span className="w-full truncate text-center text-[11px] font-semibold text-navy">
                    {status.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {activeIndex !== null && (
        <StatusViewer
          items={statuses}
          startIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onSeen={markSeen}
        />
      )}
    </>
  );
}

function StatusViewer({
  items,
  startIndex,
  onClose,
  onSeen,
}: {
  items: StatusItem[];
  startIndex: number;
  onClose: () => void;
  onSeen: (id: string) => void;
}) {
  const [index, setIndex] = React.useState(startIndex);
  const [progress, setProgress] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [muted, setMuted] = React.useState(true);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const item = items[index];

  React.useEffect(() => {
    onSeen(item.id);
  }, [item.id, onSeen]);

  React.useEffect(() => {
    setProgress(0);
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.muted = muted;
    const play = video.play();
    if (play) play.catch(() => undefined);
  }, [index, muted]);

  React.useEffect(() => {
    if (paused) {
      videoRef.current?.pause();
      return;
    }
    videoRef.current?.play().catch(() => undefined);

    const started = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const elapsed = now - started;
      const pct = Math.min(100, (elapsed / item.durationMs) * 100);
      setProgress(pct);
      if (pct >= 100) {
        if (index < items.length - 1) setIndex((i) => i + 1);
        else onClose();
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [index, item.durationMs, items.length, onClose, paused]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        if (index < items.length - 1) setIndex((i) => i + 1);
        else onClose();
      }
      if (e.key === "ArrowLeft") {
        if (index > 0) setIndex((i) => i - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onClose]);

  const goNext = () => {
    if (index < items.length - 1) setIndex((i) => i + 1);
    else onClose();
  };
  const goPrev = () => {
    if (index > 0) setIndex((i) => i - 1);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95">
      <div className="relative h-full w-full max-w-md overflow-hidden bg-navy sm:h-[90vh] sm:max-h-[820px] sm:rounded-2xl">
        {/* Progress segments */}
        <div className="absolute left-0 right-0 top-0 z-20 flex gap-1 px-3 pt-3">
          {items.map((s, i) => (
            <div key={s.id} className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/25">
              <div
                className="h-full rounded-full bg-white transition-[width] duration-75 ease-linear"
                style={{
                  width:
                    i < index ? "100%" : i === index ? `${progress}%` : "0%",
                }}
              />
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="absolute left-0 right-0 top-5 z-20 flex items-center gap-3 px-4 pt-2">
          <div className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-white/80">
            <Image src={item.thumb} alt="" fill className="object-cover" sizes="36px" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-white">{item.title}</p>
            <p className="truncate text-[11px] text-white/70">{item.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="rounded-full bg-black/35 p-2 text-white"
            aria-label={paused ? "Play" : "Pause"}
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="rounded-full bg-black/35 p-2 text-white"
            aria-label={muted ? "Unmute" : "Mute"}
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-black/35 p-2 text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Running video */}
        <video
          ref={videoRef}
          key={item.id}
          src={item.video}
          className="h-full w-full object-cover"
          playsInline
          autoPlay
          muted={muted}
          loop
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/70" />

        {/* Tap zones */}
        <button
          type="button"
          className="absolute inset-y-0 left-0 z-10 w-1/3"
          aria-label="Previous status"
          onClick={goPrev}
          onPointerDown={() => setPaused(true)}
          onPointerUp={() => setPaused(false)}
          onPointerLeave={() => setPaused(false)}
        />
        <button
          type="button"
          className="absolute inset-y-0 right-0 z-10 w-1/3"
          aria-label="Next status"
          onClick={goNext}
          onPointerDown={() => setPaused(true)}
          onPointerUp={() => setPaused(false)}
          onPointerLeave={() => setPaused(false)}
        />

        {/* Footer CTA */}
        <div className="absolute inset-x-0 bottom-0 z-20 p-5">
          <p className="font-display text-3xl tracking-wide text-white">
            {item.title}
          </p>
          <p className="mt-1 text-sm text-white/75">{item.subtitle}</p>
          {item.ctaHref && (
            <Link
              href={item.ctaHref}
              onClick={onClose}
              className="mt-4 inline-flex items-center gap-2 border-2 border-white bg-white/10 px-4 py-2.5 font-display text-sm tracking-[0.14em] text-white backdrop-blur transition hover:bg-white hover:text-navy"
            >
              {item.ctaLabel ?? "Shop Now"}
              <ChevronRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
