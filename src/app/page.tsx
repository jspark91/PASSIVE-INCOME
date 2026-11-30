import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { ArtistCard } from "@/components/ArtistCard";
import { HeroImageRotator, type HeroImageItem } from "@/components/HeroImageRotator";
import { InstagramContactButton } from "@/components/InstagramContactButton";
import { WorkGallery } from "@/components/WorkGallery";
import { getArtists, getFlashDesigns } from "@/lib/data";
import { isIrezumiArtist } from "@/lib/irezumi";
import { instagramDmUrl } from "@/lib/site";
import { brandName } from "@/lib/locale";
import { translate } from "@/lib/messages";
import { getRequestLocale } from "@/lib/request-locale";
import { buildPublicPortfolio, featuredWork } from "@/lib/public-portfolio";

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
  { title: "Fine-line", price: "Quote required" },
  { title: "Custom", price: "Quote required" }
];

const mapsQuery = "%EC%8B%A0%EB%A6%BC%EC%97%AD%2010-644";
const frame = "mx-auto max-w-[1480px] px-4 sm:px-8 lg:px-12";
const bookingButton = "inline-flex min-h-12 w-fit items-center gap-3 rounded-[4px] bg-[#ff744f] px-5 text-sm font-bold text-neutral-950 transition hover:bg-[#ff9578] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";
const sectionLink = "inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold underline decoration-neutral-400 underline-offset-4 hover:decoration-current";

