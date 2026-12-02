/**
 * Central image-generation configuration.
 * Change model names, quality tiers or sizes here — the generator and router read only from this file.
 * The OpenAI key is read from the OPENAI_API_KEY environment variable at run time and never stored in code.
 */
export const imageConfig = {
  endpoint: 'https://api.openai.com/v1/images/generations',
  models: {
    default: process.env.IMAGE_MODEL_FLARE || 'gpt-image-2.5-flare',
    premium: process.env.IMAGE_MODEL_SUNBURST || 'gpt-image-2.5-sunburst',
  },
  quality: {
    default: process.env.IMAGE_QUALITY_DEFAULT || 'medium',
    premium: process.env.IMAGE_QUALITY_PREMIUM || 'high',
  },
  sizes: {
    square: '1024x1024',
    landscape: '1536x1024',
    portrait: '1024x1536',
  },
  /** Raw API output (not published). */
  cacheDir: '.image-cache',
  /** Optimized WebP output served by the site. */
  outputDir: 'public/images',
  webpQuality: 78,
  timeoutMs: 180_000,
};

/** Traits that justify the premium model (precision, complexity or high-visibility placement). */
const PREMIUM_TRAITS = new Set([
  'hero', 'banner', 'multiple-subjects', 'photoreal-detail', 'interior', 'architecture',
  'reference-image', 'person-consistency', 'product-consistency', 'brand-placement', 'complex-lighting',
]);
/** Placements whose images are client-facing focal points and deserve high quality. */
const HIGH_QUALITY_PLACEMENTS = new Set(['hero', 'banner', 'key-service', 'feature']);

/**
 * Pick model + quality + size automatically from the task description.
 * Premium model only when at least one premium trait is present (or the task explicitly escalates
 * after an insufficient Flare result); otherwise Flare.
 */
export function routeImageTask(task) {
  const traits = task.traits ?? [];
  const usePremium = task.escalate === true || traits.some((trait) => PREMIUM_TRAITS.has(trait));
  const highQuality = HIGH_QUALITY_PLACEMENTS.has(task.placement) || traits.includes('detail-sensitive');
  return {
    model: usePremium ? imageConfig.models.premium : imageConfig.models.default,
    quality: highQuality ? imageConfig.quality.premium : imageConfig.quality.default,
    size: imageConfig.sizes[task.orientation] ?? imageConfig.sizes.landscape,
  };
}
