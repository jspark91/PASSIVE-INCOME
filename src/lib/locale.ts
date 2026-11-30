export const localeOptions = [
  { value: "en", label: "English" },
  { value: "ko", label: "한국어" },
  { value: "ja", label: "日本語" },
  { value: "zh-CN", label: "简体中文" },
  { value: "zh-TW", label: "繁體中文" },
  { value: "hi", label: "हिन्दी" },
  { value: "bn", label: "বাংলা" },
  { value: "ta", label: "தமிழ்" },
  { value: "te", label: "తెలుగు" },
  { value: "mr", label: "मराठी" },
  { value: "gu", label: "ગુજરાતી" },
  { value: "kn", label: "ಕನ್ನಡ" },
  { value: "ml", label: "മലയാളം" },
  { value: "pa", label: "ਪੰਜਾਬੀ" },
  { value: "ur", label: "اردو" },
  { value: "id", label: "Bahasa Indonesia" },
  { value: "ar", label: "العربية" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "pt", label: "Português" },
  { value: "ru", label: "Русский" },
  { value: "vi", label: "Tiếng Việt" },
  { value: "th", label: "ไทย" }
] as const;

export type SiteLocale = (typeof localeOptions)[number]["value"];
export const localeCookie = "ethnic_house_locale";
export const brandName = "Ethnic House Seoul";

export function isSiteLocale(value?: string): value is SiteLocale {
  return localeOptions.some((option) => option.value === value);
}

function matchLanguage(tag: string): SiteLocale | undefined {
  const [base, ...subtags] = tag.toLowerCase().split("-");
  if (base === "zh") {
    if (subtags.includes("hans")) return "zh-CN";
    return subtags.some((part) => ["hant", "tw", "hk", "mo"].includes(part)) ? "zh-TW" : "zh-CN";
  }
  if (base === "pa" && subtags.some((part) => ["arab", "pk"].includes(part))) return "ur";
  return isSiteLocale(base) ? base : undefined;
}

const countryLocales: Readonly<Record<string, SiteLocale>> = {
  KR: "ko", JP: "ja", CN: "zh-CN", TW: "zh-TW", HK: "zh-TW", MO: "zh-TW",
  IN: "hi", BD: "bn", PK: "ur", ID: "id", VN: "vi", TH: "th",
  SA: "ar", AE: "ar", EG: "ar", IQ: "ar", JO: "ar", MA: "ar", DZ: "ar", TN: "ar",
  ES: "es", MX: "es", CO: "es", AR: "es", PE: "es", CL: "es", EC: "es", VE: "es",
  BR: "pt", PT: "pt", FR: "fr", DE: "de", AT: "de", RU: "ru"
};

export function localeDirection(locale: SiteLocale) {
  return locale === "ar" || locale === "ur" ? "rtl" : "ltr";
}

export function resolveLocale(acceptLanguage = "", saved?: string, country?: string): SiteLocale {
  if (isSiteLocale(saved)) return saved;

  const preferences = acceptLanguage.split(",").map((entry) => {
    const [tag, ...parameters] = entry.trim().split(";");
    const quality = parameters.find((parameter) => parameter.trim().startsWith("q="));
    return { tag: tag.trim(), quality: quality === undefined ? 1 : Number(quality.trim().slice(2)) };
  }).filter(({ tag, quality }) => tag && quality > 0 && quality <= 1)
    .sort((a, b) => b.quality - a.quality);

  for (const { tag } of preferences) {
    const locale = matchLanguage(tag);
    if (locale) return locale;
  }

  return (country && countryLocales[country.trim().toUpperCase()]) || "en";
}

export function formatArtistName(name: string) {
  const trimmed = name.trim();
  if (trimmed.toUpperCase() === "MIDO") return "MIDO";
  const normalized = /^[A-Z0-9 .'’-]+$/.test(trimmed) ? trimmed.toLowerCase() : trimmed;
  return normalized.replace(/(^|[\s.'’-])[a-z]/g, (part) => part.toUpperCase());
}
