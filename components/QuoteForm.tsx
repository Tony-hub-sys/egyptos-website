"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import WhatsAppSend from "@/components/WhatsAppSend";
import { getSource } from "@/lib/source";
import type { Dictionary } from "@/lib/dictionaries";

const inputCls =
  "w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

export default function QuoteForm({ t }: { t: Dictionary["forms"]["quote"] }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [waText, setWaText] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const source = getSource();
    setWaText(
      [
        `${t.name}: ${data.name}`,
        `${t.phone}: ${data.phone}`,
        `${t.service}: ${data.service}`,
        `${data.source_language} → ${data.target_language}`,
        data.details,
      ]
        .filter(Boolean)
        .join("\n")
    );

    const { error } = await supabase.from("quote_requests").insert({
      name: data.name,
      email: data.email || "",
      phone: data.phone,
      service: data.service,
      source_language: data.source_language || null,
      target_language: data.target_language || null,
      details: [data.details, source && `[source: ${source}]`].filter(Boolean).join("\n") || null,
    });

    if (error) {
      setStatus("error");
    } else {
      setStatus("success");
      form.reset();
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
        <h3 className="mt-4 text-xl font-semibold text-green-800">{t.successTitle}</h3>
        <p className="mt-2 text-green-700">{t.successBody}</p>
        <div className="mt-6">
          <WhatsAppSend label={t.whatsappSend} message={waText} />
        </div>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-green-700 underline hover:text-green-800"
        >
          {t.another}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">
            {t.name} *
          </label>
          <input id="name" name="name" required className={inputCls} placeholder={t.namePlaceholder} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
            {t.email}
          </label>
          <input id="email" name="email" type="email" className={inputCls} placeholder="you@example.com" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-slate-700">
            {t.phone} *
          </label>
          <input id="phone" name="phone" type="tel" required className={inputCls} placeholder="+20 1X XXX XXXX" dir="ltr" />
        </div>
        <div>
          <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-slate-700">
            {t.service} *
          </label>
          <select id="service" name="service" required className={inputCls} defaultValue="">
            <option value="" disabled>{t.serviceSelect}</option>
            {t.serviceOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="source_language" className="mb-1.5 block text-sm font-medium text-slate-700">
            {t.from}
          </label>
          <select id="source_language" name="source_language" className={inputCls} defaultValue={t.langOptions[0]}>
            {t.langOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="target_language" className="mb-1.5 block text-sm font-medium text-slate-700">
            {t.to}
          </label>
          <select id="target_language" name="target_language" className={inputCls} defaultValue={t.langOptions[1]}>
            {t.langOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="details" className="mb-1.5 block text-sm font-medium text-slate-700">
          {t.details}
        </label>
        <textarea id="details" name="details" rows={4} className={inputCls} placeholder={t.detailsPlaceholder} />
      </div>

      {status === "error" && (
        <div className="space-y-3">
        <p className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {t.error}
        </p>
          <WhatsAppSend label={t.whatsappError} message={waText} />
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
        {status === "loading" ? t.sending : t.submit}
      </button>
    </form>
  );
}
