// The Last 60 master canvas. The reusable engine draws in a vertical 1080 x 1920 world.
export const CANVAS = {
  width: 1080,
  height: 1920,
  cx: 540,
  cy: 960,
  safe: { x0: 90, x1: 990, y0: 220, y1: 1500 },
} as const;
