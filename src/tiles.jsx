// Tegel tile motifs, drawn on a 100×100 cell. Every motif keeps its edge
// crossings at the midpoint of each side (40–60) and a quarter-dot in every
// corner, so tiles reconnect into one pattern whichever way they are turned.

import { C } from "./tileTokens.js";


const CORNERS = (fill, r = 14) => (
  <g fill={fill}>
    <path d={`M0 0H${r}A${r} ${r} 0 0 1 0 ${r}Z`} />
    <path d={`M100 0V${r}A${r} ${r} 0 0 1 ${100 - r} 0Z`} />
    <path d={`M100 100H${100 - r}A${r} ${r} 0 0 1 100 ${100 - r}Z`} />
    <path d={`M0 100V${100 - r}A${r} ${r} 0 0 1 ${r} 100Z`} />
  </g>
);

const MOTIFS = {
  // Flat geometric pieces (hero floor): one bold shape per tile, no ornament.
  quarter: ({ ground, figure }) => (
    <>
      <rect width="100" height="100" fill={ground} />
      <path d="M0 0H100A100 100 0 0 1 0 100Z" fill={figure} />
    </>
  ),
  semi: ({ ground, figure }) => (
    <>
      <rect width="100" height="100" fill={ground} />
      <path d="M0 100A50 50 0 0 1 100 100Z" fill={figure} />
    </>
  ),
  diag: ({ ground, figure }) => (
    <>
      <rect width="100" height="100" fill={ground} />
      <path d="M100 0V100H0Z" fill={figure} />
    </>
  ),
  arch: ({ ground, figure, dot }) => (
    <>
      <rect width="100" height="100" fill={ground} />
      <path d="M0 100V50A50 50 0 0 1 100 50V100Z" fill={figure} />
      <circle cx="50" cy="50" r="14" fill={dot} />
    </>
  ),
  // Truchet band: two quarter-rings that join neighbours into a meander.
  band: ({ ground, figure, dot }) => (
    <>
      <rect width="100" height="100" fill={ground} />
      <g fill={figure}>
        <path d="M60 0A60 60 0 0 1 0 60V40A40 40 0 0 0 40 0Z" />
        <path d="M40 100A60 60 0 0 1 100 40V60A40 40 0 0 0 60 100Z" />
      </g>
      {CORNERS(dot)}
    </>
  ),
  // Classic tegel: diamond, centre bead, corner dots.
  star: ({ ground, figure, dot }) => (
    <>
      <rect width="100" height="100" fill={ground} />
      <path d="M50 12L88 50L50 88L12 50Z" fill={figure} />
      <path d="M50 30L70 50L50 70L30 50Z" fill={ground} />
      <circle cx="50" cy="50" r="8" fill={dot} />
      {CORNERS(dot, 18)}
    </>
  ),
  // Four petals around a bead.
  petal: ({ ground, figure, dot }) => (
    <>
      <rect width="100" height="100" fill={ground} />
      <g fill={figure}>
        <path d="M50 50C50 26 64 8 92 8C92 36 74 50 50 50Z" />
        <path d="M50 50C26 50 8 36 8 8C36 8 50 26 50 50Z" />
        <path d="M50 50C50 74 36 92 8 92C8 64 26 50 50 50Z" />
        <path d="M50 50C74 50 92 64 92 92C64 92 50 74 50 50Z" />
      </g>
      <circle cx="50" cy="50" r="7" fill={dot} />
    </>
  ),
  // Half-diagonal with a quarter disc.
  half: ({ ground, figure, dot }) => (
    <>
      <rect width="100" height="100" fill={ground} />
      <path d="M0 0H100L0 100Z" fill={figure} />
      <path d="M100 100H62A38 38 0 0 1 100 62Z" fill={dot} />
    </>
  ),
  // Full ring through the edge midpoints.
  ring: ({ ground, figure, dot }) => (
    <>
      <rect width="100" height="100" fill={ground} />
      <circle cx="50" cy="50" r="30" fill="none" stroke={figure} strokeWidth="20" />
      <circle cx="50" cy="50" r="9" fill={dot} />
      {CORNERS(dot)}
    </>
  ),
};

export function Tile({ motif = "band", ground = C.teal, figure = C.ochre, dot = C.bone, className, style }) {
  const Motif = MOTIFS[motif];
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden="true" focusable="false" shapeRendering="geometricPrecision">
      <Motif ground={ground} figure={figure} dot={dot} />
    </svg>
  );
}
