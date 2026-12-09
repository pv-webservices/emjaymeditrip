/** Hospital groups the client asked to list, with links to their official websites. */
export type Hospital = { name: string; location: string; href: string };

export const hospitals: Hospital[] = [
  { name: 'Medanta', location: 'Gurugram and other cities', href: 'https://www.medanta.org/' },
  { name: 'Fortis Healthcare', location: 'Hospitals across India', href: 'https://www.fortishealthcare.com/' },
  { name: 'Artemis Hospitals', location: 'Gurugram', href: 'https://www.artemishospitals.com/' },
  { name: 'Max Healthcare', location: 'Delhi NCR and north India', href: 'https://www.maxhealthcare.in/' },
  { name: 'Apollo Hospitals', location: 'Hospitals across India', href: 'https://www.apollohospitals.com/' },
  { name: 'MGM Healthcare', location: 'Chennai', href: 'https://www.mgmhealthcare.in/' },
];
