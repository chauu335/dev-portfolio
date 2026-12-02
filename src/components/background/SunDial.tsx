import type { ReactNode } from "react";
import { numerals } from "../../data/content";
import { C, polar, radial, rand, type Seg } from "./geometry";
import { WornFilter } from "./WornFilter";

// ------------------------------------------------------------------ geometry (computed once)

const RING_R = 288; // numeral ring radius: large, so only the numbers at the sides are on screen

const LONG_RAYS = Array.from({ length: 24 }, (_, i) => radial(121, 168 + rand(i * 4) * 22, i * 15, 1.6, 1));
const SHORT_RAYS = Array.from({ length: 72 }, (_, i) =>
  radial(121, 134 + rand(i + 300) * 22, i * 5 + 2.5, 0.9, 0.55 + rand(i + 7) * 0.35),
);
const RING_TICKS = Array.from({ length: 120 }, (_, i) => radial(104, i % 4 === 0 ? 118 : 115, i * 3));
const NUMERAL_TICKS = Array.from({ length: 120 }, (_, i) => radial(RING_R - 19, i % 10 === 0 ? RING_R - 10 : RING_R - 15, i * 3));
const NUMERALS = numerals.map((n, i) => {
  const deg = i * 30;
  const [x, y] = polar(RING_R, deg);
  return { n, x, y, deg };
});
// small specks around the dial, split into three groups that twinkle out of step
const SPARKS = [0, 1, 2].map((k) =>
  Array.from({ length: 20 }, (_, j) => {
    const i = j * 3 + k;
    const [x, y] = polar(150 + rand(i + 99) * 45, rand(i + 3) * 360);
    return { x, y, r: 0.4 + rand(i + 41) * 1.3 };
  }),
);

const lines = (segs: Seg[]) =>
  segs.map((s, i) => <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} strokeWidth={s.w} strokeOpacity={s.o} />);

// ------------------------------------------------------------------ shared defs per layer

function Defs({ p }: { p: string }) {
  return (
    <defs>
      <linearGradient id={`${p}-gold`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: "var(--metal-hi)" }} />
        <stop offset=".5" style={{ stopColor: "var(--metal-mid)" }} />
        <stop offset="1" style={{ stopColor: "var(--metal-lo)" }} />
      </linearGradient>
      <radialGradient id={`${p}-rayfade`} cx={C} cy={C} r="195" gradientUnits="userSpaceOnUse">
        <stop offset=".6" style={{ stopColor: "var(--ray)" }} />
        <stop offset="1" style={{ stopColor: "var(--metal-mid)", stopOpacity: 0 }} />
      </radialGradient>
      <radialGradient id={`${p}-face`} cx=".5" cy=".42" r=".65">
        <stop offset="0" style={{ stopColor: "var(--face0)" }} />
        <stop offset=".7" style={{ stopColor: "var(--face1)" }} />
        <stop offset="1" style={{ stopColor: "var(--face2)" }} />
      </radialGradient>
      <radialGradient id={`${p}-halo`} cx=".5" cy=".5" r=".5">
        <stop offset=".4" style={{ stopColor: "var(--ray)", stopOpacity: 0.22 }} />
        <stop offset="1" style={{ stopColor: "var(--ray)", stopOpacity: 0 }} />
      </radialGradient>
      <filter id={`${p}-glow`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="1.6" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <WornFilter id={`${p}-worn`} />
    </defs>
  );
}

function Layer({ p, children }: { p: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 500 500" aria-hidden="true">
      <Defs p={p} />
      {children}
    </svg>
  );
}

const worn = (p: string) => `url(#${p}-worn)`;

// ------------------------------------------------------------------ component

/**
 * The background sun dial, built as separate layers so the GPU can spin/fade each one
 * without redrawing it. The outer layer (rays, numeral ring) and the inner layer (gold rings)
 * spin in opposite directions; `.turn-outer` / `.turn-inner` are also turned by scroll.
 */
export function SunDial() {
  return (
    <div className="dial-layers">
      <div className="lay halo">
        <Layer p="sdh">
          <g filter={worn("sdh")}>
            <circle cx={C} cy={C} r="245" fill="url(#sdh-halo)" />
          </g>
        </Layer>
      </div>

      {SPARKS.map((group, k) => (
        <div key={k} className={`lay spk spk${k + 1}`}>
          <Layer p={`sds${k}`}>
            <g filter={worn(`sds${k}`)} style={{ fill: "var(--ray)" }}>
              {group.map((s, i) => (
                <circle key={i} cx={s.x} cy={s.y} r={s.r} />
              ))}
            </g>
          </Layer>
        </div>
      ))}

      <div className="lay turn-outer">
        <div className="lay ccw">
          <Layer p="sdo">
            <g filter={worn("sdo")}>
              {/* numeral ring */}
              <g fill="none" style={{ stroke: "var(--metal-mid)" }} strokeOpacity=".4">
                <circle cx={C} cy={C} r={RING_R - 19} strokeWidth=".8" />
                <circle cx={C} cy={C} r={RING_R + 9} strokeWidth=".6" />
                <circle cx={C} cy={C} r={RING_R + 21} strokeWidth=".4" strokeDasharray="1 4" />
                <g strokeWidth=".5">{lines(NUMERAL_TICKS)}</g>
              </g>
              <g
                style={{ fill: "var(--metal-mid)", fontFamily: "var(--f-num)" }}
                fillOpacity=".55"
                fontSize="12"
                letterSpacing="1"
                textAnchor="middle"
                dominantBaseline="central"
              >
                {NUMERALS.map(({ n, x, y, deg }) => (
                  <text key={n} x={x} y={y} transform={`rotate(${deg} ${x} ${y})`}>
                    {n}
                  </text>
                ))}
              </g>
              {/* dotted orbit + sun rays */}
              <circle
                cx={C} cy={C} r="184" fill="none" style={{ stroke: "var(--metal-mid)" }}
                strokeOpacity=".4" strokeWidth="1.2" strokeDasharray="0.5 5" strokeLinecap="round"
              />
              <g filter="url(#sdo-glow)">
                <g stroke="url(#sdo-rayfade)" strokeLinecap="round">
                  {lines(LONG_RAYS)}
                  {lines(SHORT_RAYS)}
                </g>
              </g>
            </g>
          </Layer>
        </div>
      </div>

      <div className="lay turn-inner">
        <div className="lay cw">
          <Layer p="sdi">
            <g filter="url(#sdi-glow)">
              <g fill="none" stroke="url(#sdi-gold)" filter={worn("sdi")}>
                <circle cx={C} cy={C} r="121" strokeWidth="2" />
                <circle cx={C} cy={C} r="118" strokeWidth=".6" strokeOpacity=".7" />
                <g strokeWidth=".4" strokeOpacity=".65">{lines(RING_TICKS)}</g>
                <circle cx={C} cy={C} r="103" strokeWidth="1.4" />
              </g>
            </g>
          </Layer>
        </div>
      </div>

      <div className="lay">
        <Layer p="sdf">
          <g filter={worn("sdf")}>
            <circle cx={C} cy={C} r="100" fill="url(#sdf-face)" />
            <circle cx={C} cy={C} r="92" fill="none" style={{ stroke: "var(--metal-mid)" }} strokeOpacity=".45" strokeWidth=".8" />
          </g>
        </Layer>
      </div>
    </div>
  );
}
