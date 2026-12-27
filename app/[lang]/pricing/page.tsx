import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { isLocale } from "@/lib/dictionaries";
import en from "@/dictionaries/en.json";
import { SITE_URL } from "@/lib/site";
import WhatsAppSend from "@/components/WhatsAppSend";

// Prices are published in English only, by the owner's choice.
// Edit them in dictionaries/en.json → "pricing".
type Props = { params: Promise<{ lang: string }> };

export const metadata: Metadata = {
  title: "Courses & Prices",
  description:
    "IELTS and TOEFL courses, mock tests, essay correction and scholarship application packages at Egyptos Centre, with prices in EGP.",
  alternates: { canonical: `${SITE_URL}/en/pricing` },
};

export default async function PricingPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  if (lang !== "en") redirect(`/${lang}/academy`);
  const t = en.pricing;

  return (
    <>
      <section className="bg-brand-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">{t.subtitle}</p>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <ul className="divide-y divide-slate-200">
          {t.packages.map((p) => (
            <li key={p.name} className="grid gap-4 py-8 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <h2 className="text-xl font-bold text-brand-800">{p.name}</h2>
                <p className="mt-1 text-slate-600">{p.desc}</p>
                <p className="mt-2 text-2xl font-bold text-brand-700">{p.price}</p>
              </div>
              <WhatsAppSend label={t.book} message={`Hello Egyptos Centre! I'd like to book: ${p.name} (${p.price}).`} />
            </li>
          ))}
        </ul>
        <p className="mt-6 flex items-start gap-3 rounded-xl bg-brand-50 p-5 text-brand-800">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
          {t.youtube}
        </p>
      </section>
    </>
  );
}
