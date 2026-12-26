import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Case } from "@/components/Case";
import { World } from "@/components/World";
import { work } from "@/data/projects";
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => work.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { slug } = await params, p = work.find((x) => x.slug === slug); return p ? { title: `${p.name} at ${p.at}`, description: p.line } : {}; }
export default async function Page({ params }: P) { const { slug } = await params, i = work.findIndex((x) => x.slug === slug); if (i < 0) notFound(); return <><World /><Case p={work[i]} next={work[(i + 1) % work.length]} /></>; }
