"use client";

import { useEffect } from "react";
import { instagramDmUrl } from "@/lib/site";

const placements = new Set(["header", "mobile_bar", "home_hero", "home_bottom", "floating", "landing_hero", "landing_bottom", "booking", "footer"]);

export function InstagramDmTracking() {
  useEffect(() => {
    function trackClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      if (!link || link.href !== instagramDmUrl) return;
      const placement = link.dataset.dmPlacement;
      const track = (window as Window & {
        gtag?: (command: "event", name: string, params: Record<string, string>) => void;
      }).gtag;

      if (typeof track === "function") {
        track("event", "instagram_dm_click", {
          page_location: window.location.origin + window.location.pathname,
          dm_placement: placement && placements.has(placement) ? placement : "other"
        });
      }
    }

    document.addEventListener("click", trackClick);
    return () => document.removeEventListener("click", trackClick);
  }, []);

  return null;
}
