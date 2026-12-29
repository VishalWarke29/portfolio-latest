import { Moved } from "@/components/Moved";
import { built, jobOf } from "@/data/ink";
import { projects } from "@/data/projects";
export const metadata = { robots: { index: false } };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <Moved to={built.some((p) => p.id === slug) ? slug : jobOf(slug)} />;
}
