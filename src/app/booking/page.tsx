import type { Metadata } from "next";
import { BookingDmActions } from "./BookingDmActions";
import { getArtists, getFlashDesigns } from "@/lib/data";
import { brandName, formatArtistName } from "@/lib/locale";
import { translate } from "@/lib/messages";
import { getRequestLocale } from "@/lib/request-locale";

export const metadata: Metadata = {
  title: "Book by Instagram DM",
  description: "Message Ethnic House Seoul on Instagram to ask about a tattoo or check artist availability."
};

function first(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function BookingPage({ searchParams }: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const selectedDesignId = first(query?.design);
  const [artists, designs, locale] = await Promise.all([
    query?.artist || selectedDesignId ? getArtists() : [],
    selectedDesignId ? getFlashDesigns() : [],
    getRequestLocale()
  ]);
  const t = (text: string) => translate(locale, text);
  const design = designs.find((item) => item.id === selectedDesignId);
  const artistId = first(query?.artist) ?? design?.artist_id;
  const artist = artists.find((item) => item.id === artistId || item.slug === artistId);
  const style = (design?.style ?? first(query?.style))?.replace(/\s+/g, " ").trim().slice(0, 100);
  const context = [
    artist ? { label: "Artist", value: formatArtistName(artist.name), name: true } : null,
    design ? { label: "Work", value: design.title, name: false } : null,
    style ? { label: "Style", value: style, name: false } : null
  ].flatMap((row) => row ? [row] : []);
  const draft = context.length
    ? `Hi ${brandName}! I'd like to ask about a tattoo in Seoul.\n\n${context.map(({ label, value }) => `${label}: ${value}`).join("\n")}`
    : undefined;

  return (
    <section className="bg-[#f5f5f1] text-neutral-950">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-8 sm:py-24">
        <p translate="no" className="notranslate text-sm font-semibold text-neutral-600">{brandName}</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-6xl">{t("Book by Instagram DM")}</h1>
        <p className="mt-3 text-sm leading-6 text-neutral-700 sm:text-base">{t("Send us your tattoo idea and preferred dates.")}</p>
        {context.length ? (
          <dl className="mt-5 border-l-2 border-neutral-400 pl-3 text-sm leading-6 text-neutral-800">
            {context.map(({ label, value, name }) => (
              <div key={label} className="flex flex-wrap gap-x-2">
                <dt>{`${t(label)}:`}</dt>
                <dd translate={name ? "no" : undefined} className={name ? "notranslate" : undefined}>{name ? value : t(value)}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <BookingDmActions draft={draft} locale={locale} />
      </div>
    </section>
  );
}
