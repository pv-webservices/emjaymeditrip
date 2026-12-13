export const business = {
  name: 'Emjay Meditrip',
  phone: '+91 8699903616',
  tel: 'tel:+918699903616',
  email: 'emjaymeditrip@gmail.com',
  whatsapp: 'https://wa.me/918699903616',
  address: 'India',
} as const;

export const mailto = (subject: string): string => 'mailto:' + business.email + '?subject=' + encodeURIComponent(subject);

export const socialProfiles = [
  { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/emja.ymeditrip/' },
  { icon: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/people/Emjaymeditrip/61596394092790/' },
  { icon: 'x', label: 'X', href: 'https://x.com/emjaymeditnthe' },
  { icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@emjaymeditrip' },
  // Add LinkedIn here once the client shares the profile URL (icon already exists in public/social-icons).
];

export const pageInfo = {
  '/': ['Home', 'Medical Tourism Company in India for International Patients', 'Emjay Meditrip is a medical tourism company in India: free medical opinions, top accredited hospitals, cost estimates, medical visa help and air ambulance support.'],
  '/about': ['About us', 'About Our Medical Travel Consultancy', 'Meet Emjay Meditrip, an India-based medical tourism consultancy, and learn how we support international patients.'],
  '/treatments': ['Treatments', 'Medical Treatment in India for International Patients', 'Medical treatment in India across fifteen specialties: heart surgery, cancer treatment, organ transplants, joint replacement, spine surgery, IVF and more. Free opinion.'],
  '/howwework': ['How We Work', 'How Medical Travel to India Works', 'Follow the steps from your first medical enquiry to specialist review, treatment planning, travel and hospital consultation in India.'],
  '/hospitals': ['Hospitals', 'Best Hospitals in India for International Patients', 'Compare leading hospitals in India for international patients: Medanta, Fortis, Artemis, Max, Apollo and MGM Healthcare. See specialties and doctors, and request estimates.'],
  '/doctors': ['Doctors', 'Top Specialist Doctors in India by Specialty', 'Find senior doctors in India by specialty and hospital: heart, cancer, transplant, orthopaedics, neurosurgery, IVF and more. Request an opinion or appointment.'],
  '/patient-services': ['Patient Services', 'International Patient Services in India', 'Get help coordinating medical opinions, hospital appointments, travel, accommodation and practical support during your stay in India.'],
  '/faq': ['FAQ', 'Medical Tourism FAQs', 'Find answers about medical opinions, hospital selection, cost estimates, medical travel and accommodation for international patients in India.'],
  '/partner-with-us': ['Partner With Us', 'Partner With Emjay Meditrip', 'Hospitals, clinics, facilitators, insurers and travel partners can work with Emjay Meditrip to support international patients travelling to India.'],
  '/contact': ['Contact', 'Contact Our Medical Travel Team', 'Contact Emjay Meditrip in India on WhatsApp, email or phone for medical travel coordination.'],
  '/free-medical-opinion': ['Free Medical Opinion', 'Request a Free Medical Opinion', 'Start an enquiry for a preliminary medical opinion from an appropriate specialist in India and learn what to prepare for a review.'],
  '/privacy-policy': ['Privacy Policy', 'Privacy Policy', 'Read the Emjay Meditrip privacy policy for website enquiries and medical travel coordination.'],
  '/terms-and-conditions': ['Terms and Conditions', 'Terms and Conditions', 'Read the terms for using the Emjay Meditrip website and requesting medical travel coordination.'],
  '/disclaimer': ['Medical Disclaimer', 'Medical Disclaimer', 'Understand the scope of Emjay Meditrip’s medical travel coordination and the role of your treating healthcare team.'],
} as const;
export type PagePath = keyof typeof pageInfo;

export const enquiry = '/free-medical-opinion';
export const navigation: PagePath[] = ['/', '/about', '/treatments', '/hospitals', '/doctors', '/patient-services', '/partner-with-us', '/contact'];

/** Patient services, as listed by the client: service and what we explain/do. */
export const support = [
  { icon: 'stethoscope', title: 'Medical opinion coordination', text: 'We forward your reports to the relevant specialists in India and share their preliminary opinion with you.' },
  { icon: 'hospital', title: 'Hospital selection', text: 'We help you compare suitable hospitals by specialty, accreditation, location and practical needs.' },
  { icon: 'wallet', title: 'Cost estimates', text: 'We coordinate treatment estimates from hospitals and help you understand what each estimate includes.' },
  { icon: 'calendar', title: 'Doctor appointments', text: 'We arrange consultations with the specialist and confirm where to go, when to arrive and what to bring.' },
  { icon: 'stamp', title: 'Medical visa assistance', text: 'We guide you on the documents and process for a medical visa, including the hospital invitation letter.' },
  { icon: 'plane', title: 'Airport pickup', text: 'We coordinate your arrival in India and transport from the airport to your accommodation or hospital.' },
  { icon: 'bed', title: 'Accommodation', text: 'We help arrange suitable accommodation near the hospital for you and anyone travelling with you.' },
  { icon: 'languages', title: 'Translation', text: 'We arrange language assistance so you can communicate clearly with doctors and hospital staff.' },
  { icon: 'headset', title: 'Follow-up', text: 'We coordinate communication with your treating team after treatment, including after you return home.' },
];

export const journey = [
  { icon: 'clipboard', title: 'Send an enquiry', text: 'Share your contact details and the kind of care you’re looking for.', detail: 'Start with your country, preferred specialty and a short description of what you need. If a specialist needs records, agree on a secure way to share them before sending anything.' },
  { icon: 'users', title: 'Specialist review', text: 'We help you request a medical opinion, treatment plan and estimate.', detail: 'We coordinate a preliminary review and discuss suitable hospitals. Ask which consultations, tests and procedures an estimate covers, since the provider can revise it after an in-person assessment.' },
  { icon: 'plane', title: 'Travel to India', text: 'Arrange travel support, accommodation and your hospital visit.', detail: 'Once appointments are confirmed, discuss arrival support, local transport and nearby accommodation. Confirm visa and entry requirements with the relevant authorities before booking.' },
  { icon: 'hospital', title: 'Meet your specialist', text: 'Attend your consultation and discuss next steps with your care team.', detail: 'Your specialist explains the plan, alternatives and recovery considerations after assessing you. We help coordinate appointments, practical arrangements during your stay and any follow-up appointments the clinical team advises.' },
];

export const faqs = [
  { group: 'Medical consultations', question: 'How do I request a medical opinion?', answer: 'Start on the free medical opinion page or call our team. Share your contact details, country, preferred specialty and a brief description of the support you need.', link: ['/free-medical-opinion', 'Free medical opinion'] },
  { group: 'Treatment costs', question: 'Can I get a treatment cost estimate before I travel?', answer: 'We can help request a preliminary estimate from the hospital. Ask what is included and allow for changes if assessment, tests or the treatment plan differ after you arrive.' },
  { group: 'Hospital selection', question: 'How do you help me choose a hospital?', answer: 'We discuss your specialty, preferred location and practical needs. We can help you ask about the appropriate care team, applicable accreditation and appointment availability.', link: ['/hospitals', 'Hospitals we work with'] },
  { group: 'Medical travel', question: 'Will you assist with travel arrangements?', answer: 'We can help coordinate airport arrival, accommodation and local transport around your appointments. Confirm travel and entry requirements with the appropriate authorities before booking.', link: ['/patient-services', 'International patient services'] },
  { group: 'Medical travel', question: 'Can you arrange an air ambulance?', answer: 'Yes. If a patient is too unwell to travel on a scheduled flight, we help arrange an air ambulance with a medical team on board and coordinate admission with the hospital in India. Share the patient’s condition and location on WhatsApp so we can check options and costs.', link: ['/contact', 'Contact our team'] },
  { group: 'Accommodation', question: 'Can a family member accompany me?', answer: 'Tell us who plans to travel with you so we can discuss accommodation and transport needs. Check the hospital’s visitor rules and each traveller’s entry requirements before booking.' },
  { group: 'General enquiries', question: 'How do I contact Emjay Meditrip?', answer: 'Message us on WhatsApp at +91 8699903616, email emjaymeditrip@gmail.com or use the WhatsApp and email buttons on our contact page.', link: ['/contact', 'Contact details'] },
  { group: 'Treatment planning', question: 'What information do I need for my first enquiry?', answer: 'Share your name, email, phone number with country code, country, preferred specialty and a short message. You can send your enquiry on WhatsApp or by email. If you have recent medical reports, share them with our team in the WhatsApp or email conversation so the specialist can review your case sooner. Keep passport details out of your first enquiry.' },
  { group: 'Patient assistance', question: 'What support can I request after treatment?', answer: 'Speak with your treating team about discharge instructions and follow-up. Where available, we can help coordinate appointments and practical arrangements before or after you return home.' },
];

export const faqGroups = ['Medical consultations', 'Treatment planning', 'Treatment costs', 'Hospital selection', 'Medical travel', 'Accommodation', 'Patient assistance', 'General enquiries'];
