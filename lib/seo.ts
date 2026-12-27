import { SITE_URL } from "@/lib/site";

// Canonical + hreflang links for one page. `path` starts with "/" or is "".
export function pageAlternates(lang: string, path: string) {
  return {
    canonical: `${SITE_URL}/${lang}${path}`,
    languages: {
      en: `${SITE_URL}/en${path}`,
      ar: `${SITE_URL}/ar${path}`,
      "x-default": `${SITE_URL}/en${path}`,
    },
  };
}
