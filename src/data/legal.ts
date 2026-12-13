import { business } from './site';

/** Client-supplied wording; shown in the footer and at the top of the disclaimer page. */
export const medicalDisclaimer = 'EMJAY Meditrip provides medical tourism advisory and patient coordination services. Medical diagnosis, treatment recommendations, procedures and clinical decisions are made solely by qualified healthcare professionals and the treating hospitals.';

export const legal = {
  'privacy-policy': [
    ['Who we are', 'Emjay Meditrip is a medical tourism advisory and patient coordination service based in India. This policy explains how we handle information shared with us through this website, WhatsApp, email or phone.'],
    ['Information you choose to share', 'An enquiry asks for your name, email, phone or WhatsApp number, country, preferred specialty and a short message. You choose how to send it: on WhatsApp, or by email through our website. If you later share medical reports with our team, we use them so a specialist can review your case. Partnership enquiries ask for organisation and contact details.'],
    ['How we use your information', 'We use your details to respond to you, to request medical opinions and cost estimates from hospitals and specialists, and to coordinate appointments, medical visa letters, travel, accommodation and follow-up that you ask us to arrange.'],
    ['Sharing with hospitals and service providers', 'With your agreement, we share the information needed for your case with the hospitals and doctors reviewing it, and with providers you ask us to book, such as transport or accommodation. We do not sell your personal information.'],
    ['Third-party services', 'If you contact us on WhatsApp or by email, or use the website language translator (Google Translate), those services process that interaction under their own terms and privacy practices.'],
    ['Keeping your information safe', 'We take reasonable steps to protect the information you share and keep it only for as long as needed to support your enquiry, treatment journey and any legal obligations.'],
    ['Your choices and rights', 'You can ask us to access, correct or delete your information, or to stop contacting you, at any time by writing to ' + business.email + '.'],
  ],
  'terms-and-conditions': [
    ['Scope of our service', 'Emjay Meditrip provides medical tourism advisory and patient coordination services: medical opinion coordination, hospital selection, cost estimates, doctor appointments, medical visa guidance, airport pickup, accommodation, translation and follow-up. Hospitals, doctors and travel providers are responsible for the services they agree to provide.'],
    ['Preliminary opinions and estimates', 'A preliminary opinion or estimate helps you plan. Availability, eligibility, the treatment plan and charges may change after a hospital’s assessment. Ask the provider to confirm current terms and inclusions directly.'],
    ['Travel and arrangements', 'Confirm appointment and travel details before making reservations. Check visa and entry requirements with the relevant authorities and review the terms of airlines, accommodation providers and other services you choose to book.'],
    ['Questions about these terms', 'Contact ' + business.email + ' before confirming arrangements if you need more information about the scope of our role or the details of a proposed service.'],
  ],
  disclaimer: [
    ['Medical disclaimer', medicalDisclaimer],
    ['Information on this website', 'Specialty and hospital pages provide general information to help you prepare for an enquiry. They are not medical advice. Discuss your individual situation, treatment decisions and fitness to travel with the healthcare professionals responsible for your care.'],
    ['Costs, timing and outcomes', 'Final costs, treatment timing, recovery and outcomes depend on the provider’s assessment and on individual circumstances. Ask your hospital or treating doctor to explain risks, alternatives, estimates and follow-up in your own case.'],
    ['Urgent medical needs', 'If you need urgent medical care, contact local emergency services or your nearest appropriate medical facility.'],
  ],
} as const;
