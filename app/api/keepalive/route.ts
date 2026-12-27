import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// A free Supabase project is paused after about a week without database
// activity, and then every form on the site fails. Vercel calls this daily
// (see vercel.json). Row Level Security means it can never return client data.
export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await supabase.from("quote_requests").select("id").limit(1);
  return NextResponse.json({ ok: !error }, { status: error ? 503 : 200 });
}
