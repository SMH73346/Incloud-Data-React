import manifest from './assets.json';

const useRemote = import.meta.env.VITE_REMOTE_ASSETS === 'true';

/** key -> { local, remote, fallback } */
export const assets = Object.fromEntries(manifest.assets.map((a) => [a.key, a]));

/** Preferred URL for an asset key (local copy unless VITE_REMOTE_ASSETS=true). */
export function assetUrl(key) {
  const a = assets[key];
  if (!a) throw new Error(`Unknown asset "${key}"`);
  return useRemote ? a.remote : a.local;
}

/** Ordered list of URLs to try for an asset key. */
export function assetCandidates(key) {
  const a = assets[key];
  return [useRemote ? a.remote : a.local, a.remote, a.fallback].filter(
    (u, i, arr) => u && arr.indexOf(u) === i,
  );
}
