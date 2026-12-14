import type {
  getFeesData,
  getGalleryData,
  getPagesData,
  getSliderData,
  getTeachersData,
} from "@/lib/data";
import type { getHomepageData, getMessages } from "@/lib/site-data";

export type HomepageData = ReturnType<typeof getHomepageData>;
export type SiteData = HomepageData["site"];
export type Announcement = HomepageData["announcements"][number];
export type Branch = HomepageData["branches"][number];
export type HomepageContent = HomepageData["homepage"];
export type PageData = ReturnType<typeof getPagesData>[number];
export type PageSection = PageData["sections"][number];
export type SliderSlide = ReturnType<typeof getSliderData>["slides"][number];
export type GalleryItem = ReturnType<typeof getGalleryData>["items"][number];
export type FeeItem = ReturnType<typeof getFeesData>["items"][number];
export type Teacher = ReturnType<typeof getTeachersData>["teachers"][number];
export type Messages = ReturnType<typeof getMessages>;
