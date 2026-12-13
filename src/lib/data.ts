import pagesData from "@/data/pages.json";
import sliderData from "@/data/slider.json";
import galleryData from "@/data/gallery.json";
import feesData from "@/data/fees.json";
import teachersData from "@/data/teachers.json";
import englishPagesData from "@/data/en/pages.json";
import englishSliderData from "@/data/en/slider.json";
import englishGalleryData from "@/data/en/gallery.json";
import englishFeesData from "@/data/en/fees.json";
import englishTeachersData from "@/data/en/teachers.json";
import { defaultLocale, type Locale } from "@/lib/locale-shared";

export function getPagesData(locale: Locale = defaultLocale) {
  return locale === "en" ? englishPagesData : pagesData;
}

export function getSliderData(locale: Locale = defaultLocale) {
  return locale === "en" ? englishSliderData : sliderData;
}

export function getGalleryData(locale: Locale = defaultLocale) {
  return locale === "en" ? englishGalleryData : galleryData;
}

export function getFeesData(locale: Locale = defaultLocale) {
  return locale === "en" ? englishFeesData : feesData;
}

export function getTeachersData(locale: Locale = defaultLocale) {
  return locale === "en" ? englishTeachersData : teachersData;
}

