import { gauss, rand } from "./geometry";
import { WornFilter } from "./WornFilter";

// Still gold dust in a band from top-left to bottom-right (viewBox 1600×1000, covering the screen).
// Three layers, each faded as a whole, so the specks twinkle without ever being redrawn.
const GROUPS = [0, 1, 2].map((k) =>
  Array.from({ length: 140 }, (_, j) => {
    const i = j * 3 + k;
    const t = rand(i + 2000) * 1.1 - 0.05; // position along the diagonal
    const off = gauss(i + 4000) * 120; // spread across the band
    const big = rand(i + 6000) < 0.07;
    return {
      x: t * 1600 - 0.53 * off,
      y: t * 1000 + 0.85 * off,
      r: big ? 1.6 + rand(i) * 1.8 : 0.5 + rand(i + 1) * 1.2,
      a: 0.3 + rand(i + 9) * 0.7,
      big,
    };
  }),
);

export function Dust() {
  return (
    <>
      {GROUPS.map((group, k) => (
        <div key={k} className={`dust-layer tw${k + 1}`}>
          <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <WornFilter id={`dust${k}-worn`} scale={2.6} patch={0.02} seed={5 + k} />
            </defs>
            <g filter={`url(#dust${k}-worn)`} style={{ fill: "var(--ray)" }}>
              {group.map((s, i) => (
                <g key={i}>
                  {s.big && <circle cx={s.x} cy={s.y} r={s.r * 4} fillOpacity={s.a * 0.14} />}
                  <circle cx={s.x} cy={s.y} r={s.r} fillOpacity={s.a} />
                </g>
              ))}
            </g>
          </svg>
        </div>
      ))}
    </>
  );
}
