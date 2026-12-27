import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales } from "@/lib/dictionaries";
import { getArticle, getArticles, type Block } from "@/lib/articles";
import { pageAlternates } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import WhatsAppSend from "@/components/WhatsAppSend";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => getArticles().map(({ slug }) => ({ lang, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const a = getArticle(slug);
  if (!a || !isLocale(lang)) return {};
  return {
    title: a[lang].title,
    description: a[lang].description,
    alternates: pageAlternates(lang, `/articles/${slug}`),
    openGraph: { type: "article", title: a[lang].title, description: a[lang].description, publishedTime: a.date },
  };
}

function Body({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2 className="pt-6 text-2xl font-bold text-brand-800">{block.text}</h2>;
    case "p":
      return <p>{block.text}</p>;
    case "ul":
      return <ul className="list-disc space-y-2 ps-6">{block.items.map((i) => <li key={i}>{i}</li>)}</ul>;
    case "ol":
      return <ol className="list-decimal space-y-2 ps-6">{block.items.map((i) => <li key={i}>{i}</li>)}</ol>;
    case "note":
      return <p className="rounded-xl bg-brand-50 p-5 text-brand-800">{block.text}</p>;
    case "table":
      return (
        <div className="overflow-x-auto">
          <table className="w-full text-start text-base">
            <thead>
              <tr>{block.head.map((h) => <th key={h} className="border-b-2 border-brand-700 px-3 py-2 text-start text-brand-800">{h}</th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((r) => (
                <tr key={r[0]}>{r.map((c, i) => <td key={i} className="border-b border-slate-200 px-3 py-2">{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default async function ArticlePage({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const a = getArticle(slug);
  if (!a) notFound();
  const t = (await getDictionary(lang)).articles;
  const text = a[lang];
  const shown = a.updated ?? a.date;
  const cta = t.cta[a.cta];
  const fmt = new Intl.DateTimeFormat(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { dateStyle: "long" });
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: text.title,
    description: text.description,
    inLanguage: lang,
    datePublished: a.date,
    dateModified: shown,
    mainEntityOfPage: `${SITE_URL}/${lang}/articles/${slug}`,
    author: { "@type": "Organization", name: "Egyptos Centre", url: SITE_URL },
    publisher: { "@type": "Organization", name: "Egyptos Centre", url: SITE_URL },
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Link href={`/${lang}/articles`} className="text-sm font-semibold text-brand-600 hover:text-brand-700">{t.all}</Link>
      <h1 className="mt-4 text-3xl font-bold leading-tight text-brand-800 sm:text-4xl">{text.title}</h1>
      <p className="mt-3 text-sm text-slate-500">
        {t.updated} <time dateTime={shown}>{fmt.format(new Date(shown))}</time>
      </p>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-slate-700">
        {text.blocks.map((b, i) => <Body key={i} block={b} />)}
      </div>

      {a.sources.length > 0 && (
        <div className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-600">
          <h2 className="font-semibold text-brand-800">{t.sources}</h2>
          <ul className="mt-2 space-y-1">
            {a.sources.map((s) => (
              <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-700">{s.title}</a></li>
            ))}
          </ul>
        </div>
      )}

      <aside className="mt-12 rounded-2xl bg-brand-800 p-8 text-white">
        <h2 className="text-2xl font-bold">{cta.title}</h2>
        <p className="mt-2 text-slate-300">{cta.body}</p>
        <div className="mt-6"><WhatsAppSend label={cta.button} message={`${cta.message} (${text.title})`} /></div>
      </aside>
    </article>
  );
}
