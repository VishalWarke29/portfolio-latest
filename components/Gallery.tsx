"use client";
import { useEffect, useRef, useState } from "react";
import { Stage } from "@/components/Stage";
import { own } from "@/data/projects";
import { base } from "@/data/site";
/** Projects: names on the left, one moving picture on the right. The name nearest the middle of the screen is the one shown. */
export function Gallery() {
  const list = useRef<HTMLOListElement>(null), [now, setNow] = useState(0), [seen, setSeen] = useState<number[]>([0]), lock = useRef(0);
  const show = (i: number) => { setNow(i); setSeen((s) => [i, i + 1].reduce((a, n) => (n < own.length && !a.includes(n) ? [...a, n] : a), s)); };
  useEffect(() => { let raf = 0; const pick = () => { raf = 0; if (performance.now() < lock.current) return; const m = innerHeight * 0.52; let best = 0, d = 1e9; [...list.current!.children].forEach((e, i) => { const r = e.getBoundingClientRect(), q = Math.abs(r.top + r.height / 2 - m); if (q < d) { d = q; best = i; } }); show(best); }, on = () => { if (!raf) raf = requestAnimationFrame(pick); }; addEventListener("scroll", on, { passive: true }); return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); }; }, []);
  const hold = (i: number, at: number) => { lock.current = at + 500; show(i); };
  return (
    <div className="gallery">
      <ol ref={list}>{own.map((p, i) => <li key={p.slug} data-on={i === now || undefined}><a href={`${base}/projects/${p.slug}/`} data-slug={p.slug} onPointerMove={(e) => i !== now && hold(i, e.timeStamp)} onFocus={(e) => hold(i, e.timeStamp)}><span className="nm">{p.name}</span><span className="ln"><span>{p.line}</span></span><span className="mini" data-tone={p.tone}><Stage slug={p.slug} /></span></a></li>)}</ol>
      <div className="show" aria-hidden="true">{own.map((p, i) => <a key={p.slug} href={`${base}/projects/${p.slug}/`} tabIndex={-1} className="frame" data-s={i === now ? "on" : i < now ? "past" : "next"} data-odd={i % 2 || undefined} data-slug={p.slug}><span className="pic" data-tone={p.tone}>{seen.includes(i) && <Stage slug={p.slug} run={i === now} />}</span><span className="res">{p.result}</span></a>)}</div>
    </div>
  );
}
