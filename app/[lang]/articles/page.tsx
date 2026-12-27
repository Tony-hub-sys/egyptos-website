import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getDictionary, isLocale } from "@/lib/dictionaries";
import { getArticles } from "@/lib/articles";
import { pageAlternates } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = (await getDictionary(lang)).articles;
  return { title: t.title, description: t.subtitle, alternates: pageAlternates(lang, "/articles") };
}

export default async function ArticlesPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = (await getDictionary(lang)).articles;
  const fmt = new Intl.DateTimeFormat(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { dateStyle: "long" });

  return (
    <>
      <section className="bg-brand-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">{t.subtitle}</p>
        </div>
      </section>
      <section className="mx-auto max-w-4xl divide-y divide-slate-200 px-4 py-10 sm:px-6">
        {getArticles().map((a) => (
          <article key={a.slug} className="py-8">
            <time dateTime={a.date} className="text-sm text-slate-500">{fmt.format(new Date(a.date))}</time>
            <h2 className="mt-2 text-2xl font-bold text-brand-800">
              <Link href={`/${lang}/articles/${a.slug}`} className="hover:text-brand-600">{a[lang].title}</Link>
            </h2>
            <p className="mt-2 leading-relaxed text-slate-600">{a[lang].description}</p>
            <Link href={`/${lang}/articles/${a.slug}`} className="mt-4 inline-flex items-center gap-2 font-semibold text-brand-600 hover:text-brand-700" aria-label={`${t.read}: ${a[lang].title}`}>
              {t.read} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </article>
        ))}
      </section>
    </>
  );
}
