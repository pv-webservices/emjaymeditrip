import { business } from './site';

export const legal = {
  'privacy-policy': [
    ['Information you choose to share', 'An initial enquiry asks for your name, email, phone number with country code, country, preferred specialty and a short message. Keep medical records, identity documents and financial information out of the initial enquiry. Ask our team how to share any files securely if a healthcare provider needs them.'],
    ['How enquiry details are used', 'We use enquiry details to respond, discuss the support you requested and coordinate agreed next steps. Where a provider needs information for an opinion or appointment, ask us which details are needed and how they will be shared.'],
    ['External services', 'If you choose to load the map or use a direct Google Maps or WhatsApp link, the relevant service processes that interaction under its own terms and privacy practices.'],
    ['Questions about your information', 'Contact ' + business.email + ' to ask how your enquiry information is handled or to request access, correction or deletion.'],
  ],
  'terms-and-conditions': [
    ['Scope of our service', 'Emjay Meditrip helps coordinate medical opinions, hospital appointments and practical travel arrangements. Hospitals, professionals and travel providers are responsible for the services they agree to provide.'],
    ['Preliminary opinions and estimates', 'A preliminary opinion or estimate helps you plan. Availability, eligibility, the treatment plan and charges may change after a hospital’s assessment. Ask the provider to confirm current terms and inclusions directly.'],
    ['Travel and arrangements', 'Confirm appointment and travel details before making reservations. Check entry requirements with the relevant authorities and review the terms of airlines, accommodation providers and other services you choose to book.'],
    ['Questions about these terms', 'Contact ' + business.email + ' before confirming arrangements if you need more information about the scope of our role or the details of a proposed service.'],
  ],
  disclaimer: [
    ['Medical support and coordination', 'Emjay Meditrip is a medical tourism consultancy. Qualified healthcare professionals are responsible for assessment, diagnosis, eligibility, treatment recommendations and clinical decisions.'],
    ['Educational information', 'Specialty pages provide general information to help you prepare for an enquiry. Discuss your individual situation, treatment decisions and fitness to travel with the healthcare professionals responsible for your care.'],
    ['Costs, timing and outcomes', 'Final costs, treatment timing, recovery and outcomes depend on the provider’s assessment and on individual circumstances. Ask your hospital or treating professional to explain risks, alternatives, estimates and follow-up in your own case.'],
    ['Urgent medical needs', 'If you need urgent medical care, contact local emergency services or your nearest appropriate medical facility.'],
  ],
} as const;
