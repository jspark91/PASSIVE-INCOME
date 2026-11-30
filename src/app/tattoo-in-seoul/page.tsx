import type { Metadata } from "next";
import { TattooLandingPage } from "@/components/TattooLandingPage";
import { getArtists, getFlashDesigns } from "@/lib/data";
import { buildPublicPortfolio } from "@/lib/public-portfolio";
import { getRequestLocale } from "@/lib/request-locale";

export const metadata: Metadata = {
  title: "Tattoo in Seoul for Foreigners",
  description:
    "English-friendly tattoo booking support at ETHNIC HOUSE in Sillim, Seoul. Fine-line, blackwork, realism, oriental brushwork, and custom tattoo requests.",
  alternates: {
    canonical: "/tattoo-in-seoul"
  }
};

export default async function TattooInSeoulPage() {
  const [artists, designs, locale] = await Promise.all([getArtists(), getFlashDesigns(), getRequestLocale()]);

  return (
    <TattooLandingPage title="Tattoo in Seoul" items={buildPublicPortfolio(artists, designs)} artists={artists} locale={locale} />
  );
}
