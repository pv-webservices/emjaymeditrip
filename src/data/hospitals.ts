/** Hospital groups the client asked to list, with their logos (public/images/logos) and official websites. */
export type Hospital = { name: string; location: string; href: string; logo: string; width: number; height: number };

export const hospitals: Hospital[] = [
  { name: 'Medanta', location: 'Gurugram and other cities', href: 'https://www.medanta.org/', logo: '/images/logos/medanta.svg', width: 91, height: 28 },
  { name: 'Fortis Healthcare', location: 'Hospitals across India', href: 'https://www.fortishealthcare.com/', logo: '/images/logos/fortis.png', width: 256, height: 96 },
  { name: 'Artemis Hospitals', location: 'Gurugram', href: 'https://www.artemishospitals.com/', logo: '/images/logos/artemis.png', width: 250, height: 95 },
  { name: 'Max Healthcare', location: 'Delhi NCR and north India', href: 'https://www.maxhealthcare.in/', logo: '/images/logos/max-healthcare.svg', width: 251, height: 58 },
  { name: 'Apollo Hospitals', location: 'Hospitals across India', href: 'https://www.apollohospitals.com/', logo: '/images/logos/apollo.svg', width: 72, height: 53 },
  { name: 'MGM Healthcare', location: 'Chennai', href: 'https://www.mgmhealthcare.in/', logo: '/images/logos/mgm-healthcare.webp', width: 174, height: 102 },
];
