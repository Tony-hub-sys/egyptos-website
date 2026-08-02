// ── Heuristic marking for the open-ended A1 modules ────────────
// Pure functions, no external calls. Used for instant scoring;
// AI feedback (optional) is layered on top via /api/mark.

export interface FieldMark {
  label: string;
  ok: boolean;
}

export function markForm(
  user: Record<string, string>,
  fields: { label: string; model: string }[]
): { points: number; max: number; detail: FieldMark[] } {
  const detail = fields.map((f) => {
    const u = (user[f.label] ?? "").trim().toLowerCase();
    const m = f.model.trim().toLowerCase();
    const ok = u.length > 0 && (u === m || u.includes(m) || m.includes(u));
    return { label: f.label, ok };
  });
  const points = detail.filter((d) => d.ok).length * 2;
  return { points, max: fields.length * 2, detail };
}

export interface EmailMark {
  points: number;
  max: number;
  wordCount: number;
  lengthOk: boolean;
  content: boolean[]; // apology, reason, return
  greeting: boolean;
  closing: boolean;
}

export function markEmail(text: string): EmailMark {
  const t = text.toLowerCase();
  const wordCount = (text.trim().match(/\S+/g) || []).length;
  const lengthOk = wordCount >= 25;
  const content = [
    /(entschuldig|tut mir leid|leider|sorry)/.test(t),
    /(krank|fieber|arbeit|termin|kann nicht|weil|muss|problem)/.test(t),
    /(nächste|morgen|wieder|montag|dienstag|mittwoch|woche|übermorgen|komme)/.test(t),
  ];
  let points = 0;
  points += lengthOk ? 3 : wordCount >= 12 ? 2 : wordCount > 0 ? 1 : 0;
  points += content.filter(Boolean).length * 3; // up to 9
  points += /(liebe|hallo|sehr geehrte|guten tag)/.test(t) ? 1.5 : 0;
  points += /(grüße|gruss|gruß|tschüss|mfg)/.test(t) ? 1.5 : 0;
  const greeting = /(liebe|hallo|sehr geehrte|guten tag)/.test(t);
  const closing = /(grüße|gruss|gruß|tschüss|mfg)/.test(t);
  return {
    points: Math.min(15, Math.round(points)),
    max: 15,
    wordCount,
    lengthOk,
    content,
    greeting,
    closing,
  };
}

export interface SpeakingMark {
  points: number;
  max: number;
  parts: { label: string; points: number; max: number }[];
}

export function markSpeaking(t1: string, t2: string, t3: string): SpeakingMark {
  const a = t1.toLowerCase();
  const b = t2.toLowerCase();
  const c = t3.toLowerCase();

  const introKeys = [
    /(ich heiße|mein name|ich bin)/,
    /(jahre|alt)/,
    /(komme aus|aus )/,
    /(wohne|wohnort)/,
    /(spreche|sprachen)/,
    /(beruf|arbeite|student|lehrer)/,
    /(hobby|spiele|mag|gern)/,
  ];
  const introHits = introKeys.filter((r) => r.test(a)).length;
  const p1 = a.trim() ? Math.round((introHits / introKeys.length) * 9) : 0;

  const qWords = (b.match(/(was|wann|wohin|wo|wie|warum)/g) || []).length;
  const p2 = b.trim() ? Math.min(8, qWords * 2) : 0;

  const reqHits = (c.match(/(kannst du|können sie|könntest|bitte)/g) || []).length;
  const p3 = c.trim() ? Math.min(8, reqHits * 3) : 0;

  return {
    points: Math.min(25, p1 + p2 + p3),
    max: 25,
    parts: [
      { label: "Teil 1", points: p1, max: 9 },
      { label: "Teil 2", points: p2, max: 8 },
      { label: "Teil 3", points: p3, max: 8 },
    ],
  };
}
