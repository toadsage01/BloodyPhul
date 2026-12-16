/**
 * Scroll → garden mapping that reads the REAL section offsets, so the camera
 * never drifts when a section is taller than the viewport (mobile keyboards,
 * long taglines, footer height, etc.). Shared by GardenExperience (which
 * garden is active) and Garden3D CameraRig (where the camera stands).
 */

export type ScrollState = {
  /** garden the viewer is on / approaching */
  index: number;
  /** 0..1 travel between this garden and the next */
  progress: number;
};

const SECTION_BIAS = 0.45; // a garden activates once its top is 45% up the screen

export function gardenScrollState(ids: string[]): ScrollState {
  if (typeof document === "undefined") return { index: 0, progress: 0 };
  const vh = window.innerHeight || 1;
  const y = window.scrollY;

  const tops: number[] = [];
  let fallback = 0;
  for (const id of ids) {
    const el = document.getElementById(id);
    tops.push(el ? el.offsetTop : fallback);
    fallback = el ? el.offsetTop : fallback;
  }

  let index = 0;
  for (let k = tops.length - 1; k >= 0; k--) {
    if (y >= tops[k] - vh * SECTION_BIAS) {
      index = k;
      break;
    }
  }

  const here = tops[index];
  const next = index + 1 < tops.length ? tops[index + 1] : here + vh;
  const span = Math.max(1, next - here);
  const progress = Math.min(1, Math.max(0, (y - here) / span));
  return { index, progress };
}
