"use client";

import Link from "next/link";
import { Globe } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { brandName, isSiteLocale, localeCookie, localeOptions, type SiteLocale } from "@/lib/locale";
import { translate } from "@/lib/messages";
import { instagramDmUrl } from "@/lib/site";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/irezumi", label: "Irezumi" },
  { href: "/artists", label: "Artists" },
  { href: "/#prices", label: "Prices" },
  { href: "/faq", label: "FAQ" }
];

export function Header({ locale }: { locale: SiteLocale }) {
  const router = useRouter();
  const pathname = usePathname();
  const t = (text: string) => translate(locale, text);
  const isHome = pathname === "/";
  const directDm = isHome || pathname === "/tattoo-in-seoul" || pathname === "/fine-line-tattoo-seoul";
  const bookingHref = directDm ? instagramDmUrl : "/booking";
  const bookingTarget = directDm ? { target: "_blank", rel: "noreferrer" } : {};
  const showMobileBookingCta = !pathname?.startsWith("/booking") && !pathname?.startsWith("/admin");

  function changeLanguage(value: string) {
    if (!isSiteLocale(value)) return;
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${localeCookie}=${value}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    router.refresh();
  }

  return (
    <>
      <header className={`sticky top-0 z-40 border-b backdrop-blur ${isHome ? "border-neutral-300 bg-neutral-100/95" : "border-ink-100 bg-white/95"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <Link href="/" translate="no" className="notranslate min-w-0 text-[17px] font-black leading-tight text-ink-900 sm:text-2xl">
            {brandName}
          </Link>
          <nav className="hidden items-center gap-5 text-sm font-medium text-ink-700 lg:flex">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-ink-900">
                {t(item.label)}
              </Link>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <Link href={bookingHref} {...bookingTarget} data-dm-placement="header" className="hidden shrink-0 rounded-[4px] border border-[#171313] bg-[#ff744f] px-3 py-2 text-sm font-bold text-[#171313] hover:bg-[#ff9578] lg:inline-flex">
              {t(directDm ? "Book by DM" : "Book")}
            </Link>
            <div className="relative flex w-[114px] items-center sm:w-[140px]">
              <Globe aria-hidden className="pointer-events-none absolute start-2 h-4 w-4 text-ink-700" />
              <select aria-label={t("Language")} value={locale} onChange={(event) => changeLanguage(event.target.value)} className="min-h-10 w-full rounded-[4px] border border-ink-300 bg-white ps-7 pe-1 !text-xs text-ink-900 focus-visible:outline focus-visible:outline-2">
                {localeOptions.map(({ value, label }) => <option key={value} value={value} lang={value} dir="auto" translate="no">{label}</option>)}
              </select>
            </div>
          </div>
        </div>
      </header>
      {showMobileBookingCta ? (
        <Link href={bookingHref} {...bookingTarget} data-dm-placement="mobile_bar" className="fixed bottom-4 left-4 right-4 z-50 inline-flex items-center justify-center rounded-[4px] border border-[#171313] bg-[#ff744f] px-5 py-3 text-center text-sm font-bold text-[#171313] shadow-soft lg:hidden">
          {t(directDm ? "Book by DM" : "Book a Tattoo")}
        </Link>
      ) : null}
    </>
  );
}
