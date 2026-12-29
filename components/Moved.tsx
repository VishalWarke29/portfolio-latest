import { base } from "@/data/site";

/** Old addresses, kept so links on past resumes still work. */
export function Moved({ to }: { to: string }) {
  const url = `${base}/#${to}`;
  return <main id="main" className="moved"><meta httpEquiv="refresh" content={`0;url=${url}`} /><p>This page moved. <a href={url}>Go to the portfolio</a></p></main>;
}
