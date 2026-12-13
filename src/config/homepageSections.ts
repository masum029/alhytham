export const homepageSectionIds = [
  "hero",
  "announcements",
  "aboutIbnHaytham",
  "about",
  "pillars",
  "academicPrograms",
  "features",
  "academicAchievements",
  "facilities",
  "teachers",
  "gallery",
  "events",
  "studentLife",
  "testimonials",
  "admissionInfo",
  "studentResources",
  "faq",
  "contactInfo",
  "branches",
  "chairmanMessage",
  "contactCta",
] as const;

export type HomepageSectionId = (typeof homepageSectionIds)[number];

export function isHomepageSectionId(id: string): id is HomepageSectionId {
  return homepageSectionIds.some((sectionId) => sectionId === id);
}
