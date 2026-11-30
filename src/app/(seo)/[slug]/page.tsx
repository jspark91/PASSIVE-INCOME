import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoLandingPage } from "@/components/SeoLandingPage";
import { TattooLandingPage } from "@/components/TattooLandingPage";
import { getArtists, getFlashDesigns } from "@/lib/data";
import { brandName } from "@/lib/locale";
import { buildPublicPortfolio, fineLinePattern } from "@/lib/public-portfolio";
import { getRequestLocale } from "@/lib/request-locale";
import { getSeoPageBySlug, seoPages } from "@/lib/seo-pages";

type SeoPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return seoPages.map((page) => ({
    slug: page.slug
  }));
}

export async function generateMetadata({ params }: SeoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoPageBySlug(slug);

  if (!page) {
    return {
      title: brandName
    };
  }

  const image = slug === "fine-line-tattoo-seoul"
    ? "/images/artists/yoonseul/yoonseul-08-iris-flower.jpg"
    : "/images/artists/yoonseul/yoonseul-03-moon-whale.jpg";

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: `/${page.slug}`
    },
    openGraph: {
      title: page.title,
      description: page.description,
      type: "website",
      images: [image]
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [image]
    }
  };
}

export default async function DynamicSeoLandingPage({ params }: SeoPageProps) {
  const { slug } = await params;
  const page = getSeoPageBySlug(slug);

  if (!page) {
    notFound();
  }

  const [artists, designs] = await Promise.all([getArtists(), getFlashDesigns()]);

  if (slug === "fine-line-tattoo-seoul") {
    const locale = await getRequestLocale();
    const items = buildPublicPortfolio(artists, designs).filter(({ style }) => fineLinePattern.test(style));
    return <TattooLandingPage title={page.h1} items={items} artists={artists} locale={locale} style="Fine-line" />;
  }

  return <SeoLandingPage page={page} artists={artists} designs={designs} />;
}
