/**
 * Treatment directory. The content for each specialty lives in src/data/treatment-content/, grouped by area;
 * this file fixes the order used across the site (menus, homepage, directory, footer).
 */
import type { Treatment } from './treatment-content/types';
import { heart } from './treatment-content/heart';
import { cancer } from './treatment-content/cancer';
import { transplant } from './treatment-content/transplant';
import { surgery } from './treatment-content/surgery';
import { specialty } from './treatment-content/specialty';

export type { Faq, Treatment } from './treatment-content/types';

const order = [
  'cardiology', 'heart-transplant', 'orthopedics', 'oncology', 'prostate-cancer', 'nephrology', 'liver-transplant',
  'multivisceral-transplant', 'bone-marrow-transplant', 'neurosurgery', 'gastroenterology', 'urology', 'pulmonology',
  'fertility-ivf', 'dental-ent',
];

const bySlug = new Map([...heart, ...cancer, ...transplant, ...surgery, ...specialty].map((item) => [item.slug, item]));
const brokenRelated = [...bySlug.values()].some((item) => item.related.some((slug) => !bySlug.has(slug)));
if (bySlug.size !== order.length || order.some((slug) => !bySlug.has(slug)) || brokenRelated) {
  throw new Error('Treatment order and treatment-content are out of sync.');
}

export const treatments: Treatment[] = order.map((slug) => bySlug.get(slug)!);

export const treatmentPath = (slug: string): string => '/treatments/' + slug;
