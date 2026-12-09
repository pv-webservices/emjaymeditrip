/** Responsive WebP renditions available in public/images/<name>-<width>.webp */
const sets: Record<string, { widths: number[]; ratio: number }> = {
  'hero-welcome': { widths: [768, 1200, 1536], ratio: 1.5 },
  hero: { widths: [640, 960, 1440], ratio: 1.5 },
  coordinator: { widths: [480, 800], ratio: 2 / 3 },
  stay: { widths: [640, 1024], ratio: 1.5 },
  review: { widths: [640, 1024], ratio: 1.5 },
  consultation: { widths: [480, 768], ratio: 1.5 },
  hospital: { widths: [480, 768], ratio: 1.5 },
  travel: { widths: [480, 768], ratio: 1.5 },
  opinion: { widths: [480, 768], ratio: 1.5 },
  'bone-marrow-transplant': { widths: [480, 1024], ratio: 1.5 },
  neurosurgery: { widths: [480, 1024], ratio: 1.5 },
  urology: { widths: [480, 1024], ratio: 1.5 },
  pulmonology: { widths: [480, 1024], ratio: 1.5 },
  'fertility-ivf': { widths: [480, 1024], ratio: 1.5 },
  'heart-transplant': { widths: [480, 1024], ratio: 1.5 },
  'prostate-cancer': { widths: [480, 1024], ratio: 1.5 },
  'multivisceral-transplant': { widths: [480, 1024], ratio: 1.5 },
  'air-ambulance': { widths: [640, 1024, 1536], ratio: 1.5 },
};
const specialty = { widths: [320, 420], ratio: 1.4 };

/** Images with people: anchor crops to the top so heads are never cut. */
const topFocus = new Set(['hero', 'hero-welcome', 'coordinator', 'review', 'consultation', 'travel', 'opinion', 'bone-marrow-transplant', 'urology', 'pulmonology', 'fertility-ivf', 'prostate-cancer', 'multivisceral-transplant']);
export const photoFocus = (name: string): string | undefined => (topFocus.has(name) ? 'focus-top' : undefined);

export const photoSet = (name: string) => sets[name] ?? specialty;
