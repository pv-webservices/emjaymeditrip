/** Hospital groups the client asked to list, with their logos (public/images/logos). Not linked to their websites. */
export type HospitalId = 'medanta' | 'fortis' | 'artemis' | 'max' | 'apollo' | 'mgm';

export interface Hospital {
  readonly id: HospitalId;
  readonly name: string;
  readonly location: string;
  readonly logo: string;
  readonly width: number;
  readonly height: number;
}

export const hospitals: readonly Hospital[] = [
  { id: 'medanta', name: 'Medanta', location: 'Gurugram and other cities', logo: '/images/logos/medanta.svg', width: 91, height: 28 },
  { id: 'fortis', name: 'Fortis Healthcare', location: 'Hospitals across India', logo: '/images/logos/fortis.png', width: 256, height: 96 },
  { id: 'artemis', name: 'Artemis Hospitals', location: 'Gurugram', logo: '/images/logos/artemis.png', width: 250, height: 95 },
  { id: 'max', name: 'Max Healthcare', location: 'Delhi NCR and north India', logo: '/images/logos/max-healthcare.svg', width: 251, height: 58 },
  { id: 'apollo', name: 'Apollo Hospitals', location: 'Hospitals across India', logo: '/images/logos/apollo.svg', width: 72, height: 53 },
  { id: 'mgm', name: 'MGM Healthcare', location: 'Chennai', logo: '/images/logos/mgm-healthcare.webp', width: 174, height: 102 },
];

export const hospitalName = (id: HospitalId): string => hospitals.find((hospital) => hospital.id === id)!.name;
