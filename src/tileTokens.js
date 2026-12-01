// Tegel palette for SVG tiles (mirrors the CSS tokens in index.css).
export const C = {
  bone: "#e4ddcf",
  boneLight: "#efe9dc",
  grout: "#bdb4a3",
  teal: "#1e4b55",
  tealDeep: "#163a42",
  ochre: "#d89a2b",
  red: "#b23a22",
  ink: "#1c1b18",
};

// A repeating border strip as a CSS background, for section edges.
export function stripBackground({ motif = "star", ground = C.teal, figure = C.ochre, dot = C.bone } = {}) {
  const parts = {
    star: `<rect width="100" height="100" fill="${ground}"/><path d="M50 12L88 50L50 88L12 50Z" fill="${figure}"/><path d="M50 30L70 50L50 70L30 50Z" fill="${ground}"/><circle cx="50" cy="50" r="8" fill="${dot}"/><path d="M0 0H18A18 18 0 0 1 0 18Z M100 0V18A18 18 0 0 1 82 0Z M100 100H82A18 18 0 0 1 100 82Z M0 100V82A18 18 0 0 1 18 100Z" fill="${dot}"/>`,
    band: `<rect width="100" height="100" fill="${ground}"/><path d="M60 0A60 60 0 0 1 0 60V40A40 40 0 0 0 40 0Z M40 100A60 60 0 0 1 100 40V60A40 40 0 0 0 60 100Z" fill="${figure}"/>`,
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${parts[motif]}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
