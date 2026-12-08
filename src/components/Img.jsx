import { useState } from 'react';
import { assetCandidates } from '../data/assets.js';

/** <img> for a manifest asset; falls back to the live URL if the local copy is missing. */
export default function Img({ asset, alt = '', className = '', ...rest }) {
  const candidates = assetCandidates(asset);
  const [i, setI] = useState(0);
  return (
    <img
      src={candidates[i]}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => i < candidates.length - 1 && setI(i + 1)}
      {...rest}
    />
  );
}
