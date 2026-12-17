import { useEffect, useState } from 'react';

const FALLBACK_SVG_NOISE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`;

export function NoiseOverlay() {
  const [tileUrl, setTileUrl] = useState<string>(FALLBACK_SVG_NOISE);

  useEffect(() => {
    try {
      const size = 160;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const imageData = ctx.createImageData(size, size);
      const data = imageData.data;

      // Deterministic pseudo-random LCG for crisp monochrome analog film grain
      let seed = 42197;
      for (let i = 0; i < data.length; i += 4) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const v = (seed >>> 24) & 0xff;
        data[i] = v;
        data[i + 1] = v;
        data[i + 2] = v;
        data[i + 3] = 255;
      }

      ctx.putImageData(imageData, 0, 0);
      const dataUrl = canvas.toDataURL('image/png');
      setTileUrl(`url("${dataUrl}")`);
    } catch {
      // Retain SVG noise fallback
    }
  }, []);

  return (
    <div
      data-testid="global-noise-overlay"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 select-none overflow-hidden"
      style={{
        backgroundImage: tileUrl,
        backgroundRepeat: 'repeat',
        backgroundSize: '160px 160px',
        mixBlendMode: 'overlay',
        opacity: 0.065,
      }}
    />
  );
}
