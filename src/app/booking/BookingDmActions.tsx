"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, Instagram } from "lucide-react";
import { instagramDmUrl, instagramProfileUrl } from "@/lib/site";
import type { SiteLocale } from "@/lib/locale";
import { translate } from "@/lib/messages";

export function BookingDmActions({ draft, locale }: { draft?: string; locale: SiteLocale }) {
  const t = (text: string) => translate(locale, text);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">("idle");

  async function copyInquiry() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft);
      setCopyState("copied");
    } catch {
      setCopyState("manual");
    }
  }

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-3">
        <a href={instagramDmUrl} target="_blank" rel="noreferrer" data-dm-placement="booking" onClick={draft ? copyInquiry : undefined} className="inline-flex min-h-12 items-center gap-2 rounded-[4px] bg-neutral-950 px-4 text-sm font-semibold text-white hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
          <Instagram className="h-4 w-4" aria-hidden /> {t("Open Instagram DM")} <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
        {draft ? (
          <button type="button" onClick={copyInquiry} className="inline-flex min-h-12 items-center gap-2 rounded-[4px] border border-neutral-400 px-4 text-sm font-semibold hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
            <Copy className="h-4 w-4" aria-hidden /> {t("Copy inquiry")}
          </button>
        ) : null}
      </div>
      <p role="status" className={copyState === "idle" ? "sr-only" : "mt-3 text-sm text-neutral-700"}>
        {copyState === "copied" ? t("Inquiry copied. Paste it in Instagram.") : copyState === "manual" ? t("Copy the message below and paste it in Instagram.") : ""}
      </p>
      {copyState === "manual" && draft ? (
        <textarea readOnly dir="ltr" aria-label={t("Instagram inquiry")} value={draft} rows={5} className="mt-3 w-full border border-neutral-300 bg-white p-3 text-sm" onFocus={(event) => event.currentTarget.select()} />
      ) : null}
      <a translate="no" href={instagramProfileUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm text-neutral-700 underline decoration-neutral-400 underline-offset-4">@ETHNIC_HOUSE_SILLIM</a>
    </div>
  );
}
