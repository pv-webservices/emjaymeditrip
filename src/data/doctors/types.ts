import type { HospitalId } from '../hospitals';

/**
 * A doctor as listed by their own hospital. Only facts published by the hospital are recorded:
 * name, designation, campus, and qualifications, focus or years of experience. No photos or biographies.
 */
export interface Doctor {
  readonly name: string;
  /** Designation, or the specialty when the hospital lists no designation. */
  readonly title: string;
  readonly hospital: HospitalId;
  /** City or campus; left out when the hospital's listing does not name one. */
  readonly campus?: string;
  /** Treatment slugs from src/data/treatments.ts. */
  readonly specialties: readonly string[];
  /** Qualifications, clinical focus or years of experience, as listed. */
  readonly detail?: string;
}

/** One line of a hospital's list: name, title, campus ('' if not listed), treatment slugs, detail. */
export type DoctorRow = readonly [name: string, title: string, campus: string, specialties: readonly string[], detail?: string];

/** "35+" → "35+ years’ experience". */
export const years = (count: string): string => count + ' years’ experience';

export const fromRows = (hospital: HospitalId, rows: readonly DoctorRow[]): Doctor[] =>
  rows.map(([name, title, campus, specialties, detail]) => ({ name, title, hospital, campus: campus || undefined, specialties, detail }));
