// Serves the pre-made copies from scripts/make-sizes.mjs instead of re-compressing on the fly.
const WIDTHS = [800, 1200, 1800, 2400];

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `/sized${src.replace(/\.(jpe?g|png)$/i, "")}-${w}.jpg`;
}
