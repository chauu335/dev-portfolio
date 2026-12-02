import { numerals, sections } from "../data/content";

/**
 * Section nav: medallions on an arc at the left edge (a bottom bar on small screens).
 * Positions and fill are set from scroll position by useScrollDriver.
 */
export function ArcNav({ current }: { current: number }) {
  return (
    <nav className="arc" aria-label="Sections">
      <div className="arc-line" />
      {sections.map((s, i) => (
        <a key={s.id} className="medal" href={`#${s.id}`} aria-label={s.label} aria-current={i === current ? "true" : undefined}>
          <span className="pos">
            <span className="ring">{numerals[i]}</span>
            <span className="lbl">{s.label}</span>
          </span>
        </a>
      ))}
    </nav>
  );
}
