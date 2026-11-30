"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export type HeroImageItem = {
  src: string;
  alt: string;
  artist: string;
  title: string;
  position?: string;
};

const controlClass = "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-white/60 bg-black/45 text-white hover:bg-black/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function HeroImageRotator({ images, children }: { images: HeroImageItem[]; children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const count = images.length;
  const active = images[index];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function sync() { setPlaying(!preference.matches); }
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing || count < 2) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % count);
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [count, index, playing]);

  function step(delta: number) {
    setPlaying(false);
    setIndex((current) => (current + delta + count) % count);
  }

  return (
    <section aria-label="Featured tattoos" className="relative isolate overflow-hidden bg-neutral-950 text-white">
      {images.map((image, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          aria-hidden={i !== index}
          loading={i === 0 ? "eager" : "lazy"}
          fetchPriority={i === 0 ? "high" : "low"}
          decoding="async"
          style={{ objectPosition: image.position }}
          className={`absolute inset-0 size-full object-cover motion-safe:transition-opacity motion-safe:duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-black/10 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/25 lg:to-black/20" />
      {children}
      {active ? (
        <div className="absolute inset-x-0 bottom-0 z-20 bg-black/65">
          <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-2 px-4 py-2 sm:px-8 lg:px-12">
            <p className="min-w-0 text-xs sm:text-sm">
              <span className="font-semibold">{active.artist}</span>
              <span className="ml-2 text-white/85">{active.title}</span>
            </p>
            {count > 1 ? (
              <div className="flex shrink-0 items-center gap-1.5">
                <button type="button" className={controlClass} aria-label="Previous featured work" title="Previous featured work" onClick={() => step(-1)}><ChevronLeft className="h-4 w-4" aria-hidden /></button>
                <button type="button" className={controlClass} aria-label={playing ? "Pause slideshow" : "Play slideshow"} title={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(!playing)}>
                  {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
                </button>
                <button type="button" className={controlClass} aria-label="Next featured work" title="Next featured work" onClick={() => step(1)}><ChevronRight className="h-4 w-4" aria-hidden /></button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
