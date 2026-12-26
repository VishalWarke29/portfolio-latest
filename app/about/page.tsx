import { base } from "@/data/site";
export const metadata = { robots: { index: false } };
/** Old address, kept so links on past resumes still work. */
export default function Moved() { const to = `${base}/experience/`; return <main id="main" className="moved"><meta httpEquiv="refresh" content={`0;url=${to}`} /><p>This page moved. <a href={to}>Go to the portfolio</a></p></main>; }
