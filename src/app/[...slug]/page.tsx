import type { Metadata } from "next";
import ContentPage, { resolvePagePath } from "@/components/pages/ContentPage";
import { getPagesData } from "@/lib/data";
import { getHomepageData } from "@/lib/site-data";
import { getLocale } from "@/lib/locale";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const resolvedPath = resolvePagePath(slug.join("/"));
  const page = getPagesData(locale).find((item) => item.path === resolvedPath);
  const site = getHomepageData(locale).site;

  return page
    ? {
        title: `${page.title} | ${site.name}`,
        description: page.intro,
      }
    : {};
}

export default ContentPage;
