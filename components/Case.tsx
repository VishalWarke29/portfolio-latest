import type { Project } from "@/data/projects";
import { base, jobs } from "@/data/site";
import { Contact, Nav } from "@/components/Nav";
import { Motion } from "@/components/Motion";
import { Pause } from "@/components/Pause";
import { Stage } from "@/components/Stage";
export function Case({ p, next }: { p: Project; next: Project }) {
  const job = jobs.find((j) => j.company === p.at), dir = job ? "experience" : "projects";
  return (
    <><Nav here={dir} /><main id="main" className="case"><header><a className="back" href={`${base}/${dir}/`}>{job ? "Back to Experience" : "Back to Projects"}</a><h1>{p.name}</h1><p className="lead">{p.line}</p>{job && <p className="from">Built at {job.company} as {job.title}, {job.dates}</p>}</header>
      <figure className="big" data-tone={p.tone}><Stage slug={p.slug} /></figure><div className="cap"><p>{p.slug === "highway-planner" ? "A recorded run of the real planner, played back." : "A drawing of the idea. The measured numbers are below."}</p><Pause /></div>
      <div className="cols"><section data-in><h2>How it works</h2>{p.how.map((t) => <p key={t}>{t}</p>)}<h2>Good to know</h2><p>{p.limits}</p></section>
        <section data-in><h2>Measured</h2><dl>{p.measured.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl><h2>Built with</h2><p>{p.stack}</p>{p.repo && <p><a className="btn ghost" href={p.repo}>See the code</a></p>}</section></div>
      <a className="next" href={`${base}/${dir}/${next.slug}/`} data-in><span>{job ? "More from my jobs" : "Next project"}</span>{next.name}</a></main><Contact /><Motion /></>
  );
}
