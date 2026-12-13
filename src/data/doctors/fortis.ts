import { fromRows, years } from './types';

const GURUGRAM = 'Gurugram';
const OKHLA = 'Okhla, New Delhi';
const MULUND = 'Mulund, Mumbai';

/** Source: fortishealthcare.com doctor listing, December 2026. */
export const fortis = fromRows('fortis', [
  ['Dr Ashok Seth', 'Chairman, Cardiac Sciences', OKHLA, ['cardiology'], years('40')],
  ['Dr Krishna Subramony Iyer', 'Chairman and Head, Paediatric and Congenital Heart Surgery', OKHLA, ['cardiology'], years('40')],
  ['Dr Anil Saxena', 'Chairman, Cardiology', OKHLA, ['cardiology'], years('35')],
  ['Dr Manjinder Sandhu', 'Principal Director, Cardiology', GURUGRAM, ['cardiology'], years('35')],
  ['Dr Shiv Kumar Choudhary', 'Executive Director, Cardiothoracic and Vascular Surgery', OKHLA, ['cardiology'], years('33')],
  ['Dr Udgeath Dhir', 'Principal Director, Cardiothoracic and Vascular Surgery', GURUGRAM, ['heart-transplant', 'cardiology'], years('18')],
  ['Dr Subhash Jangid', 'Principal Director and Unit Head, Orthopaedics', GURUGRAM, ['orthopedics'], years('27')],
  ['Dr Jayant Arora', 'Principal Director and Unit Head, Orthopaedics', GURUGRAM, ['orthopedics'], years('26')],
  ['Dr Debashish Chanda', 'Senior Director and Unit Head, Orthopaedics', GURUGRAM, ['orthopedics'], years('22')],
  ['Dr Vinod Raina', 'Chairman, Oncosciences', GURUGRAM, ['oncology'], years('40')],
  ['Dr Anil Kumar Anand', 'Principal Director and HOD, Radiation Oncology', GURUGRAM, ['oncology'], years('31')],
  ['Dr Rama Joshi', 'Chairman, Gynae-Oncology and Robotic Surgery', GURUGRAM, ['oncology'], years('30')],
  ['Dr Vedant Kabra', 'Principal Director, Surgical Oncology', GURUGRAM, ['oncology'], years('25')],
  ['Dr Ankur Bahl', 'Vice Chairman, Medical Oncology', GURUGRAM, ['oncology'], years('20')],
  ['Dr Ajit Singh Narula', 'Principal Director, Nephrology', OKHLA, ['nephrology'], years('40')],
  ['Dr Sanjeev Gulati', 'Chairman, Nephrology', OKHLA, ['nephrology'], years('31')],
  ['Dr Salil Jain', 'Principal Director and HOD, Nephrology', GURUGRAM, ['nephrology'], years('25')],
  ['Dr Gagan Deep Chhabra', 'Director and Unit Head, Nephrology and Kidney Transplant', GURUGRAM, ['nephrology', 'liver-transplant'], years('15')],
  ['Dr Vivek Vij', 'Chairman, Liver Transplant', GURUGRAM, ['liver-transplant'], years('25')],
  ['Dr Aditya J Nanavati', 'Director, Liver Transplant', MULUND, ['liver-transplant'], years('13')],
  ['Dr Rahul Bhargava', 'Vice Chairman and Chief, Haematology, Haemato-Oncology and BMT', GURUGRAM, ['bone-marrow-transplant'], years('16')],
  ['Dr Vikas Dua', 'Vice Chairman and Head, Paediatric Haematology and BMT', GURUGRAM, ['bone-marrow-transplant'], years('15')],
  ['Dr Rana Patir', 'Chairman, Neurosurgery', GURUGRAM, ['neurosurgery'], years('32')],
  ['Dr Jayesh Sardhara', 'Director, Neurosurgery', MULUND, ['neurosurgery'], years('15')],
  ['Dr Gourdas Choudhuri', 'Chairman, Gastroenterology', GURUGRAM, ['gastroenterology'], years('42')],
  ['Dr Subrat Kumar Acharya', 'Executive Director, Gastroenterology', OKHLA, ['gastroenterology'], years('42')],
  ['Dr Arvind Kumar Khurana', 'Principal Director, Gastroenterology', GURUGRAM, ['gastroenterology'], years('35')],
  ['Dr Amit Javed', 'Principal Director and HOD, Laparoscopic GI, GI Oncology and Bariatric Surgery', GURUGRAM, ['gastroenterology'], years('25')],
  ['Dr Vikram Sharma', 'Senior Director, Urology', GURUGRAM, ['urology'], years('39')],
  ['Dr Anil Mandhani', 'Chairman, Urology', GURUGRAM, ['urology'], years('35')],
  ['Dr Pradeep Kumar Bansal', 'Senior Director, Urology', GURUGRAM, ['urology'], years('20')],
  ['Dr Manoj Kumar Goel', 'Principal Director and Unit Head, Pulmonology', GURUGRAM, ['pulmonology'], years('32')],
  ['Dr Arun Chowdary Kotaru', 'Director and Unit Head, Pulmonology', GURUGRAM, ['pulmonology'], years('15')],
  ['Dr Atul Kumar Mittal', 'Chairman, ENT', GURUGRAM, ['dental-ent'], years('33')],
]);
