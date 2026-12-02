import { Section } from "../components/Section";
import { home } from "../data/content";

export const Hero = () => (
  <Section id="home">
    <div className="eyebrow">{home.eyebrow}</div>
    <h1>
      {home.headline}
      <br />
      <em>{home.headlineEm}</em>
    </h1>
    <p>{home.intro}</p>
    <div className="ctas">
      <a className="btn solid" href="#contact">
        Contact me
      </a>
      <a className="btn ghost" href="#projects">
        See my work
      </a>
    </div>
  </Section>
);
