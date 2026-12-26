"use client";
import { useSyncExternalStore } from "react";
const sub = (f: () => void) => { addEventListener("motion", f); return () => removeEventListener("motion", f); };
export function Pause() {
  const off = useSyncExternalStore(sub, () => document.documentElement.dataset.motion === "off", () => false);
  return <button type="button" className="pause" aria-pressed={off} onClick={() => { const v = off ? "on" : "off"; document.documentElement.dataset.motion = v; try { localStorage.setItem("motion", v); } catch {} dispatchEvent(new Event("motion")); }}>{off ? "Play animations" : "Pause animations"}</button>;
}
