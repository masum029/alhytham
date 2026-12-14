import { cookies } from "next/headers";
import {
  defaultLocale,
  localeCookieName,
  type Locale,
} from "@/lib/locale-shared";

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const savedLocale = cookieStore.get(localeCookieName)?.value;
  return savedLocale === "bn" || savedLocale === "en"
    ? savedLocale
    : defaultLocale;
}

export { localeCookieName };
