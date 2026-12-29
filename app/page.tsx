import type { ReactNode } from "react";
import { Ink } from "@/components/Ink";
import { Next, Section, Title } from "@/components/Section";
import { Details } from "@/components/Details";
import { built, schools, work } from "@/data/ink";
import { base, site } from "@/data/site";

const long = (name: string) => (name.length > 16 ? "long" : undefined);
const HowItWorks = ({ id }: { id: string }) => <button className="btn" type="button" data-more={`how-${id}`}>How it works</button>;
const Row = ({ children }: { children: ReactNode }) => <div className="row">{children}</div>;

export default function Home() {
  return (
    <>
      <div id="night" aria-hidden="true" />
      <canvas id="gl" aria-hidden="true" />
      <div id="line" aria-hidden="true"><i /></div>
      <header>
        <a href="#home">Vishal<span className="wide-only">&nbsp;Warke</span></a>
        <nav aria-label="Main">
          <a href="#work">Work</a><a href="#projects">Projects</a><a href="#education">Education</a><a href="#contact">Contact</a>
          <button id="pause" type="button" aria-pressed="false">Pause</button>
        </nav>
      </header>
      <main id="main">
        <Section id="home" part="home" shape="=VISHAL WARKE" hue={0}>
          <h1>I’m Vishal Warke. I build search, speech and agent systems, and the software around them.</h1>
          <div className="intro">
            <p>Most recently Founding Engineer at Tuuin AI. Before that, my legal search system cut attorneys’ manual research time by 40%.</p>
            <Row><a className="btn solid" href={site.resume}>Resume</a><a className="btn" href="#projects">Projects</a></Row>
            <p className="scroll">
              <svg width="16" height="22" viewBox="0 0 16 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 2v18M2 14l6 6 6-6" /></svg>
              Scroll to blow the ink away
            </p>
          </div>
        </Section>

        <Title id="work" hue={1} heading="Six jobs, newest first.">Virtual try-on, legal AI, plant recommendations and data for a large bank.</Title>
        {work.map((j, i) => (
          <Section key={j.id} id={j.id} part="work" shape={j.shape} hue={j.hue} side={i % 2 ? -1 : 1}>
            <h2 className={long(j.company)}>{j.company}</h2>
            <p className="who">{j.title}, {j.place}<br />{j.dates}</p>
            <p className="big">{j.lead}</p>
            <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
            {j.details.length > 0 && <Row><HowItWorks id={j.id} /></Row>}
            <Next at={`Job ${i + 1} of ${work.length}`} to={i < work.length - 1 ? "Next job" : "Projects"} />
          </Section>
        ))}

        <Title id="projects" hue={7} heading={`${built.length} projects I built on my own.`} dark>Each one ends with a number I could check.</Title>
        {built.map((p, i) => (
          <Section key={p.id} id={p.id} part="projects" shape={p.shape} hue={p.hue} side={1} dark project={i}>
            <p className="number" aria-hidden="true">{p.number}</p>
            <h2 className={long(p.name)}>{p.name}</h2>
            <p className="big">{p.lead}</p>
            <p className="who">{p.result}</p>
            <Row><HowItWorks id={p.id} />{p.repo && <a className="btn" href={p.repo}>Code on GitHub</a>}</Row>
            <Next at={`Project ${i + 1} of ${built.length}`} to={i < built.length - 1 ? "Next project" : "Education"} />
          </Section>
        ))}

        <Title id="education" hue={9} heading="Two degrees.">Electronics first, then machine learning.</Title>
        {schools.map((s, i) => (
          <Section key={s.id} id={s.id} part="education" shape={s.shape} hue={s.hue} side={i % 2 ? -1 : 1}>
            <h2 className="long">{s.name}</h2>
            <p className="big">{s.degree}</p>
            <p className="who">{s.focus && <>{s.focus}<br /></>}{s.dates}</p>
            <p>Courses</p>
            <ul className="tags">{s.courses.map((c) => <li key={c}>{c}</li>)}</ul>
            <Next at={`Degree ${i + 1} of ${schools.length}`} to={i < schools.length - 1 ? "Next degree" : "Contact me"} />
          </Section>
        ))}

        <Section id="contact" part="contact" shape="=HELLO" hue={0} side={1}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}/images/profile/vishal.jpg`} alt="Vishal Warke" width={84} height={104} />
          <h2>Let’s talk</h2>
          <p className="big">I like problems where you can check the answer. If you have one, write to me.</p>
          <p className="who">{site.email}</p>
          <Row>
            <a className="btn solid" href={`mailto:${site.email}`}>Email me</a><a className="btn" href={site.resume}>Resume</a><a className="btn" href={site.github}>GitHub</a><a className="btn" href={site.linkedin}>LinkedIn</a>
          </Row>
        </Section>
      </main>
      <div id="bar">
        <div id="list" role="group" aria-label="Choose a project">{built.map((p) => <button key={p.id} className="chip" type="button" aria-pressed="false">{p.name}</button>)}</div>
      </div>
      {work.filter((j) => j.details.length).map((j) => <Details key={j.id} id={j.id} name={j.company} parts={j.details} />)}
      {built.map((p) => <Details key={p.id} id={p.id} name={p.name} parts={[p.detail]} repo={p.repo} />)}
      <Ink />
    </>
  );
}
