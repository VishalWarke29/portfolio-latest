"use client";
import { useEffect } from "react";
/** One loop for everything that follows the scroll: the ball in the logo, the ball on the timeline, the gate into Projects, the menu marker and soft entrances. */
export function Motion() {
  useEffect(() => {
    const $ = <T extends HTMLElement = HTMLElement>(q: string) => document.querySelector<T>(q), root = document.documentElement, less = matchMedia("(prefers-reduced-motion: reduce)").matches, cl = (v: number) => Math.min(1, Math.max(0, v));
    const ball = $(".ball > span"), line = $(".line"), bead = $(".line > i"), done = $(".line > b"), gate = $(".gate"), disc = $(".gate .disc"), big = $(".gate .ball"), said = $(".gate .was"), next = $(".gate .now"), nav = $(".nav nav"), mark = $(".nav .mark"), chapters = [...document.querySelectorAll<HTMLElement>("[data-chapter]")], photo = $(".photo");
    let y = scrollY, raf = 0, tx = 0, ty = 0, a = 0, b = 0, cur: string | undefined;
    const point = (name: string | undefined, jump = false) => { if (!nav || !mark || (name === cur && !jump)) return; cur = name; const l = name ? nav.querySelector<HTMLElement>(`[data-to="${name}"]`) : null; nav.querySelectorAll("[data-to]").forEach((e) => e.toggleAttribute("data-on", e === l)); mark.style.opacity = l ? "1" : "0"; if (l) { mark.style.width = l.offsetWidth + "px"; mark.style.transform = `translateX(${l.offsetLeft}px)`; } };
    const draw = () => {
      const h = innerHeight; if (ball) ball.style.transform = `rotate(${y * 0.12}deg)`;
      if (line && bead && done) { const r = line.getBoundingClientRect(), k = cl((h * 0.55 - r.top) / r.height), px = k * r.height; bead.style.transform = `translate(-50%, ${px - 14}px) rotate(${px * 1.6}deg)`; done.style.transform = `scaleY(${k})`; document.querySelectorAll<HTMLElement>(".job").forEach((j) => j.toggleAttribute("data-on", j.getBoundingClientRect().top < h * 0.56)); }
      if (gate && disc && big && said && next) { const r = gate.getBoundingClientRect(), k = cl(-r.top / (r.height - h)), g = cl((k - 0.16) / 0.56), e = g * g * (3 - 2 * g); big.style.transform = `rotate(${k * 540}deg) scale(${1 - cl((k - 0.1) / 0.12) * 0.5})`; big.style.opacity = String(1 - cl((k - 0.2) / 0.08)); disc.style.transform = `scale(${g > 0 ? 0.02 + e * 0.98 : 0})`; said.style.opacity = String(1 - cl((k - 0.1) / 0.14)); said.style.transform = `translateY(${-k * 60}px)`; const n = cl((k - 0.38) / 0.26), m = 1 - (1 - n) ** 3; next.style.opacity = String(m); next.style.transform = `translateY(${(1 - m) * 60}px) scale(${0.92 + m * 0.08})`; const inside = r.top < 0 && k > 0.42; root.toggleAttribute("data-deep", inside && ($(".own")?.getBoundingClientRect().bottom ?? 1) > 90); }
      if (chapters.length > 1) { const at = chapters.filter((c) => c.getBoundingClientRect().top < h * 0.45).pop(); point(at?.dataset.chapter || undefined); }
      if (photo) photo.style.transform = `perspective(1100px) rotateY(${a * 5}deg) rotateX(${-b * 4}deg)`;
    };
    const step = () => { raf = 0; const d = scrollY - y; y += less ? d : d * 0.14; a += (tx - a) * 0.07; b += (ty - b) * 0.07; if (Math.abs(d) < 0.3) y = scrollY; draw(); if (y !== scrollY || Math.abs(tx - a) + Math.abs(ty - b) > 0.002) raf = requestAnimationFrame(step); };
    const wake = () => { if (!raf) raf = requestAnimationFrame(step); }, move = (e: PointerEvent) => { tx = (e.clientX / innerWidth - 0.5) * 2; ty = (e.clientY / innerHeight - 0.5) * 2; wake(); }, fit = () => { point(cur, true); wake(); };
    const fixed = nav?.dataset.here; if (fixed) point(fixed, true); draw(); requestAnimationFrame(() => mark?.setAttribute("data-live", "")); addEventListener("scroll", wake, { passive: true }); addEventListener("resize", fit); document.fonts?.ready.then(fit); if (photo && !less && matchMedia("(hover: hover) and (pointer: fine)").matches) addEventListener("pointermove", move, { passive: true });
    const els = less ? [] : [...document.querySelectorAll<HTMLElement>("[data-in]")]; els.forEach((e) => { if (e.getBoundingClientRect().top > innerHeight * 0.95) e.dataset.in = "wait"; }); const io = new IntersectionObserver((r) => r.forEach((e) => { if (e.isIntersecting) { (e.target as HTMLElement).dataset.in = "yes"; io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" }); els.forEach((e) => io.observe(e));
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("scroll", wake); removeEventListener("resize", fit); removeEventListener("pointermove", move); };
  }, []);
  return null;
}
