import { Ball } from "@/components/Ball";
import { base, site } from "@/data/site";
export function Nav({ here }: { here?: "experience" | "projects" }) {
  return <header className="nav"><a href={`${base}/`} className="me"><Ball /><span>{site.name}</span></a><nav aria-label="Main" data-here={here}><i className="mark" aria-hidden="true" /><a href={`${base}/experience/`} data-to="experience" aria-current={here === "experience" ? "page" : undefined}>Experience</a><a href={`${base}/projects/`} data-to="projects" aria-current={here === "projects" ? "page" : undefined}>Projects</a><a href={site.resume}>Resume</a></nav><a href="#contact" className="btn small">Get in touch</a></header>;
}
export function Contact() {
  return <footer className="contact" id="contact" data-chapter=""><div data-in><h2>Let&apos;s talk</h2><p>I like hard problems that need a real answer.</p><a className="mail" href={`mailto:${site.email}`}>{site.email}</a><p className="links"><a href={site.github}>GitHub</a><a href={site.linkedin}>LinkedIn</a><a href={site.resume}>Resume</a></p></div></footer>;
}
