"use client";

import { useEffect } from "react";
import { rememberSource } from "@/lib/source";

export default function SourceTracker() {
  useEffect(rememberSource, []);
  return null;
}
