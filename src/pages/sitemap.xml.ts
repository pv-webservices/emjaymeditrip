import type { APIRoute } from 'astro';
import { pageInfo } from '../data/site';
import { legal } from '../data/legal';
import { treatments, treatmentPath } from '../data/treatments';

export const GET: APIRoute = ({ site }) => {
  const legalPaths = Object.keys(legal).map((policy) => '/' + policy);
  const approved = import.meta.env.PUBLIC_LEGAL_APPROVED === 'true';
  const paths = [
    ...Object.keys(pageInfo).filter((path) => approved || !legalPaths.includes(path)),
    ...treatments.map((item) => treatmentPath(item.slug)),
  ];
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    paths.map((path) => '<url><loc>' + new URL(path, site).href + '</loc></url>').join('') +
    '</urlset>\n',
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
