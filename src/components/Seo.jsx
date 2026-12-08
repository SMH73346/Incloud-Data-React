import { useLocation } from 'react-router-dom';
import { SITE_URL } from '../data/site.js';

/**
 * React 19 hoists <title>, <meta> and <link> into <head> automatically.
 * Mirrors the tags the WordPress site outputs (it has no meta descriptions).
 */
export default function Seo({ title, description }) {
  const { pathname } = useLocation();
  const canonical = SITE_URL + (pathname.endsWith('/') ? pathname : `${pathname}/`);
  return (
    <>
      <title>{title}</title>
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />
      {description && <meta name="description" content={description} />}
      {description && <meta property="og:description" content={description} />}
    </>
  );
}
