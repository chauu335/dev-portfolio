import { useEffect, useRef, useState } from "react";
import { Section } from "../components/Section";
import { numerals, projects, type Project } from "../data/content";
import { isReducedMotion } from "../hooks/useReducedMotion";

function Detail({ p }: { p: Project }) {
  return (
    <>
      <div className="frame-title">{p.title}</div>
      <div className="detail-meta">{p.context}</div>
      <div className="detail-row">
        <span>Stack</span>
        <span>
          {p.stack.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </span>
      </div>
      <div className="detail-row">
        <span>Summary</span>
        <span>{p.summary}</span>
      </div>
      {p.link && (
        <div className="detail-actions">
          <a className="btn ghost small" href={p.link.href} target="_blank" rel="noreferrer">
            {p.link.label}
          </a>
        </div>
      )}
    </>
  );
}

type Phase = "" | "closing" | "reopening";

export const Projects = () => {
  const [selected, setSelected] = useState(0); // highlighted in the list (changes immediately)
  const [shown, setShown] = useState(0); // content in the box (changes once the box has folded)
  const [phase, setPhase] = useState<Phase>("");
  const [minHeight, setMinHeight] = useState<number>();
  const boxRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const token = useRef(0);
  const timers = useRef<number[]>([]);

  // Reserve the tallest project's height so switching never shifts the layout.
  useEffect(() => {
    const measure = () => {
      const boxes = [...(measureRef.current?.children ?? [])] as HTMLElement[];
      setMinHeight(Math.max(...boxes.map((b) => b.offsetHeight)));
    };
    measure();
    document.fonts.ready.then(measure); // web fonts change text height once loaded
    addEventListener("resize", measure);
    const pending = timers.current;
    return () => {
      removeEventListener("resize", measure);
      pending.forEach(clearTimeout);
    };
  }, []);

  const choose = (i: number) => {
    if (i === selected) return;
    setSelected(i);
    const visible = boxRef.current?.closest("section")?.classList.contains("seen");
    if (isReducedMotion() || !visible) {
      setShown(i);
      setPhase("");
      return;
    }
    // fold to the centre line, swap content, unfold; a newer click cancels this one's later steps
    const t = ++token.current;
    setPhase("closing");
    timers.current.push(
      window.setTimeout(() => {
        if (t !== token.current) return;
        setShown(i);
        setPhase("reopening");
        timers.current.push(window.setTimeout(() => t === token.current && setPhase(""), 600));
      }, 260),
    );
  };

  return (
    <Section id="projects">
      <div className="proj">
        <div className="proj-left">
          <div className="eyebrow">III · Projects</div>
          <h2>
            Selected <em>work</em>
          </h2>
          <ul className="ruled proj-list">
            {projects.map((p, i) => (
              <li key={p.title}>
                <button aria-pressed={i === selected} onClick={() => choose(i)}>
                  <span className="num">{numerals[i]}</span>
                  <span className="t">{p.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="detail-cell">
          <div
            id="pDetail"
            ref={boxRef}
            className={`frame unfurl detail ${phase}`.trim()}
            style={{ minHeight }}
            aria-live="polite"
          >
            <Detail p={projects[shown]} />
          </div>
          <div className="detail-measure" ref={measureRef} aria-hidden="true">
            {projects.map((p) => (
              <div key={p.title} className="frame detail">
                <Detail p={p} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};
