/**
 * Doctors by specialty, from the six hospitals in src/data/hospitals.ts. Each hospital has its own file, with
 * the most senior doctors it lists on its website for the specialties we coordinate. Specialties a hospital
 * does not list are simply absent. Ask each hospital to confirm its list before updating these files.
 */
import { hospitals, type HospitalId } from '../hospitals';
import { treatments } from '../treatments';
import type { Doctor } from './types';
import { medanta } from './medanta';
import { fortis } from './fortis';
import { artemis } from './artemis';
import { max } from './max';
import { apollo } from './apollo';
import { mgm } from './mgm';

export type { Doctor } from './types';

/** Month the hospitals' listings were checked, shown on the Doctors page. */
export const LISTINGS_CHECKED = 'December 2026';

const byHospital: Record<HospitalId, readonly Doctor[]> = { medanta, fortis, artemis, max, apollo, mgm };

export const doctors: readonly Doctor[] = hospitals.flatMap(({ id }) => byHospital[id]);

const knownSlugs = new Set(treatments.map((item) => item.slug));
const unknown = doctors.filter((doctor) => !doctor.specialties.length || doctor.specialties.some((slug) => !knownSlugs.has(slug)));
const repeated = doctors.filter((doctor, i) => doctors.findIndex((other) => other.hospital === doctor.hospital && other.name === doctor.name) !== i);
if (unknown.length || repeated.length) {
  throw new Error('Doctor data problem. Unknown specialty: ' + unknown.map((d) => d.name).join(', ') + '. Listed twice: ' + repeated.map((d) => d.name).join(', '));
}

export const doctorsFor = (slug: string): readonly Doctor[] => doctors.filter((doctor) => doctor.specialties.includes(slug));

/** Treatment slugs a hospital has listed doctors for, in site order. */
export const specialtiesAt = (hospital: HospitalId): string[] =>
  treatments.map((item) => item.slug).filter((slug) => byHospital[hospital].some((doctor) => doctor.specialties.includes(slug)));

export const doctorsPath = (slug: string): string => '/doctors#' + slug;
