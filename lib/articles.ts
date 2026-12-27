import fs from "node:fs";
import path from "node:path";

// Each article is one JSON file in content/articles/<slug>.json.
// See content/README.md for the format.
export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; text: string };

export interface ArticleText {
  title: string;
  description: string;
  blocks: Block[];
}

export interface Article {
  slug: string;
  date: string;
  updated?: string;
  cta: "translation" | "courses" | "scholarship";
  en: ArticleText;
  ar: ArticleText;
  sources: { title: string; url: string }[];
}

const DIR = path.join(process.cwd(), "content", "articles");

export function getArticles(): Article[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => ({
      ...JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")),
      slug: f.replace(/\.json$/, ""),
    }))
    .sort((a: Article, b: Article) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export const getArticle = (slug: string) => getArticles().find((a) => a.slug === slug);
