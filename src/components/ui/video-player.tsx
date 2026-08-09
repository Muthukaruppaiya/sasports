"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  poster?: string;
  className?: string;
  overlay?: boolean;
  controls?: boolean;
};

export function VideoPlayer({
  src,
  poster,
  className,
  overlay = true,
  controls = false,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    const play = el.play();
    if (play) play.catch(() => undefined);
  }, [src]);

  return (
    <div className={cn("relative overflow-hidden bg-navy", className)}>
      <video
        ref={ref}
        className="h-full w-full object-cover"
        src={src}
        poster={poster}
        autoPlay
        muted={muted}
        loop
        playsInline
        controls={controls}
        preload="metadata"
      />
      {overlay && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/25 to-navy/40" />
      )}
      <button
        type="button"
        onClick={() => {
          const next = !muted;
          setMuted(next);
          if (ref.current) {
            ref.current.muted = next;
            if (!next) ref.current.play().catch(() => undefined);
          }
        }}
        className="absolute bottom-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy shadow-md backdrop-blur hover:bg-white"
        aria-label={muted ? "Unmute video" : "Mute video"}
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>
    </div>
  );
}
