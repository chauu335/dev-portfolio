// "Worn metal": roughens edges (displacement) and fades random patches (low-frequency noise mask),
// like an old engraving. Applied once per layer; layers are then only moved, never redrawn.

type Props = {
  id: string;
  /** edge roughness in user units */
  scale?: number;
  /** size of the faded patches (lower = bigger patches) */
  patch?: number;
  /** alpha = gain·noise + offset: lower offset = more fading */
  gain?: number;
  offset?: number;
  seed?: number;
};

export function WornFilter({ id, scale = 3.6, patch = 0.04, gain = 2.8, offset = -0.6, seed = 3 }: Props) {
  return (
    <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={seed} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={scale} xChannelSelector="R" yChannelSelector="G" result="d" />
      <feTurbulence type="fractalNoise" baseFrequency={patch} numOctaves={3} seed={seed + 5} result="m" />
      <feColorMatrix in="m" type="matrix" values={`0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  ${gain} 0 0 0 ${offset}`} result="mask" />
      <feComposite in="d" in2="mask" operator="in" />
    </filter>
  );
}
