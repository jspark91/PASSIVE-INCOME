import { ArtistCard } from "@/components/ArtistCard";
import { getArtists } from "@/lib/data";
import { translate } from "@/lib/messages";
import { getRequestLocale } from "@/lib/request-locale";

export default async function ArtistsPage() {
  const [artists, locale] = await Promise.all([getArtists(), getRequestLocale()]);
  const t = (text: string) => translate(locale, text);

  return (
    <section className="mx-auto max-w-7xl overflow-hidden px-4 py-14 sm:px-6 lg:py-20">
      <h1 className="mt-4 max-w-[22rem] text-4xl font-semibold leading-tight text-ink-900 sm:max-w-4xl sm:text-7xl">
        {t("Selected Artists")}
      </h1>
      <p className="mt-6 max-w-[22rem] leading-7 text-ink-700 sm:max-w-2xl">
        {t("View work, choose a style, and book the artist.")}
      </p>
      <div className="mt-10 grid min-w-0 gap-6 md:grid-cols-4">
        {artists.map((artist) => (
          <ArtistCard key={artist.id} artist={artist} locale={locale} />
        ))}
      </div>
    </section>
  );
}
