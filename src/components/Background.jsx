import { useEffect, useState } from 'react';
import { assetCandidates } from '../data/assets.js';

/** Resolves the first loadable URL for a manifest asset (used for CSS backgrounds). */
export function useAssetUrl(asset) {
  const candidates = asset ? assetCandidates(asset) : [];
  const [url, setUrl] = useState(candidates[0]);
  useEffect(() => {
    if (!asset) return undefined;
    let cancelled = false;
    const list = assetCandidates(asset);
    const tryAt = (i) => {
      if (i >= list.length) return;
      const probe = new Image();
      probe.onload = () => !cancelled && setUrl(list[i]);
      probe.onerror = () => tryAt(i + 1);
      probe.src = list[i];
    };
    tryAt(0);
    return () => {
      cancelled = true;
    };
  }, [asset]);
  return url;
}

/** Layered background: optional base colour, cover image, then colour overlay (Fresh Builder "fg-bg"). */
export default function Background({ image, color, overlay, position = '50% 50%' }) {
  const url = useAssetUrl(image);
  return (
    <span className="fg-bg" aria-hidden="true">
      {color && <span className="fg-bg-layer" style={{ backgroundColor: color }} />}
      {image && (
        <span
          className="fg-bg-layer fg-bg-image"
          style={{ backgroundImage: `url("${url}")`, backgroundPosition: position }}
        />
      )}
      {overlay && <span className="fg-bg-layer" style={{ backgroundColor: overlay }} />}
    </span>
  );
}
