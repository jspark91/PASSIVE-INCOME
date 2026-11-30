import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { ArtistCard } from "@/components/ArtistCard";
import { HeroImageRotator, type HeroImageItem } from "@/components/HeroImageRotator";
import { SocialContactRail } from "@/components/SocialContactRail";
import { WorkGallery, type WorkItem } from "@/components/WorkGallery";
import { getArtistPortfolio } from "@/lib/artist-portfolio";
import { getArtists, getFlashDesigns } from "@/lib/data";
import { formatUsdStartingPrice } from "@/lib/format";
import { isIrezumiArtist, isIrezumiDesign } from "@/lib/irezumi";
import { instagramDmUrl } from "@/lib/site";

const featuredWork = [
  { src: "/images/artists/yoonseul/yoonseul-08-iris-flower.jpg", position: "57% 53%" },
  { src: "/images/artists/hue/hue-blue-butterfly.webp", position: "50% 48%" },
  { src: "/images/artists/ribero/ribero-01-leopard-realism.jpg", position: "50% 42%" },
  { src: "/images/artists/sero/sero-01-plum-brushwork.jpg", position: "50% 50%" },
  { src: "/images/artists/moss/moss-02-geometric-sleeve.jpg", position: "50% 46%" }
];

const styles = [
  { href: "/fine-line-tattoo-seoul", title: "Fine-line", src: featuredWork[0].src },
  { href: "/blackwork-tattoo-seoul", title: "Blackwork", src: featuredWork[4].src },
  { href: "/small-tattoo-seoul", title: "Small tattoos", src: "/images/artists/moss/moss-05-mickey-mini.jpg" },
  { href: "/minimal-tattoo-seoul", title: "Minimal", src: "/images/artists/yoonseul/yoonseul-01-star.jpg" }
];

const guides = [
  { href: "/tattoo-in-seoul", label: "Tattoo in Seoul" },
  { href: "/travel-tattoo-seoul", label: "Travel tattoos" },
  { href: "/english-speaking-tattoo-seoul", label: "English-speaking booking" },
  { href: "/korean-tattoo-artist-seoul", label: "Korean tattoo artists" }
];

const prices = [
  { title: "Lettering", price: "From $60" },
  { title: "Mini tattoo", price: "From $75" },
  { title: "Fine-line", price: "From $90" },
  { title: "Custom", price: "Quote required" }
];

const mapsQuery = "%EC%8B%A0%EB%A6%BC%EC%97%AD%2010-644";
const frame = "mx-auto max-w-[1480px] px-4 sm:px-8 lg:px-12";
const bookingButton = "inline-flex min-h-12 w-fit items-center gap-3 rounded-[4px] bg-white px-5 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";
const sectionLink = "inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold underline decoration-neutral-400 underline-offset-4 hover:decoration-current";

