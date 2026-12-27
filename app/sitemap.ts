import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getArticles } from "@/lib/articles";
import { testLanguageCodes } from "@/lib/placement-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: { path: string; date?: string }[] = [
    "", "/translation", "/academy", "/placement", "/exam/german-a1", "/articles", "/about", "/contact",
    ...testLanguageCodes.map((c) => `/placement/${c}`),
  ].map((path) => ({ path }));
  for (const a of getArticles()) paths.push({ path: `/articles/${a.slug}`, date: a.updated ?? a.date });

  const pages: MetadataRoute.Sitemap = paths.flatMap(({ path, date }) =>
    ["en", "ar"].map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      ...(date ? { lastModified: date } : {}),
      alternates: { languages: { en: `${SITE_URL}/en${path}`, ar: `${SITE_URL}/ar${path}` } },
    }))
  );
  pages.push({ url: `${SITE_URL}/en/pricing` });
  return pages;
}
