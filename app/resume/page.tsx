import type { Metadata } from "next";
import { site } from "@/data/site";
export const metadata: Metadata = { title: "Resume", description: "The current resume of Vishal Warke." };
/** One address that never changes. It always forwards to the newest resume. */
export default function Resume() { return <main id="main" className="moved"><meta httpEquiv="refresh" content={`0;url=${site.resume}`} /><p>Opening the resume. <a href={site.resume}>Open it here</a></p></main>; }
