import bengaliSections from "@/data/demo/homepage-sections.bn.json";
import englishSections from "@/data/demo/homepage-sections.en.json";
import { defaultLocale, type Locale } from "@/lib/locale-shared";

export function getHomepageSectionsData(locale: Locale = defaultLocale) {
  return locale === "en" ? englishSections : bengaliSections;
}

export type HomepageSectionsData = ReturnType<typeof getHomepageSectionsData>;
