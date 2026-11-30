import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { getArtistPortfolio } from "@/lib/artist-portfolio";
import { formatUsdStartingPrice } from "@/lib/format";
import type { Artist } from "@/types/domain";

const coverImages: Record<string, string> = {
  yoonseul: "/images/artists/yoonseul/yoonseul-03-moon-whale.jpg",
  moss: "/images/artists/moss/moss-02-geometric-sleeve.jpg",
  seowoo: "/images/artists/seowoo/seowoo-01-full-sleeve-collage.jpg",
  sero: "/images/artists/sero/sero-01-plum-brushwork.jpg",
  hada: "/images/artists/hada/hada-01-samurai-backpiece.jpg",
  woora: "/images/artists/woora/woora-02-dragon-sleeve.jpg",
  ribero: "/images/artists/ribero/ribero-01-leopard-realism.jpg"
};

export function ArtistCard({ artist, compact = false }: { artist: Artist; compact?: boolean }) {
  const portfolioCover = getArtistPortfolio(artist.slug)[0];
  const coverImage = portfolioCover?.src ?? coverImages[artist.slug];
  const styleLine = artist.styles.slice(0, 3).join(" / ");

  if (compact) {
    return (
      <Link href={`/artists/${artist.slug}`} className="group block min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        <div className="grid aspect-[4/5] place-items-center overflow-hidden bg-neutral-800 text-4xl font-semibold text-white">
          {coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={coverImage} alt={portfolioCover?.alt ?? `Tattoo by ${artist.name}`} loading="lazy" decoding="async" className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
          ) : artist.name.slice(0, 1)}
        </div>
        <div className="mt-2 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="break-words text-sm font-semibold sm:text-base">{artist.name}</h3>
            <p className="mt-0.5 text-xs capitalize text-neutral-300">{artist.styles.slice(0, 2).join(" / ")}</p>
          </div>
          <ArrowRight className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        </div>
      </Link>
    );
  }

  return (
    <article className="flex h-full min-w-0 w-full max-w-[calc(100vw-2rem)] flex-col overflow-hidden border border-ink-100 bg-white md:max-w-none">
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-ink-900 text-4xl font-semibold text-white">
        {coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={coverImage}
            alt={portfolioCover?.alt ?? `${artist.name} portfolio preview`}
            className="h-full w-full object-cover transition duration-500 hover:scale-105"
          />
        ) : (
          artist.name.slice(0, 1)
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-5">
        <h3 className="mt-3 break-words text-2xl font-semibold text-ink-900">{artist.name}</h3>
        <p className="mt-2 min-h-10 break-words text-sm text-ink-700">{styleLine}</p>
        <p className="mt-4 text-sm font-semibold text-moss-700">
          {formatUsdStartingPrice(artist.starting_price_krw)}
        </p>
        <div className="mt-auto grid gap-2 pt-5">
          <Link
            href={`/artists/${artist.slug}`}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-900"
          >
            View Work
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={`/booking?artist=${encodeURIComponent(artist.id)}`}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-ink-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Book This Artist
            <CalendarCheck className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
