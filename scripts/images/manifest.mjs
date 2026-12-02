/**
 * Every generated image has one purpose and one placement. Authentic/existing project imagery is reused
 * everywhere else (specialty photos, consultation, hospital, travel, opinion).
 * `widths` are the responsive WebP renditions written to public/images/<name>-<width>.webp.
 */
const style = 'Natural editorial photography, soft daylight, calm and reassuring mood, realistic skin texture, '
  + 'clean composition, colour palette of warm whites with subtle fresh green and soft blue accents, '
  + 'no text, no logos, no watermarks, no signage lettering.';

export const imageTasks = [
  {
    name: 'hero-welcome',
    purpose: 'Homepage hero: communicates welcome, trust and medical travel to India at a glance.',
    placement: 'hero',
    orientation: 'landscape',
    traits: ['hero', 'multiple-subjects', 'interior'],
    widths: [768, 1200, 1536],
    prompt: 'Wide editorial photograph inside the bright, modern international patient lounge of a premium hospital in India. '
      + 'A warm Indian female patient-care coordinator in smart navy attire with a lanyard greets an international couple in their fifties who have just arrived with a small travel suitcase; '
      + 'she gestures welcomingly while the couple smiles, relieved. The people stand in the right half of the frame; the left 40% of the image is calm, softly out-of-focus architecture '
      + '(light wood, large windows, indoor plants) leaving clean negative space. Eye-level 35mm lens, shallow depth of field. ' + style,
  },
  {
    name: 'coordinator',
    purpose: 'Patient services / contact: the human support behind every enquiry.',
    placement: 'key-service',
    orientation: 'portrait',
    traits: [],
    widths: [480, 800],
    prompt: 'Portrait-orientation photograph of a friendly Indian patient-care coordinator, a woman in her thirties wearing a navy blazer and a slim headset, '
      + 'seated at a tidy desk with a laptop and notebook, smiling naturally while speaking with someone on a call. Bright office with plants and soft window light behind. '
      + 'Framed from mid-thigh up with breathing room above the head. ' + style,
  },
  {
    name: 'stay',
    purpose: '"Care beyond the hospital": accommodation and recovery support for patients and companions.',
    placement: 'supporting',
    orientation: 'landscape',
    traits: ['interior'],
    widths: [640, 1024],
    prompt: 'Photograph of a calm, comfortable serviced-apartment living room in India prepared for a recovering patient and a family companion: '
      + 'neutral linen sofa, a cup of tea on a side table, a light blanket, a large window with soft morning light and green trees outside, '
      + 'a small suitcase near the door. Warm, homely and clean, no people. ' + style,
  },
  {
    name: 'review',
    purpose: 'Free medical opinion / specialist review step: a specialist reviewing a case remotely.',
    placement: 'feature',
    orientation: 'landscape',
    traits: [],
    widths: [640, 1024],
    prompt: 'Photograph of an Indian specialist doctor in a white coat sitting at a desk in a modern clinic office, attentively reviewing generic medical scan images '
      + 'on a large monitor while taking notes, a video-call window visible but blurred on a second screen. Shot from a three-quarter angle, soft daylight. ' + style,
  },
];
