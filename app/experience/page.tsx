import type { Metadata } from "next";
import { Motion } from "@/components/Motion";
import { Contact, Nav } from "@/components/Nav";
import { Timeline } from "@/components/Timeline";
import { World } from "@/components/World";
import { base, site } from "@/data/site";
export const metadata: Metadata = { title: "Experience", description: "Where Vishal Warke has worked, newest first, and what he built in each job." };
export default function Experience() { return <><World /><Nav here="experience" /><main id="main"><section className="exp alone"><header><h1>Experience</h1><p>Where I have worked, newest first.</p></header><Timeline /><p className="more" data-in><a className="btn" href={site.resume}>Open my resume</a><a className="btn ghost" href={`${base}/projects/`}>Go to Projects</a></p></section></main><Contact /><Motion /></>; }
