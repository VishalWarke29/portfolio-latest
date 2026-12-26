import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { Motion } from "@/components/Motion";
import { Contact, Nav } from "@/components/Nav";
import { Pause } from "@/components/Pause";
import { World } from "@/components/World";
import { own } from "@/data/projects";
export const metadata: Metadata = { title: "Projects", description: "Projects by Vishal Warke, built outside his jobs, each with an animation of how it works and what was measured." };
export default function Projects() { return <><World deep /><Nav here="projects" /><main id="main"><section className="own alone"><div className="inner"><header><h1>Projects</h1><p>{own.length} projects, built outside my jobs.</p><Pause /></header><Gallery /></div></section></main><Contact /><Motion /></>; }
