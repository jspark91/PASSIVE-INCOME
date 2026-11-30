"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { SiteLocale } from "@/lib/locale";
import { translate } from "@/lib/messages";

export type HeroImageItem = {
  src: string;
  alt: string;
  artist: string;
  title: string;
  position?: string;
};

const controlClass = "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-white/60 bg-black/45 text-white hover:bg-black/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function HeroImageRotator({ images, children, locale }: { images: HeroImageItem[]; children: ReactNode; locale: SiteLocale }) {
  const t = (text: string) => translate(locale, text);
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
    <section aria-label={t("Featured tattoos")} className="relative isolate overflow-hidden bg-neutral-950 text-white">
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
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent lg:from-black/85 lg:via-black/10 lg:to-black/80" />
      {children}
      {active ? (
        <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/20 bg-black/75">
          <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-2 px-4 py-2 sm:px-8 lg:px-12">
            <p className="min-w-0 text-xs sm:text-sm">
              <bdi translate="no" className="notranslate font-bold">{active.artist}</bdi>
              <span className="ms-2 text-white/85">{t(active.title)}</span>
            </p>
            {count > 1 ? (
              <div dir="ltr" className="flex shrink-0 items-center gap-1.5">
                <button type="button" className={controlClass} aria-label={t("Previous featured work")} title={t("Previous featured work")} onClick={() => step(-1)}><ChevronLeft className="h-4 w-4" aria-hidden /></button>
                <button type="button" className={controlClass} aria-label={t(playing ? "Pause slideshow" : "Play slideshow")} title={t(playing ? "Pause slideshow" : "Play slideshow")} onClick={() => setPlaying(!playing)}>
                  {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
                </button>
                <button type="button" className={controlClass} aria-label={t("Next featured work")} title={t("Next featured work")} onClick={() => step(1)}><ChevronRight className="h-4 w-4" aria-hidden /></button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
