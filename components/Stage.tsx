"use client";
import { useEffect, useRef } from "react";
import { base } from "@/data/site";
import type { Slug } from "@/data/projects";
import { scenes } from "@/components/scenes";
import { H, W } from "@/components/scenes/kit";
/** Draws one scene. It runs only on screen, only when `run` is true, and rests when the visitor pauses motion or asks for less of it. */
export function Stage({ slug, run = true, rest = false }: { slug: Slug; run?: boolean; rest?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null), s = scenes[slug], go = useRef(run);
  useEffect(() => { go.current = run; ref.current?.dispatchEvent(new Event("go")); }, [run]);
  useEffect(() => {
    const c = ref.current!, x = c.getContext("2d")!, still = matchMedia("(prefers-reduced-motion: reduce)"), root = document.documentElement; let raf = 0, on = false, t = rest ? s.still : 0, last = 0, data: unknown, asked = false, dead = false, hover = !rest; const key = "at:" + slug;
    try { const v = sessionStorage.getItem(key); if (v && !rest) { t = +v; sessionStorage.removeItem(key); } } catch {}
    const idle = () => still.matches || root.dataset.motion === "off" || !hover || !go.current;
    const paint = () => { const f = Math.min(c.width / W, c.height / H), z = Math.min(Math.max(c.width / W, c.height / H), f * 1.08); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); x.setTransform(z, 0, 0, z, (c.width - W * z) / 2, (c.height - H * z) / 2); x.globalAlpha = 1; s.draw(x, still.matches ? s.still : t % s.loop, data); };
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2), w = Math.round(c.clientWidth * d), h = Math.round(c.clientHeight * d); if (w && h && (w !== c.width || h !== c.height)) { c.width = w; c.height = h; } paint(); };
    const load = () => { if (s.load && !asked) { asked = true; fetch(base + s.load).then((r) => r.json()).then((d) => { if (!dead) { data = d; paint(); } }).catch(() => {}); } };
    const frame = (n: number) => { raf = 0; t += Math.min(0.05, Math.max(0, (n - last) / 1000)); last = n; paint(); if (on && !idle()) raf = requestAnimationFrame(frame); };
    const kick = () => { if (on && !raf && !idle()) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    size(); const ro = new ResizeObserver(size); ro.observe(c); const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) { load(); kick(); } }, { rootMargin: "80px" }); io.observe(c);
    const host = c.closest("a") ?? c, enter = () => { hover = true; kick(); }, leave = () => { hover = false; }, keep = () => { try { if (!rest && go.current) sessionStorage.setItem(key, String(t)); } catch {} };
    if (rest) { host.addEventListener("pointerenter", enter); host.addEventListener("focus", enter); host.addEventListener("pointerleave", leave); host.addEventListener("blur", leave); }
    c.addEventListener("go", kick); c.addEventListener("keep", keep); still.addEventListener("change", kick); addEventListener("motion", kick);
    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); still.removeEventListener("change", kick); removeEventListener("motion", kick); host.removeEventListener("pointerenter", enter); host.removeEventListener("focus", enter); host.removeEventListener("pointerleave", leave); host.removeEventListener("blur", leave); };
  }, [s, slug, rest]);
  return <canvas ref={ref} className="stage" role="img" aria-label={s.alt} />;
}
