import { Ball } from "@/components/Ball";
import { Gallery } from "@/components/Gallery";
import { Motion } from "@/components/Motion";
import { Contact, Nav } from "@/components/Nav";
import { Pause } from "@/components/Pause";
import { Timeline } from "@/components/Timeline";
import { World } from "@/components/World";
import { own } from "@/data/projects";
import { base, jobs, site, stats } from "@/data/site";
const ld = { "@context": "https://schema.org", "@type": "Person", name: site.name, url: site.url, email: site.email, jobTitle: "AI/ML and full-stack engineer", sameAs: [site.github, site.linkedin], alumniOf: "University of Southern California" };
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <World /><Nav />
      <main id="main">
        <section className="hero" data-chapter="">
          <div className="hi"><h1>Building ML systems that ship.</h1><p>I&apos;m Vishal Warke, an AI/ML and full-stack engineer. I build search, speech and agent systems, and the software around them.</p>
            <div className="doors"><a href="#experience"><b>Experience</b><span>{jobs.length} roles</span></a><a href="#projects" className="deep"><b>Projects</b><span>{own.length} built outside my jobs</span></a></div></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <figure className="photo"><img src={`${base}/images/profile/vishal.jpg`} width={1040} height={1299} alt="Vishal Warke, smiling, in a dark jacket with a city skyline behind him" fetchPriority="high" /><figcaption>Vishal Warke, USC</figcaption></figure>
        </section>
        <section className="exp" id="experience" data-chapter="experience"><header data-in><h2>Experience</h2><p>Where I have worked, newest first.</p></header>
          <dl className="stats" data-in>{stats.map(([a, b]) => <div key={a}><dt>{b}</dt><dd>{a}</dd></div>)}</dl><Timeline /></section>
        <div className="gate" id="projects" data-chapter="projects"><div className="pin"><div className="disc" /><Ball /><p className="was">That is my experience.<br />These are my projects.</p><div className="now"><h2>Projects</h2><p>{own.length} projects, built outside my jobs.</p></div></div></div>
        <section className="own"><div className="inner"><Gallery /><p className="more"><Pause /></p></div></section>
      </main>
      <Contact /><Motion />
    </>
  );
}
