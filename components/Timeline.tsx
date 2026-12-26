import { Stage } from "@/components/Stage";
import { projects } from "@/data/projects";
import { base, jobs } from "@/data/site";
/** Experience: a dated line, newest first. No cards. What was built in a job stays inside that job. */
export function Timeline() {
  return (
    <div className="time"><div className="line" aria-hidden="true"><b /><i><s /><s /><s /></i></div>
      <ol>{jobs.map((j) => (
        <li key={j.company + j.title} className="job"><p className="when">{j.dates}<span>{j.place}</span></p>
          <div data-in><h3>{j.title}</h3><p className="co">{j.company}</p><p className="what">{j.what}</p><ul>{j.points.map((t) => <li key={t}>{t}</li>)}</ul>
            {j.built && <div className="built"><p>Built in this job</p>{j.built.map((s) => { const p = projects.find((q) => q.slug === s)!; return <a key={s} href={`${base}/experience/${s}/`} data-slug={s}><span className="pic" data-tone={p.tone}><Stage slug={s} rest /></span><span>{p.name}</span></a>; })}</div>}</div></li>))}
        <li className="job"><p className="when">Aug 2023 to Aug 2025<span>Los Angeles, CA</span></p><div data-in><h3>Master of Science</h3><p className="co">University of Southern California</p><p className="what">Electrical and Computer Engineering in Machine Learning and Data Science.</p></div></li></ol>
    </div>
  );
}