export default async function HomePage() {
  const [artists, designs] = await Promise.all([getArtists(), getFlashDesigns()]);
  const homeArtists = artists.filter((artist) => !isIrezumiArtist(artist));
  const artistById = new Map(homeArtists.map((artist) => [artist.id, artist]));
  const work: WorkItem[] = [];

  for (const design of designs) {
    const artist = artistById.get(design.artist_id);
    if (!artist || !design.image_url?.trim() || isIrezumiDesign(design)) continue;

    work.push({
      src: design.image_url,
      title: design.title,
      alt: `${design.title} by ${artist.name}`,
      artist: artist.name,
      style: design.style ?? "Custom",
      price: formatUsdStartingPrice(design.price_from_krw),
      href: `/booking?design=${encodeURIComponent(design.id)}`
    });
  }

  for (const artist of homeArtists) {
    for (const photo of getArtistPortfolio(artist.slug)) {
      work.push({
        src: photo.src,
        title: photo.title,
        alt: photo.alt,
        artist: artist.name,
        style: photo.style,
        price: formatUsdStartingPrice(artist.starting_price_krw),
        href: `/booking?artist=${encodeURIComponent(artist.id)}`
      });
    }
  }

  const byPhoto = new Map(work.map((item) => [item.src, item]));
  const featuredPhotos = new Set(featuredWork.map(({ src }) => src));
  const highlights = featuredWork.flatMap(({ src }) => {
    const item = byPhoto.get(src);
    return item ? [item] : [];
  });
  const gallery = [...highlights, ...Array.from(byPhoto.values()).filter(({ src }) => !featuredPhotos.has(src))];
  const heroImages: HeroImageItem[] = [];
  const creditedArtists = new Set<string>();
  for (const { src, alt, title, artist } of gallery) {
    if (creditedArtists.has(artist)) continue;
    creditedArtists.add(artist);
    heroImages.push({ src, alt, title, artist, position: featuredWork.find((item) => item.src === src)?.position });
    if (heroImages.length === featuredWork.length) break;
  }

  return (
    <div className="bg-[#f5f5f1] text-neutral-950">
      <HeroImageRotator images={heroImages}>
        <div className={`relative z-10 flex min-h-[min(645px,72svh)] items-end pb-24 pt-20 sm:pb-28 ${frame}`}>
          <div>
            <p className="mb-3 text-sm font-medium text-white/90">Tattoo studio in Sillim, Seoul</p>
            <h1 className="text-[40px] font-semibold leading-[0.96] text-white min-[390px]:text-5xl sm:text-6xl lg:text-8xl">
              <span className="block">ETHNIC HOUSE</span>
              <span className="block">SEOUL</span>
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8">
              <a href={instagramDmUrl} target="_blank" rel="noreferrer" className={bookingButton}>
                Book by DM <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
              <Link href="#work" className="inline-flex min-h-12 items-center gap-2 rounded-[4px] border border-white/75 bg-black/35 px-4 text-sm font-semibold text-white transition hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                View Work <ArrowDown className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
        <SocialContactRail />
      </HeroImageRotator>

      <section id="work" aria-labelledby="work-title" className={`scroll-mt-20 py-8 sm:py-12 lg:py-16 ${frame}`}>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-x-5 gap-y-2 sm:mb-6">
          <h2 id="work-title" className="text-3xl font-semibold sm:text-5xl">Selected Work</h2>
          <Link href="/irezumi" className={sectionLink}>Irezumi <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
        </div>
        <WorkGallery items={gallery} />
      </section>

      <section id="artists" aria-labelledby="artists-title" className="scroll-mt-20 bg-[#191b19] text-white">
        <div className={`py-10 sm:py-14 lg:py-20 ${frame}`}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8">
            <h2 id="artists-title" className="text-3xl font-semibold sm:text-5xl">The Artists</h2>
            <Link href="/artists" className={sectionLink}>All artists <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-6">
            {homeArtists.map((artist) => <ArtistCard key={artist.id} artist={artist} compact />)}
          </div>
        </div>
      </section>

      <section aria-labelledby="styles-title" className={`py-10 sm:py-14 lg:py-20 ${frame}`}>
        <h2 id="styles-title" className="mb-6 text-3xl font-semibold sm:mb-8 sm:text-5xl">Explore Styles</h2>
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 lg:grid-cols-4">
          {styles.map(({ href, title, src }) => (
            <Link key={href} href={href} className="group min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              <div className="aspect-[5/4] overflow-hidden bg-neutral-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
              </div>
              <div className="mt-2 flex items-start justify-between gap-2 text-sm font-semibold sm:text-base">
                <span>{title}</span><ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-neutral-300 pt-4 text-sm text-neutral-700">
          {guides.map(({ href, label }) => <Link key={href} href={href} className="underline decoration-neutral-400 underline-offset-4 hover:decoration-current">{label}</Link>)}
        </div>
      </section>

      <section id="prices" aria-labelledby="prices-title" className="scroll-mt-20 border-y border-neutral-200 bg-white">
        <div className={`grid gap-5 py-9 sm:py-12 lg:grid-cols-[1fr_1.5fr] ${frame}`}>
          <div>
            <h2 id="prices-title" className="text-3xl font-semibold sm:text-4xl">Starting Prices</h2>
            <Link href="/tattoo-price-seoul" className={`mt-3 ${sectionLink}`}>Price guide <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <div>
            <dl className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4">
              {prices.map(({ title, price }) => (
                <div key={title} className="border-t border-neutral-300 pt-3">
                  <dt className="text-sm text-neutral-700">{title}</dt>
                  <dd className="mt-1 text-sm font-semibold">{price}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs leading-5 text-neutral-600">Final quotes depend on the artist, size, placement and detail.</p>
          </div>
        </div>
      </section>

      <section id="location" aria-labelledby="location-title" className={`grid scroll-mt-20 gap-5 py-9 sm:py-12 lg:grid-cols-[1fr_1.5fr] lg:items-center ${frame}`}>
        <div>
          <h2 id="location-title" className="text-3xl font-semibold sm:text-4xl">Visit the Studio</h2>
          <p className="my-3 flex items-center gap-2 text-sm text-neutral-700"><MapPin className="h-4 w-4 shrink-0" aria-hidden /> Sillim Station 10-644, Seoul</p>
          <Link href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`} target="_blank" rel="noreferrer" className={sectionLink}>
            Open Google Maps <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <iframe title="ETHNIC HOUSE Seoul map" src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-52 w-full border-0 bg-neutral-200 sm:h-72" />
      </section>

      <section className="bg-[#191b19] text-white">
        <div className={`flex flex-wrap items-center justify-between gap-5 py-10 sm:py-14 ${frame}`}>
          <div>
            <h2 className="text-3xl font-semibold sm:text-5xl">Book your Seoul tattoo</h2>
            <p className="mt-2 text-sm text-neutral-300">English booking support. By appointment only.</p>
          </div>
          <a href={instagramDmUrl} target="_blank" rel="noreferrer" className={bookingButton}>Instagram DM <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
        </div>
      </section>
    </div>
  );
}
