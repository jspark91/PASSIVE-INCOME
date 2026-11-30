import { Instagram } from "lucide-react";
import { instagramDmUrl } from "@/lib/site";

export function InstagramContactButton() {
  return (
    <a
      href={instagramDmUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Instagram DM"
      title="Instagram DM"
      data-dm-placement="floating"
      className="fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-50 inline-flex size-11 items-center justify-center rounded-[4px] border border-[#171313] bg-[#ff744f] text-[#171313] shadow-soft transition hover:bg-[#ff9578] focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 lg:bottom-6 lg:right-6 lg:size-12"
    >
      <Instagram className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden />
    </a>
  );
}
