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
    localStorage.setItem(
      "sa-status-seen",
      JSON.stringify(Array.from(ids))
    );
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

  const markSeen = React.useCallback((id: string) => {
    setSeen((prev) => {
      const next = new Set(prev);
      next.add(id);
      saveSeen(next);
      return next;
    });
  }, []);

  return (
    <>
      <section className="border-b border-sky/15 bg-white">
        <div className="mx-auto max-w-[1440px] px-3 py-3 sm:px-6 lg:px-8">
          <div className="mb-2 flex items-center justify-between px-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy/55">
              Status
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-sky-dark">
              Tap · running video
            </p>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-1 scrollbar-thin">
            <button
              type="button"
              onClick={() => setActiveIndex(0)}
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
                  onClick={() => setActiveIndex(index)}
                  className="flex w-[72px] shrink-0 flex-col items-center gap-1.5"
                >
                  <span
                    className={cn(
                      "relative flex h-[64px] w-[64px] items-center justify-center rounded-full p-[3px]",
                      isSeen
                        ? "bg-navy/20"
                        : "animate-status-pulse bg-gradient-to-tr from-[#25D366] via-sky to-bat-orange"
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
  const holdRef = React.useRef<{ x: number; t: number; held: boolean } | null>(
    null
  );
  const holdTimerRef = React.useRef<number | null>(null);
  const elapsedRef = React.useRef(0);
  const item = items[index];

  React.useEffect(() => {
    onSeen(item.id);
  }, [item.id, onSeen]);

  // Reset when story changes
  React.useEffect(() => {
    elapsedRef.current = 0;
    setProgress(0);
    setPaused(false);
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.muted = muted;
    video.play().catch(() => undefined);
  }, [index]); // eslint-disable-line react-hooks/exhaustive-deps

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = muted;
  }, [muted]);

  React.useEffect(() => {
    const video = videoRef.current;
    if (paused) {
      video?.pause();
      return;
    }
    video?.play().catch(() => undefined);

    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const delta = now - last;
      last = now;
      elapsedRef.current += delta;
      const pct = Math.min(100, (elapsedRef.current / item.durationMs) * 100);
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
      if (e.key === "ArrowLeft" && index > 0) setIndex((i) => i - 1);
      if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onClose]);

  const onPointerDown = (e: React.PointerEvent) => {
    holdRef.current = { x: e.clientX, t: Date.now(), held: false };
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    holdTimerRef.current = window.setTimeout(() => {
      if (holdRef.current) {
        holdRef.current.held = true;
        setPaused(true);
      }
    }, 160);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const hold = holdRef.current;
    holdRef.current = null;
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (!hold) return;

    if (hold.held) {
      setPaused(false);
      return;
    }

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const mid = rect.left + rect.width / 2;
    if (e.clientX < mid) {
      if (index > 0) setIndex((i) => i - 1);
    } else if (index < items.length - 1) {
      setIndex((i) => i + 1);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95">
      <div
        className="relative h-full w-full max-w-md touch-none overflow-hidden bg-navy sm:h-[90vh] sm:max-h-[820px] sm:rounded-2xl"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          holdRef.current = null;
          setPaused(false);
        }}
      >
        <div className="absolute left-0 right-0 top-0 z-20 flex gap-1 px-3 pt-3">
          {items.map((s, i) => (
            <div
              key={s.id}
              className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/25"
            >
              <div
                className="h-full rounded-full bg-white"
                style={{
                  width:
                    i < index ? "100%" : i === index ? `${progress}%` : "0%",
                }}
              />
            </div>
          ))}
        </div>

        <div className="absolute left-0 right-0 top-5 z-30 flex items-center gap-3 px-4 pt-2">
          <div className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-white/80">
            <Image
              src={item.thumb}
              alt=""
              fill
              className="object-cover"
              sizes="36px"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-white">{item.title}</p>
            <p className="truncate text-[11px] text-white/70">{item.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPaused((p) => !p);
            }}
            onPointerDown={(e) => e.stopPropagation()}
            className="rounded-full bg-black/35 p-2 text-white"
            aria-label={paused ? "Play" : "Pause"}
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMuted((m) => !m);
            }}
            onPointerDown={(e) => e.stopPropagation()}
            className="rounded-full bg-black/35 p-2 text-white"
            aria-label={muted ? "Unmute" : "Mute"}
          >
            {muted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            onPointerDown={(e) => e.stopPropagation()}
            className="rounded-full bg-black/35 p-2 text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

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

        <div
          className="absolute inset-x-0 bottom-0 z-30 p-5"
          onPointerDown={(e) => e.stopPropagation()}
        >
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
