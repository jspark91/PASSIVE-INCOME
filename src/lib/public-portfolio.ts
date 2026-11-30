import { getArtistPortfolio } from "./artist-portfolio";
import { formatUsdStartingPrice } from "./format";
import { isIrezumiArtist, isIrezumiDesign } from "./irezumi";
import { formatArtistName } from "./locale";
import type { Artist, FlashDesign } from "@/types/domain";

export type WorkItem = {
  src: string;
  title: string;
  alt: string;
  artist: string;
  artistId: string;
  style: string;
  price: string;
  href: string;
};

export const featuredWork = [
  { src: "/images/artists/yoonseul/yoonseul-08-iris-flower.jpg", position: "57% 53%" },
  { src: "/images/artists/hue/hue-blue-butterfly.webp", position: "50% 48%" },
  { src: "/images/artists/ribero/ribero-01-leopard-realism.jpg", position: "50% 42%" },
  { src: "/images/artists/sero/sero-01-plum-brushwork.jpg", position: "50% 50%" },
  { src: "/images/artists/moss/moss-02-geometric-sleeve.jpg", position: "50% 46%" },
  { src: "/images/artists/mido/mido-02-bird-and-rose.webp", position: "50% 53%" }
] as const;

export const fineLinePattern = /fine[\s-]*line|linework/i;

export function buildPublicPortfolio(artists: readonly Artist[], designs: readonly FlashDesign[]): WorkItem[] {
  const generalArtists = artists.filter((artist) => artist.is_active && !isIrezumiArtist(artist));
  const byId = new Map(generalArtists.map((artist) => [artist.id, artist]));
  const items = new Map<string, WorkItem>();

  for (const design of designs) {
    const artist = byId.get(design.artist_id);
    const src = design.image_url?.trim();
    if (!artist || !src || !design.is_available || isIrezumiDesign(design) || items.has(src)) continue;
    const name = formatArtistName(artist.name);
    const style = design.style ?? "Custom";
    items.set(src, {
      src, title: design.title, alt: `${design.title} by ${name}`, artist: name, artistId: artist.id,
      style: style === "butterfly" && fineLinePattern.test(design.title) ? "fine-line" : style,
      price: formatUsdStartingPrice(design.price_from_krw),
      href: `/booking?design=${encodeURIComponent(design.id)}`
    });
  }

  for (const artist of generalArtists) {
    for (const photo of getArtistPortfolio(artist.slug)) {
      if (items.has(photo.src)) continue;
      const params = new URLSearchParams({ artist: artist.id, style: photo.style });
      items.set(photo.src, {
        ...photo, artist: formatArtistName(artist.name), artistId: artist.id,
        price: formatUsdStartingPrice(artist.starting_price_krw),
        href: `/booking?${params}`
      });
    }
  }

  const featured = featuredWork.flatMap(({ src }) => {
    const item = items.get(src);
    if (!item) return [];
    items.delete(src);
    return [item];
  });
  return [...featured, ...items.values()];
}
