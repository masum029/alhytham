import { Fragment, type ReactNode } from "react";
import HeroSlider from "@/components/home/HeroSlider";
import ScrollReveal from "@/components/home/ScrollReveal";
import {
  AboutSection,
  AnnouncementsSection,
  BranchesSection,
  ChairmanMessageSection,
  ContactCtaSection,
  ContactInfoSection,
  FacilitiesSection,
  FeaturesSection,
  IbnHaythamSection,
  PillarsSection,
} from "@/components/home/HomeSections";
import {
  AcademicAchievementsSection,
  AcademicProgramsSection,
  AdmissionInfoSection,
  EventsSection,
  FaqSection,
  GallerySection,
  StudentLifeSection,
  StudentResourcesSection,
  TeachersSection,
  TestimonialsSection,
} from "@/components/home/HomeAdditionalSections";
import homepageSectionConfig from "@/data/homepage-sections.config.json";
import {
  homepageSectionIds,
  isHomepageSectionId,
  type HomepageSectionId,
} from "@/config/homepageSections";
import {
  getGalleryData,
  getPagesData,
  getSliderData,
  getTeachersData,
} from "@/lib/data";
import { getHomepageSectionsData } from "@/lib/homepage-sections";
import { getHomepageData, getMessages } from "@/lib/site-data";
import { getLocale } from "@/lib/locale";
import type { PageData } from "@/types/content";

type AboutIbnHaythamPage = PageData & {
  path: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
};

function isAboutIbnHaythamPage(page: PageData): page is AboutIbnHaythamPage {
  return (
    page.path === "about-ibn-haytham" &&
    "image" in page &&
    typeof page.image === "string" &&
    "imageAlt" in page &&
    typeof page.imageAlt === "string" &&
    typeof page.intro === "string"
  );
}

export default async function HomePage() {
  const locale = await getLocale();
  const data = getHomepageData(locale);
  const demo = getHomepageSectionsData(locale);
  const messages = getMessages(locale);
  const pages = getPagesData(locale);
  const aboutPage = pages.find((page) => page.path === "about");
  const admissionPage = pages.find((page) => page.path === "admission-procedure");
  const faqPage = pages.find((page) => page.path === "faq");
  const ibnHaythamPage = pages.find(isAboutIbnHaythamPage);
  const teachersData = getTeachersData(locale);

  if (!aboutPage || !admissionPage || !faqPage || !ibnHaythamPage) {
    throw new Error("Homepage section data is missing a required content page.");
  }

  const sections: Record<HomepageSectionId, ReactNode> = {
    hero: (
      <HeroSlider
        slides={getSliderData(locale).slides}
        messages={messages.home}
      />
    ),
    announcements: (
      <AnnouncementsSection
        announcements={data.announcements}
        messages={messages.home}
      />
    ),
    aboutIbnHaytham: (
      <IbnHaythamSection
        page={{
          path: ibnHaythamPage.path,
          title: ibnHaythamPage.title,
          intro: ibnHaythamPage.intro,
          image: ibnHaythamPage.image,
          imageAlt: ibnHaythamPage.imageAlt,
        }}
        kicker={messages.home.ibnHaythamKicker}
        readMoreLabel={messages.pages.generic.readMore}
      />
    ),
    about: <AboutSection about={data.homepage.about} />,
    pillars: (
      <PillarsSection
        sections={aboutPage.sections}
        messages={messages.home}
      />
    ),
    academicPrograms: (
      <AcademicProgramsSection content={demo.academicPrograms} />
    ),
    features: (
      <FeaturesSection
        features={data.homepage.features}
        messages={messages.home}
      />
    ),
    academicAchievements: (
      <AcademicAchievementsSection content={demo.academicAchievements} />
    ),
    facilities: (
      <FacilitiesSection
        facilities={data.homepage.facilities}
        messages={messages.home}
      />
    ),
    teachers: (
      <TeachersSection
        content={demo.teachers}
        teachers={teachersData.teachers}
      />
    ),
    gallery: (
      <GallerySection
        content={demo.gallery}
        actualItems={getGalleryData(locale).items}
      />
    ),
    events: (
      <EventsSection content={demo.events} />
    ),
    studentLife: <StudentLifeSection content={demo.studentLife} />,
    testimonials: <TestimonialsSection content={demo.testimonials} />,
    admissionInfo: (
      <AdmissionInfoSection
        content={demo.admissionInfo}
        steps={admissionPage.sections}
        messages={messages.pages.admission}
      />
    ),
    studentResources: (
      <StudentResourcesSection content={demo.studentResources} />
    ),
    faq: <FaqSection items={faqPage.sections} messages={messages.home} />,
    contactInfo: (
      <ContactInfoSection site={data.site} messages={messages.home} />
    ),
    branches: (
      <BranchesSection
        branches={data.branches}
        content={data.homepage.branches}
        messages={messages.home}
      />
    ),
    chairmanMessage: (
      <ChairmanMessageSection quote={data.homepage.quote} />
    ),
    contactCta: (
      <ContactCtaSection content={data.homepage.cta} site={data.site} />
    ),
  };

  const configuredSections = homepageSectionConfig.map((section) => {
    const id = section.id;
    if (!isHomepageSectionId(id)) {
      throw new Error(`Unknown homepage section: ${id}`);
    }
    return { ...section, id };
  });
  const configuredIds = new Set(configuredSections.map((section) => section.id));
  const missingIds = homepageSectionIds.filter((id) => !configuredIds.has(id));
  if (missingIds.length > 0) {
    throw new Error(`Homepage sections are missing from configuration: ${missingIds.join(", ")}`);
  }

  const orderedSections = configuredSections
    .filter((section) => section.enabled)
    .sort((first, second) => first.order - second.order);

  if (
    new Set(orderedSections.map((section) => section.id)).size !==
    orderedSections.length
  ) {
    throw new Error("Homepage section configuration contains duplicate IDs.");
  }

  return (
    <main className="home-page">
      <ScrollReveal>
        {orderedSections.map(({ id }) => (
          <Fragment key={id}>{sections[id]}</Fragment>
        ))}
      </ScrollReveal>
    </main>
  );
}
