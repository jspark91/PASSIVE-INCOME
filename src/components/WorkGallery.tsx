"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { SiteLocale } from "@/lib/locale";
import { translate } from "@/lib/messages";
import { fineLinePattern, type WorkItem } from "@/lib/public-portfolio";

const styles = [
  { label: "All", matches: /./ },
  { label: "Fine-line", matches: fineLinePattern },
  { label: "Blackwork", matches: /blackwork|geometric|ornamental|dotwork/i },
  { label: "Brushwork", matches: /brushwork|abstract|oriental|mistwork/i },
  { label: "Realism", matches: /realism|portrait/i },
  { label: "Color", matches: /colou?r|watercolor/i },
];

const iconButton = "inline-flex size-11 shrink-0 items-center justify-center rounded-[4px] border border-white/40 bg-black/60 text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function WorkGallery({ items, locale, showStyleFilters = true, pageSize = 8 }: {
  items: WorkItem[];
  locale: SiteLocale;
  showStyleFilters?: boolean;
  pageSize?: number;
}) {
  const t = (text: string, values?: Record<string, string | number>) => translate(locale, text, values);
  const [styleIndex, setStyleIndex] = useState(0);
  const [artistId, setArtistId] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const artists = new Map(items.map((item) => [item.artistId, item.artist]));
  const shown = items.filter((item) =>
    (!artistId || item.artistId === artistId) && styles[styleIndex].matches.test(`${item.style} ${item.title}`)
  );
  const active = activeIndex === null ? null : shown[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (active && dialog && !dialog.open) dialog.showModal();
  }, [active]);

  function step(delta: number) {
    setActiveIndex((index) => index === null ? null : (index + delta + shown.length) % shown.length);
  }

  return (
    <>
      {items.length > 0 && (showStyleFilters || artists.size > 1) ? (
        <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 sm:mb-6">
          {showStyleFilters ? (
            <div aria-label={t("Filter work by style")} role="group" className="flex flex-wrap gap-1.5 sm:gap-2">
        {styles.map(({ label }, index) => (
          <button
            type="button"
            key={label}
            aria-pressed={index === styleIndex}
            onClick={() => { setStyleIndex(index); setLimit(pageSize); }}
            className={`min-h-10 rounded-[4px] border px-2.5 text-xs font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-4 sm:text-sm ${index === styleIndex ? "border-neutral-950 bg-neutral-950 text-white" : "border-neutral-300 text-neutral-800 hover:border-neutral-800"}`}
          >
            {t(label)}
          </button>
        ))}
            </div>
          ) : null}
          {artists.size > 1 ? (
            <label className="flex max-w-full flex-wrap items-center gap-2 text-xs font-bold sm:text-sm">
              {t("Artist")}
              <select
                className="min-h-10 max-w-full rounded-[4px] border border-neutral-400 bg-white px-2 !text-sm text-neutral-950 focus-visible:outline focus-visible:outline-2"
                value={artistId}
                onChange={(event) => { setArtistId(event.target.value); setLimit(pageSize); }}
              >
                <option value="">{t("All artists")}</option>
                {Array.from(artists, ([id, name]) => (
                  <option key={id} value={id} translate="no">{name}</option>
                ))}
              </select>
            </label>
          ) : null}
        </div>
      ) : null}
      <p className="sr-only" role="status">{t("Works: {count}", { count: shown.length })}</p>
      {shown.length ? (
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-6">
          {shown.slice(0, limit).map((item, index) => (
            <article key={item.src} className={`min-w-0 ${index < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}>
              <button type="button" aria-label={t("View {title} by {artist}", { title: t(item.title), artist: item.artist })} onClick={() => setActiveIndex(index)} className={`group relative block aspect-[4/5] w-full overflow-hidden bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${index < 2 ? "lg:aspect-[5/4]" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.src} alt={item.alt} loading="lazy" decoding="async" className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                <ArrowUpRight aria-hidden className="absolute bottom-2 end-2 size-8 border border-neutral-300 bg-white/90 p-1.5 text-neutral-950 transition group-hover:bg-white sm:bottom-3 sm:end-3 sm:size-10 sm:p-2" />
              </button>
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 border-b border-neutral-300 py-2.5 text-xs leading-5 sm:py-3 sm:text-sm">
                <h3 translate="no" className="notranslate font-bold">{item.artist}</h3>
                <p className="break-words text-neutral-700">{t(item.style)}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="border-t border-neutral-300 py-6 text-sm text-neutral-700">{t("No work in this style yet.")}</p>
      )}
      {shown.length > limit ? (
        <div className="mt-7 flex justify-center">
          <button type="button" className="min-h-11 rounded-[4px] border border-neutral-500 px-5 text-sm font-semibold hover:border-neutral-950 hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" onClick={() => setLimit(limit + pageSize)}>
            {t("View more work")}
          </button>
        </div>
      ) : null}
      <dialog
        ref={dialogRef}
        aria-labelledby="work-preview-title"
        onClose={() => setActiveIndex(null)}
        onKeyDown={(event) => {
          if (shown.length < 2) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        className="m-auto max-h-[94dvh] w-[calc(100%-1.5rem)] max-w-4xl overflow-y-auto rounded-[6px] bg-neutral-950 p-0 text-white backdrop:bg-black/85 sm:w-[calc(100%-3rem)]"
      >
        {active ? (
          <div>
            <div className="relative grid h-[min(62dvh,640px)] place-items-center p-2 sm:p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={active.src} alt={active.alt} className="size-full min-h-0 object-contain" />
              <button type="button" aria-label={t("Close photo")} title={t("Close photo")} onClick={() => dialogRef.current?.close()} className={`absolute right-3 top-3 ${iconButton}`}><X className="h-5 w-5" aria-hidden /></button>
              {shown.length > 1 ? (
                <>
                  <button type="button" aria-label={t("Previous photo")} title={t("Previous photo")} onClick={() => step(-1)} className={`absolute left-2 top-1/2 -translate-y-1/2 ${iconButton}`}><ChevronLeft className="h-5 w-5" aria-hidden /></button>
                  <button type="button" aria-label={t("Next photo")} title={t("Next photo")} onClick={() => step(1)} className={`absolute right-2 top-1/2 -translate-y-1/2 ${iconButton}`}><ChevronRight className="h-5 w-5" aria-hidden /></button>
                </>
              ) : null}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/20 p-4 sm:px-6">
              <div className="min-w-0">
                <h3 id="work-preview-title" className="text-base font-semibold sm:text-lg">{t(active.title)}</h3>
                <dl className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-200">
                  <div><dt className="sr-only">{t("Artist")}</dt><dd><bdi translate="no" className="notranslate">{active.artist}</bdi></dd></div>
                  <div><dt className="sr-only">{t("Style")}</dt><dd>{t(active.style)}</dd></div>
                  <div><dt className="sr-only">{t("Starting price")}</dt><dd>{t(active.price)}</dd></div>
                </dl>
              </div>
              <Link href={active.href} className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[4px] bg-white px-4 text-sm font-semibold text-neutral-950 hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{t("Book similar")} <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
