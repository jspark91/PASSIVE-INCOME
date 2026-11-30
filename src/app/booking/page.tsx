import type { Metadata } from "next";
import { BookingDmActions } from "./BookingDmActions";
import { getArtists, getFlashDesigns } from "@/lib/data";

export const metadata: Metadata = {
  title: "Book by Instagram DM",
  description: "Message ETHNIC HOUSE Seoul on Instagram to ask about a tattoo or check artist availability."
};

function first(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function BookingPage({ searchParams }: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const selectedDesignId = first(query?.design);
  const [artists, designs] = await Promise.all([
    query?.artist || selectedDesignId ? getArtists() : [],
    selectedDesignId ? getFlashDesigns() : []
  ]);
  const design = designs.find((item) => item.id === selectedDesignId);
  const artistId = first(query?.artist) ?? design?.artist_id;
  const artist = artists.find((item) => item.id === artistId || item.slug === artistId);
  const style = (design?.style ?? first(query?.style))?.replace(/\s+/g, " ").trim().slice(0, 100);
  const context = [
    artist && `Artist: ${artist.name}`,
    design && `Work: ${design.title}`,
    style && `Style: ${style}`
  ].filter(Boolean).join("\n");
  const draft = context ? `Hi ETHNIC HOUSE! I'd like to ask about a tattoo in Seoul.\n\n${context}` : undefined;

  return (
    <section className="bg-[#f5f5f1] text-neutral-950">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-8 sm:py-24">
        <p className="text-sm font-semibold text-neutral-600">ETHNIC HOUSE SEOUL</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-6xl">Book by Instagram DM</h1>
        <p className="mt-3 text-sm leading-6 text-neutral-700 sm:text-base">Send us your tattoo idea and preferred dates.</p>
        {context ? (
          <p className="mt-5 whitespace-pre-line border-l-2 border-neutral-400 pl-3 text-sm leading-6 text-neutral-800">{context}</p>
        ) : null}
        <BookingDmActions draft={draft} />
      </div>
    </section>
  );
}
