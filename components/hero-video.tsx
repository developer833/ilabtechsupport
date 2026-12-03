"use client";

import { useEffect, useRef, useState } from "react";
import { UI, type Locale } from "@/lib/i18n";
import { PauseIcon, PlayIcon } from "./icons";

/**
 * Full-bleed looping hero video — same asset and behaviour as the original
 * (loop, muted, inline, object-fit: cover), plus a pause control. The 4 MB file
 * is only fetched after the page has loaded, so it does not compete with the
 * first paint; reduced-motion and data-saver visitors only get it on request.
 */
export function HeroVideo({ locale }: { locale: Locale }) {
  const t = UI[locale];
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const { connection } = navigator as { connection?: { saveData?: boolean } };
    if (
      connection?.saveData ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    // Rejects if the browser blocks autoplay; the play button still works.
    const start = () => void v.play().catch(() => {});
    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  }

  return (
    <>
      <video
        ref={ref}
        className="absolute inset-0 size-full object-cover"
        loop
        muted
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-hidden="true"
        data-aid="HEADER_VIDEO"
      >
        <source src="/media/hero.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? t.pauseVideo : t.playVideo}
        className="absolute inset-e-5 top-24 z-20 grid size-10 place-items-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur transition hover:bg-black/50 md:top-28"
      >
        {playing ? <PauseIcon width={14} height={14} /> : <PlayIcon width={14} height={14} />}
      </button>
    </>
  );
}
