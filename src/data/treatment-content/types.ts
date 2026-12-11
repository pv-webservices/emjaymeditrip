export type Faq = { question: string; answer: string };

/** [title, text] pair used for procedures and "why India" points; [label, value] for typical stays. */
export type Pair = [string, string];

export type Treatment = {
  slug: string;
  name: string;
  icon: string;
  /** Photo set in public/images (see src/data/images.ts). Specialties without one show an icon panel. */
  photo?: string;
  alt: string;
  /** Short card text (treatment cards and menus). */
  description: string;
  /** Page <title> (the site name is appended) and meta description, written around the main search terms. */
  seoTitle: string;
  seoDescription: string;
  overview: string;
  /** "What is …" paragraphs: what the specialty or procedure is and who it helps. */
  about: string[];
  /** Conditions commonly assessed or treated. */
  conditions: string[];
  /** Procedures and treatments available, [title, explanation]. */
  procedures: Pair[];
  /** Tests commonly used for diagnosis or evaluation. */
  diagnosis: string[];
  /** Typical stay, [procedure, duration]. Always confirmed by the hospital. */
  stay: Pair[];
  whyIndia: Pair[];
  prepare: string;
  faqs: Faq[];
  related: string[];
  /** A programme the client wants featured: shown as a highlighted band near the top of the page,
   *  and its matching procedure card (same title) is highlighted too. */
  highlight?: { label: string; title: string; text: string; points: string[]; cta: string };
};
