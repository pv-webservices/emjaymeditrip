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
  {
    name: 'air-ambulance',
    purpose: 'Homepage air ambulance band: shows that air ambulance transfers can be arranged.',
    placement: 'feature',
    orientation: 'landscape',
    traits: ['photoreal-detail'],
    widths: [640, 1024, 1536],
    prompt: 'Wide editorial photograph of a modern white air ambulance helicopter with a red medical stripe and a plain red cross, parked on the rooftop helipad of a contemporary hospital in India '
      + 'at golden hour, rotor blades still, side door open showing a stretcher and medical equipment inside. Two paramedics in dark flight suits and a doctor in a white coat '
      + 'stand calmly beside a wheeled stretcher. The helicopter sits in the right two-thirds of the frame; the left third is open evening sky over a softly blurred city skyline, leaving clean negative space. '
      + 'Eye-level, 35mm lens. ' + style,
  },
  // Specialty cards + specialty page heroes for the five specialties added from the client corrections doc.
  ...[
    ['bone-marrow-transplant', 'Close-up photograph of a clinician in a white coat holding a small rack of unlabelled blood sample tubes beside a microscope in a bright, clean haematology laboratory; '
      + 'a soft-focus model of a human bone cross-section on the bench. Calm, hopeful mood, no needles, no blood visible on skin.'],
    ['neurosurgery', 'Close-up photograph of the hands of a neurosurgeon in a white coat holding a detailed human brain and spine anatomy teaching model, '
      + 'with a softly blurred MRI scan on a lightbox in the background of a modern clinic.'],
    ['urology', 'Close-up photograph of a clinician in a white coat holding a human kidney and urinary tract anatomy teaching model, '
      + 'pointing gently at the bladder with a pen, in a bright modern consultation room.'],
    ['pulmonology', 'Close-up photograph of a clinician in a white coat holding a human lungs anatomy teaching model, with a stethoscope around the neck, '
      + 'a softly blurred chest X-ray on a lightbox behind, bright modern clinic.'],
    ['fertility-ivf', 'Photograph of a warm, hopeful consultation: a smiling Indian female fertility specialist in a white coat explaining a simple diagram on a tablet to a happy couple '
      + 'seen from over their shoulders, faces of the couple not visible, bright modern clinic with plants.'],
    // Added from the December client feedback.
    ['heart-transplant', 'Close-up photograph of the hands of a cardiac surgeon in a white coat holding a detailed human heart anatomy teaching model with visible major vessels, '
      + 'a softly blurred cardiac monitor and echo image in the background of a modern cardiac clinic.'],
    ['prostate-cancer', 'Photograph of a calm consultation: an Indian male urologist-oncologist in a white coat pointing with a pen to a male pelvic anatomy teaching model showing the prostate and bladder, '
      + 'a light-blue awareness ribbon pinned to his coat, an older patient seen from behind the shoulder, bright modern clinic.'],
    ['multivisceral-transplant', 'Close-up photograph of a transplant surgeon in a white coat holding a detailed human abdominal organs anatomy teaching model showing the small intestine, '
      + 'stomach, liver and pancreas, in a bright modern transplant clinic, softly blurred medical scans on a lightbox behind.'],
  ].map(([name, prompt]) => ({
    name,
    purpose: 'Specialty card image and specialty page hero.',
    placement: 'supporting',
    orientation: 'landscape',
    traits: [],
    widths: [480, 1024],
    prompt: prompt + ' Subject centred with comfortable margins so it survives a 4:3 or 1.4:1 crop. ' + style,
  })),
];
