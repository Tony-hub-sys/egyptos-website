import { NextRequest, NextResponse } from "next/server";

// Optional AI feedback for the German A1 exam. Uses the Google
// Gemini free tier if GEMINI_API_KEY is set in the environment.
// Tries several current models and falls back gracefully: if no key
// is set or every call fails, it returns { available: false } and the
// exam shows heuristic marking only.

const MODELS = ["gemini-2.0-flash", "gemini-2.5-flash", "gemini-flash-latest", "gemini-1.5-flash"];

export async function POST(req: NextRequest) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ available: false });

  let body: { writing?: string; speaking?: string; lang?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ available: false });
  }

  const language = body.lang === "ar" ? "Arabic" : "English";
  const prompt = `You are a friendly German A1 (Goethe Start Deutsch 1) examiner.
In ${language}, give short, encouraging feedback (max 110 words). Mention 1–2 strengths and 1–2 things to improve in the learner's German. Do not give a numeric score.

Writing (email task):
"""${body.writing?.slice(0, 1500) || "(no answer)"}"""

Speaking answers (transcribed):
"""${body.speaking?.slice(0, 1500) || "(no answer)"}"""`;

  for (const model of MODELS) {
    try {
      const r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        }
      );
      if (!r.ok) continue;
      const data = await r.json();
      const feedback: string | undefined =
        data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (feedback) return NextResponse.json({ available: true, feedback: feedback.trim() });
    } catch {
      // try next model
    }
  }

  return NextResponse.json({ available: false });
}
