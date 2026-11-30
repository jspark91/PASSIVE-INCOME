import Link from "next/link";
import { Clock } from "lucide-react";
import { formatUsdStartingPrice } from "@/lib/format";
import type { SiteLocale } from "@/lib/locale";
import { translate } from "@/lib/messages";
import type { FlashDesign } from "@/types/domain";

export function DesignCard({ design, locale = "en" }: { design: FlashDesign; locale?: SiteLocale }) {
  const t = (text: string) => translate(locale, text);
  return (
    <article className="flex h-full min-w-0 w-full max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-md border border-ink-100 bg-white sm:max-w-none">
      <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-ink-900 text-center text-sm text-ink-100">
        {design.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={design.image_url} alt={design.title} className="h-full w-full object-cover" />
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(235,224,214,0.16),transparent_32%),linear-gradient(145deg,#3a2b22,#17110e)]" />
            <span className="relative px-6 text-xs uppercase tracking-[0.2em]">
              {t("Portfolio image pending")}
            </span>
          </>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-5">
        <h3 className="break-words font-semibold text-ink-900">{t(design.title)}</h3>
        <p className="mt-1 break-words text-sm text-ink-700">
          {t(design.style ?? "Custom")} / {t(design.size_hint ?? "size TBD")}
        </p>
        <p className="mt-3 text-sm font-medium text-ink-900">
          {t(formatUsdStartingPrice(design.price_from_krw))}
        </p>
        {design.duration_minutes ? (
          <p className="mt-2 flex items-center gap-2 text-xs text-ink-700">
            <Clock className="h-3.5 w-3.5" />
            {translate(locale, "About {count} min", { count: design.duration_minutes })}
          </p>
        ) : null}
        <Link
          href={`/booking?design=${encodeURIComponent(design.id)}`}
          className="mt-auto inline-flex max-w-full justify-center rounded-md bg-ink-900 px-4 py-2 text-sm font-semibold text-white"
        >
          {t("Request this style")}
        </Link>
      </div>
    </article>
  );
}
