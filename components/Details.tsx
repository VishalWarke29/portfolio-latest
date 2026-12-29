import type { Detail } from "@/data/ink";

export function Details({ id, name, parts, repo }: { id: string; name: string; parts: Detail[]; repo?: string }) {
  return (
    <dialog id={`how-${id}`} aria-label={name}>
      <h2>{name}</h2>
      {parts.map((d) => (
        <div key={d.title}>
          {parts.length > 1 && <h3>{d.title}</h3>}
          <ul>{d.how.map((h) => <li key={h}>{h}</li>)}</ul>
          <dl>{d.measured.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <p><strong>The limit:</strong> {d.limits}</p>
        </div>
      ))}
      <div className="row">{repo && <a className="btn" href={repo}>Code on GitHub</a>}<button className="btn close" type="button">Close</button></div>
    </dialog>
  );
}
