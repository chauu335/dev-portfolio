import type { CSSProperties } from "react";
import { Dust } from "./Dust";
import { SunDial } from "./SunDial";
import { WornFilter } from "./WornFilter";

/**
 * Fixed background behind all content: gradient, sun dial, gold dust, grain and vignette.
 * On Home the dial is brighter and "breathes"; elsewhere it dims and holds still.
 */
export function Backdrop({ isHome }: { isHome: boolean }) {
  const dialStyle = { "--base": isHome ? 0.58 : 0.34, "--amp": isHome ? 1 : 0 } as CSSProperties;
  return (
    <>
      <div className="backdrop" />
      <div className="dial-wrap" style={dialStyle}>
        <SunDial />
      </div>
      <div className="fx dust-wrap">
        <Dust />
      </div>
      <div className="fx grain" />
      <div className="fx vignette" />

      {/* Worn-metal filter for HTML elements (arc nav), tuned for screen pixels and milder so numerals stay legible */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <WornFilter id="worn-ui" scale={2.6} patch={0.03} gain={2.2} offset={-0.25} />
      </svg>
    </>
  );
}
