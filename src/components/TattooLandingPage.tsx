import Link from "next/link";
import { ArrowDown, ArrowUpRight, Instagram } from "lucide-react";
import { ArtistCard } from "@/components/ArtistCard";
import { InstagramContactButton } from "@/components/InstagramContactButton";
import { WorkGallery } from "@/components/WorkGallery";
import { brandName, type SiteLocale } from "@/lib/locale";
import { translate } from "@/lib/messages";
import type { WorkItem } from "@/lib/public-portfolio";
import { instagramDmUrl } from "@/lib/site";
import type { Artist } from "@/types/domain";

const dmClass = "inline-flex min-h-12 w-fit items-center gap-2 rounded-[4px] bg-[#ff744f] px-4 py-2 text-sm font-bold text-neutral-950 hover:bg-[#ff9578] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const frame = "mx-auto max-w-7xl px-4 sm:px-8";

export function TattooLandingPage({ title, items, artists, locale, style }: {
  title: string;
  items: WorkItem[];
  artists: Artist[];
  locale: SiteLocale;
  style?: string;
}) {
  const t = (text: string) => translate(locale, text);
  const cover = items[0];
  const byId = new Map(artists.map((artist) => [artist.id, artist]));
  const artistIds = new Set(items.map((item) => item.artistId));
  const galleryArtists = Array.from(artistIds).flatMap((id) => {
    const artist = byId.get(id);
    return artist ? [artist] : [];
  });

  return (
    <div className="bg-neutral-100 text-neutral-950">
      <section className="relative isolate bg-neutral-950 text-white">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover.src} alt={cover.alt} fetchPriority="high" className="absolute inset-0 size-full object-cover object-center" />
        ) : null}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/30" />
        <div className={`relative flex min-h-[min(500px,62svh)] flex-col justify-end py-10 sm:py-14 ${frame}`}>
          <p translate="no" className="notranslate mb-3 text-sm font-bold">{brandName}</p>
          <h1 className="editorial-display max-w-3xl break-words text-[40px] sm:text-6xl lg:text-7xl">{t(title)}</h1>
          <p className="mt-3 max-w-xl text-sm text-neutral-100 sm:text-base">{t("English booking support. By appointment only.")}</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <a href={instagramDmUrl} target="_blank" rel="noreferrer" data-dm-placement="landing_hero" className={dmClass}>
              <Instagram className="size-4 shrink-0" aria-hidden /> {t("Open Instagram DM")}
            </a>
            {cover ? (
              <Link href="#gallery" className="inline-flex min-h-12 items-center gap-2 rounded-[4px] border border-white/80 bg-black/40 px-4 py-2 text-sm font-bold hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                {t("View Work")} <ArrowDown className="size-4 shrink-0" aria-hidden />
              </Link>
            ) : null}
          </div>
        </div>
      </section>
      <InstagramContactButton />

      <section id="gallery" aria-labelledby="landing-work-title" className={`scroll-mt-24 py-9 sm:py-14 ${frame}`}>
        <h2 id="landing-work-title" className="editorial-display mb-5 text-3xl sm:text-5xl">{t("Selected Work")}</h2>
        <WorkGallery items={items} locale={locale} showStyleFilters={!style} />
      </section>

      {galleryArtists.length > 0 ? (
        <section aria-labelledby="landing-artists-title" className="bg-neutral-900 text-white">
          <div className={`py-10 sm:py-14 ${frame}`}>
            <h2 id="landing-artists-title" className="editorial-display mb-6 text-3xl sm:text-5xl">{t("The Artists")}</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
              {galleryArtists.map((artist) => <ArtistCard key={artist.id} artist={artist} compact locale={locale} />)}
            </div>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="landing-price-title" className="border-y border-neutral-300 bg-[#e8eaec]">
        <div className={`grid gap-5 py-10 sm:grid-cols-[1fr_1.5fr] sm:py-12 ${frame}`}>
          <h2 id="landing-price-title" className="editorial-display text-3xl sm:text-4xl">{t("Price guide")}</h2>
          <div>
            {items.every(({ price }) => price === "Quote required") ? (
              <p className="font-bold">{t("Quote required")}</p>
            ) : null}
            <p className="mt-1 text-sm leading-6 text-neutral-700">{t("Final quotes depend on the artist, size, placement and detail.")}</p>
            <p className="mt-2 text-sm leading-6 text-neutral-700">{t("Send us your tattoo idea and preferred dates.")}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="landing-book-title" className="bg-neutral-900 text-white">
        <div className={`flex flex-wrap items-center justify-between gap-6 py-10 sm:py-14 ${frame}`}>
          <div>
            <h2 id="landing-book-title" className="editorial-display text-3xl sm:text-5xl">{t("Book your Seoul tattoo")}</h2>
            <p className="mt-3 text-sm text-neutral-300">{t("Sillim, Seoul")}</p>
          </div>
          <a href={instagramDmUrl} target="_blank" rel="noreferrer" data-dm-placement="landing_bottom" className={dmClass}>
            {t("Open Instagram DM")} <ArrowUpRight className="size-4 shrink-0" aria-hidden />
          </a>
        </div>
      </section>
    </div>
  );
}
