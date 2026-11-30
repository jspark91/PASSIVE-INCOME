import { brandName, type SiteLocale } from "@/lib/locale";
import { translate } from "@/lib/messages";
import { instagramDmUrl } from "@/lib/site";

export function Footer({ locale }: { locale: SiteLocale }) {
  const t = (text: string) => translate(locale, text);

  return (
    <footer className="bg-ink-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 pb-24 text-sm sm:grid-cols-2 sm:px-6 lg:grid-cols-5 lg:pb-12">
        <div className="sm:col-span-2">
          <p translate="no" className="notranslate text-xl font-semibold">{brandName}</p>
          <p className="mt-3 max-w-md leading-6 text-ink-100">{t("Tattoo booking for travelers in Seoul.")}</p>
        </div>
        <div>
          <h2 className="font-semibold">{t("Location")}</h2>
          <p className="mt-3 leading-6 text-ink-100">{t("Sillim, Seoul")}<br />{t("Address after confirmation")}</p>
        </div>
        <div>
          <h2 className="font-semibold">{t("Hours")}</h2>
          <p className="mt-3 leading-6 text-ink-100">{t("By appointment")}<br />{t("Same-day by availability")}</p>
        </div>
        <div>
          <h2 className="font-semibold">{t("Contact")}</h2>
          <a href={instagramDmUrl} target="_blank" rel="noreferrer" data-dm-placement="footer" className="mt-3 inline-flex text-ink-100 underline underline-offset-4">{t("Open Instagram DM")}</a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-5 pb-20 text-xs leading-5 text-ink-100 sm:px-6 lg:pb-5">
          &copy; {new Date().getUTCFullYear()} <span translate="no" className="notranslate">{brandName}</span>
        </div>
      </div>
    </footer>
  );
}
