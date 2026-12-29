"use client";
import { useEffect } from "react";

/** Starts the ink once the page is there. Without it the page is still complete: text, links and buttons are plain HTML. */
export function Ink() {
  useEffect(() => { void import("@/lib/ink/engine"); }, []);
  return null;
}
