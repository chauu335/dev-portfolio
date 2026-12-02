import { profile } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";

export function TopBar() {
  const { reduced, toggle } = useReducedMotion();
  return (
    <header className="top">
      <a className="brand" href="#home">
        {profile.name}
        <small>{profile.role}</small>
      </a>
      <div className="top-right">
        <button className="btn ghost small motion" aria-pressed={reduced} onClick={toggle}>
          <span className="sw" aria-hidden="true" />
          Reduce motion: {reduced ? "On" : "Off"}
        </button>
        <a className="btn ghost small" href={profile.resume} download="Thomas_Ngo_resume.pdf" target="_blank" rel="noreferrer">
          <span className="wide-only">Download&nbsp;</span>CV
        </a>
      </div>
    </header>
  );
}
