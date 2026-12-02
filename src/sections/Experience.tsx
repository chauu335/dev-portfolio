import { Section } from "../components/Section";
import { experience, leadership } from "../data/content";

export const Experience = () => (
  <Section id="experience">
    <div className="eyebrow">IV · Experience</div>
    <h2>
      Professional <em>experience</em>
    </h2>
    <div className="timeline">
      {experience.map((e) => (
        <div key={e.role} className="entry">
          <div className="when">{e.when}</div>
          <div>
            <h3>{e.role}</h3>
            <div className="org">{e.org}</div>
            <ul>
              {e.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
    <div className="leadership">
      <div className="eyebrow">Leadership & community</div>
      {leadership.map((l) => (
        <div key={l.role} className="lead-row">
          <span>{l.when}</span>
          <span>
            {l.role} · {l.org}
          </span>
        </div>
      ))}
    </div>
  </Section>
);
