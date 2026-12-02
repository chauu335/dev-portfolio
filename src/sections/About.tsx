import { Section } from "../components/Section";
import { about } from "../data/content";

export const About = () => (
  <Section id="about" innerClassName="two">
    <div>
      <div className="eyebrow">II · About</div>
      <h2>
        Approaching software with <em>quality and accessibility</em> in mind
      </h2>
      {about.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <div className="edu">{about.education}</div>
    </div>
    <div className="frame unfurl">
      <div className="frame-title">Disciplines</div>
      <ul className="ruled">
        {about.skills.map(({ group, items }) => (
          <li key={group} className="skill-row">
            <b>{group}</b>
            <div>
              {items.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);
