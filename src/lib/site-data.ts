import homepageData from "@/data/homepage.json";
import englishHomepageData from "@/data/en/homepage.json";
import bengaliMessages from "@/data/messages.bn.json";
import englishMessages from "@/data/messages.en.json";
import { defaultLocale, type Locale } from "@/lib/locale-shared";

export function getHomepageData(locale: Locale = defaultLocale) {
  return locale === "en" ? englishHomepageData : homepageData;
}

export function getMessages(locale: Locale = defaultLocale) {
  return locale === "en" ? englishMessages : bengaliMessages;
}
