import type { ReactNode } from "react";

type Props = { id: string; part: string; shape: string; hue: number; side?: -1 | 0 | 1; dark?: boolean; project?: number; title?: boolean; children: ReactNode };

/** One stop of the scroll. The engine reads the data attributes to know what to draw, in which inks, and on which side of the text. */
export function Section({ id, part, shape, hue, side = 0, dark, project, title, children }: Props) {
  return (
    <section id={id} className={title ? "title" : undefined} data-v={part} data-shape={shape} data-hue={hue} data-side={side} data-dark={dark || undefined} data-p={project}>
      <div><div className="copy">{children}</div></div>
    </section>
  );
}

/** A chapter opener: the word itself is drawn in ink, with one plain line under it. */
export function Title({ id, hue, heading, dark, children }: { id: string; hue: number; heading: string; dark?: boolean; children: ReactNode }) {
  return <Section id={id} part={id} shape={`=${id.toUpperCase()}`} hue={hue} dark={dark} title><h2>{heading}</h2><p className="big">{children}</p></Section>;
}

export function Next({ at, to }: { at: string; to: string }) {
  return <div className="next"><span>{at}</span><button className="btn" type="button" data-step>{to}</button></div>;
}
