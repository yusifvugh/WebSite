export interface PointerNormalized {
  x: number;
  y: number;
}

export interface DepthLayerInput {
  x: number;
  y: number;
  intensity?: number;
  splitLayers?: boolean;
  reducedMotion?: boolean;
}

export interface DepthLayerResult {
  background: {
    tx: number;
    ty: number;
    scale: number;
    blurPx: number;
  };
  midground: {
    tx: number;
    ty: number;
    scale: number;
  };
  foreground: {
    tx: number;
    ty: number;
    scale: number;
    shadowX: number;
    shadowY: number;
  };
  tilt: {
    rotateX: number;
    rotateY: number;
  };
}

export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(Math.max(value, min), max);
}

export function lerp(current: number, target: number, factor: number): number {
  return current + (target - current) * clamp(factor, 0, 1);
}

export function normalizePointerOffset(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number }
): PointerNormalized {
  if (rect.width <= 0 || rect.height <= 0) {
    return { x: 0, y: 0 };
  }
  const relX = (clientX - rect.left) / rect.width;
  const relY = (clientY - rect.top) / rect.height;
  return {
    x: clamp((relX - 0.5) * 2, -1, 1),
    y: clamp((relY - 0.5) * 2, -1, 1),
  };
}

export function computeDepthLayers({
  x,
  y,
  intensity = 1,
  splitLayers = false,
  reducedMotion = false,
}: DepthLayerInput): DepthLayerResult {
  const safeX = reducedMotion ? 0 : clamp(x, -1, 1);
  const safeY = reducedMotion ? 0 : clamp(y, -1, 1);
  const factor = clamp(intensity, 0, 2);

  // Background stays anchored and slightly smaller than foreground cutout so the subject never shows a duplicate ghost silhouette
  return {
    background: {
      tx: Number((-2 * safeX * factor).toFixed(2)),
      ty: Number((-2 * safeY * factor).toFixed(2)),
      scale: 1,
      blurPx: splitLayers ? 6.5 : 0.4,
    },
    midground: {
      tx: Number((10 * safeX * factor).toFixed(2)),
      ty: Number((7 * safeY * factor + (splitLayers ? -6 : 0)).toFixed(2)),
      scale: splitLayers ? 1.04 : 1,
    },
    foreground: {
      tx: Number((4 * safeX * factor).toFixed(2)),
      ty: Number((3 * safeY * factor).toFixed(2)),
      scale: splitLayers ? 1.05 : 1.018,
      shadowX: Number((-10 * safeX * factor).toFixed(2)),
      shadowY: Number((18 - 6 * safeY * factor).toFixed(2)),
    },
    tilt: {
      rotateX: reducedMotion ? 0 : Number((-4 * safeY * factor).toFixed(2)),
      rotateY: reducedMotion ? 0 : Number((4.5 * safeX * factor).toFixed(2)),
    },
  };
}
