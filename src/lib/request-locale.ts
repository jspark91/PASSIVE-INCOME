import { cookies, headers } from "next/headers";
import { localeCookie, resolveLocale } from "./locale";

export async function getRequestLocale() {
  const [requestHeaders, cookieStore] = await Promise.all([headers(), cookies()]);
  return resolveLocale(
    requestHeaders.get("accept-language") ?? "",
    cookieStore.get(localeCookie)?.value,
    requestHeaders.get("cf-ipcountry") ?? requestHeaders.get("x-vercel-ip-country") ?? undefined
  );
}
