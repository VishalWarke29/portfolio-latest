import { Moved } from "@/components/Moved";
import { jobOf, work } from "@/data/ink";
export const metadata = { robots: { index: false } };
export const dynamicParams = false;
export const generateStaticParams = () => work.flatMap((j) => (j.built ?? []).map((slug) => ({ slug })));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { return <Moved to={jobOf((await params).slug)} />; }