export default async function HomePage() {
  const [artists, designs, locale] = await Promise.all([getArtists(), getFlashDesigns(), getRequestLocale()]);
  const t = (text: string) => translate(locale, text);
  const homeArtists = artists.filter((artist) => !isIrezumiArtist(artist));
  const gallery = buildPublicPortfolio(homeArtists, designs);
  const heroImages: HeroImageItem[] = [];
  const creditedArtists = new Set<string>();
  for (const { src, alt, title, artist, artistId } of gallery) {
    if (creditedArtists.has(artistId)) continue;
    creditedArtists.add(artistId);
    heroImages.push({ src, alt, title, artist, position: featuredWork.find((item) => item.src === src)?.position });
    if (heroImages.length === featuredWork.length) break;
  }

  return (
    <div className="bg-neutral-100 text-neutral-950">
      <HeroImageRotator images={heroImages} locale={locale}>
        <div className={`relative z-10 flex min-h-[min(650px,70svh)] flex-col justify-end pb-24 pt-16 sm:pb-28 lg:min-h-[min(700px,73svh)] lg:items-center lg:justify-between lg:pt-12 ${frame}`}>
            <div className="max-w-full lg:text-center">
              <p className="mb-4 w-fit border-s-2 border-white/70 ps-3 text-sm font-semibold text-white lg:mx-auto lg:border-0 lg:ps-0">{t("Tattoo studio in Sillim, Seoul")}</p>
              <h1 translate="no" className="notranslate editorial-display text-[46px] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] min-[390px]:text-[56px] sm:text-[74px] lg:text-[88px] xl:text-[112px]">
                <span className="block lg:inline">Ethnic House</span>{" "}
                <span className="block lg:inline">Seoul</span>
              </h1>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 lg:justify-center">
              <a href={instagramDmUrl} target="_blank" rel="noreferrer" data-dm-placement="home_hero" className={bookingButton}>
                {t("Book by DM")} <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
              <Link href="#work" className="inline-flex min-h-12 items-center gap-2 rounded-[4px] border border-white/75 bg-black/45 px-4 text-sm font-bold text-white transition hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                {t("View Work")} <ArrowDown className="h-4 w-4" aria-hidden />
              </Link>
            </div>
        </div>
      </HeroImageRotator>
      <InstagramContactButton />

      <section id="work" aria-labelledby="work-title" className={`scroll-mt-20 py-9 sm:py-12 lg:py-16 ${frame}`}>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-x-5 gap-y-3 border-b border-neutral-300 pb-4 sm:mb-7 sm:pb-5 lg:grid lg:grid-cols-[1fr_minmax(0,2fr)_1fr]">
          <h2 id="work-title" className="editorial-display break-words text-[40px] sm:text-[62px] lg:col-start-2 lg:text-center">{t("Selected Work")}</h2>
          <Link href="/irezumi" className={`${sectionLink} lg:justify-self-end`}>{t("Irezumi")} <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
        </div>
        <WorkGallery items={gallery} locale={locale} />
      </section>

      <section id="artists" aria-labelledby="artists-title" className="scroll-mt-20 bg-neutral-900 text-white">
        <div className={`py-10 sm:py-14 lg:py-20 ${frame}`}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8">
            <h2 id="artists-title" className="editorial-display break-words text-[38px] sm:text-[58px]">{t("The Artists")}</h2>
            <Link href="/artists" className={sectionLink}>{t("All artists")} <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 xl:grid-cols-7">
            {homeArtists.map((artist) => <ArtistCard key={artist.id} artist={artist} locale={locale} compact />)}
          </div>
        </div>
      </section>

      <section aria-labelledby="styles-title" className={`py-10 sm:py-14 lg:py-20 ${frame}`}>
        <h2 id="styles-title" className="editorial-display mb-6 break-words text-[38px] sm:mb-8 sm:text-[58px]">{t("Explore Styles")}</h2>
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 lg:grid-cols-4">
          {styles.map(({ href, title, src }) => (
            <Link key={href} href={href} className="group min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              <div className="aspect-[5/4] overflow-hidden bg-neutral-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
              </div>
              <div className="mt-2 flex items-start justify-between gap-2 text-sm font-semibold sm:text-base">
                <span>{t(title)}</span><ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-neutral-300 pt-4 text-sm text-neutral-700">
          {guides.map(({ href, label }) => <Link key={href} href={href} className="underline decoration-neutral-400 underline-offset-4 hover:decoration-current">{t(label)}</Link>)}
        </div>
      </section>

      <section id="prices" aria-labelledby="prices-title" className="scroll-mt-20 border-y border-neutral-300 bg-[#e8eaec]">
        <div className={`grid gap-5 py-9 sm:py-12 lg:grid-cols-[1fr_1.5fr] ${frame}`}>
          <div>
            <h2 id="prices-title" className="editorial-display break-words text-[36px] sm:text-5xl">{t("Starting Prices")}</h2>
            <Link href="/tattoo-price-seoul" className={`mt-3 ${sectionLink}`}>{t("Price guide")} <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <div>
            <dl className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4">
              {prices.map(({ title, price }) => (
                <div key={title} className="border-t border-neutral-300 pt-3">
                  <dt className="text-sm text-neutral-700">{t(title)}</dt>
                  <dd className="mt-1 text-sm font-semibold">{t(price)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs leading-5 text-neutral-600">{t("Final quotes depend on the artist, size, placement and detail.")}</p>
          </div>
        </div>
      </section>

      <section id="location" aria-labelledby="location-title" className={`grid scroll-mt-20 gap-5 py-9 sm:py-12 lg:grid-cols-[1fr_1.5fr] lg:items-center ${frame}`}>
        <div>
          <h2 id="location-title" className="editorial-display break-words text-[36px] sm:text-5xl">{t("Visit the Studio")}</h2>
          <p className="my-3 flex items-center gap-2 text-sm text-neutral-700"><MapPin className="h-4 w-4 shrink-0" aria-hidden /> {t("Sillim Station 10-644, Seoul")}</p>
          <Link href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`} target="_blank" rel="noreferrer" className={sectionLink}>
            {t("Open Google Maps")} <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <iframe title={`${brandName} Google Maps`} src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-52 w-full border-0 bg-neutral-200 sm:h-72" />
      </section>

      <section className="bg-neutral-900 text-white">
        <div className={`flex flex-wrap items-end justify-between gap-6 py-11 sm:py-16 ${frame}`}>
          <div>
            <h2 className="editorial-display max-w-[20ch] break-words text-[42px] sm:text-[62px]">{t("Book your Seoul tattoo")}</h2>
            <p className="mt-4 text-sm font-semibold text-neutral-300">{t("English booking support. By appointment only.")}</p>
          </div>
          <a href={instagramDmUrl} target="_blank" rel="noreferrer" data-dm-placement="home_bottom" className={bookingButton}>{t("Open Instagram DM")} <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden /></a>
        </div>
      </section>
    </div>
  );
}
