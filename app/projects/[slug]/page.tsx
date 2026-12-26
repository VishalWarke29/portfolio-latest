import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Case } from "@/components/Case";
import { World } from "@/components/World";
import { own, projects } from "@/data/projects";
import { base } from "@/data/site";
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { slug } = await params, p = projects.find((x) => x.slug === slug); return p ? { title: p.name, description: p.line, ...(p.at ? { robots: { index: false } } : {}) } : {}; }
export default async function Page({ params }: P) {
  const { slug } = await params, p = projects.find((x) => x.slug === slug); if (!p) notFound();
  if (p.at) { const to = `${base}/experience/${slug}/`; return <main id="main" className="moved"><meta httpEquiv="refresh" content={`0;url=${to}`} /><p>This was built in a job, so it is under Experience. <a href={to}>Open {p.name}</a></p></main>; }
  const i = own.indexOf(p); return <><World deep /><Case p={p} next={own[(i + 1) % own.length]} /></>;
}
