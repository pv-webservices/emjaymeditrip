import { fromRows, years } from './types';

const SAKET = 'Saket, New Delhi';
const BLK = 'BLK-Max, New Delhi';
const PATPARGANJ = 'Patparganj, Delhi';
/** The hospital's listing does not name a campus for these doctors. */
const NOT_LISTED = '';

/** Source: maxhealthcare.in doctor listing, December 2026. */
export const max = fromRows('max', [
  ['Dr Balbir Singh', 'Group Chairman, Cardiac Sciences', SAKET, ['cardiology'], years('35+')],
  ['Dr Rajneesh Malhotra', 'Chairman and Head, Cardiothoracic and Vascular Surgery', SAKET, ['cardiology'], years('34+')],
  ['Dr Sameer Shrivastava', 'Chairman, Non-Invasive Cardiology', SAKET, ['cardiology'], years('31+')],
  ['Dr T. S. Kler', 'Chairman and HOD, Heart and Vascular Institute', BLK, ['cardiology']],
  ['Dr Ramji Mehrotra', 'Chairman and Chief, Cardiothoracic and Vascular Surgery', BLK, ['cardiology']],
  ['Dr Prem Anand John', 'Director, CTVS and Heart and Lung Transplant', NOT_LISTED, ['heart-transplant']],
  ['Dr Vishal Khullar', 'Director, CTVS and Heart and Lung Transplant', NOT_LISTED, ['heart-transplant']],
  ['Dr S. K. S. Marya', 'Group Chairman and Chief Surgeon, Orthopaedics', NOT_LISTED, ['orthopedics'], years('41+')],
  ['Dr Anil Arora', 'Chairman and HOD, Orthopaedics', PATPARGANJ, ['orthopedics'], years('38+')],
  ['Dr Sujoy Bhattacharjee', 'Chairman and Chief, Robotic Joint Replacement', SAKET, ['orthopedics'], years('26+')],
  ['Dr Bhushan Nariani', 'Chairman, Orthopaedics', BLK, ['orthopedics'], years('26+')],
  ['Dr Puneet Girdhar', 'Chairman and Head, Ortho-Spine Surgery', BLK, ['neurosurgery', 'orthopedics'], years('21+')],
  ['Dr Meenu Walia', 'Chairman, Medical Oncology', PATPARGANJ, ['oncology'], years('36+')],
  ['Dr Atul Sharma', 'Chairman, Medical Oncology', SAKET, ['oncology'], years('35+')],
  ['Dr S. V. S. Deo', 'Chairman, Surgical Oncology', NOT_LISTED, ['oncology'], years('35+')],
  ['Dr Rohit Nayyar', 'Vice Chairman, Surgical Oncology', SAKET, ['oncology'], years('25+')],
  ['Dr Anusheel Munshi', 'Principal Director and HOD, Radiation Oncology', BLK, ['oncology']],
  ['Dr Rajesh Ahlawat', 'Group Chairman, Urology, and Chairman, Prostate and Urological Cancers', NOT_LISTED, ['prostate-cancer', 'urology'], years('41+')],
  ['Dr Anant Kumar', 'Chairman, Urology, Renal Transplant, Robotics and Uro-Oncology', SAKET, ['prostate-cancer', 'urology', 'liver-transplant'], years('39+')],
  ['Dr Pawan Kesarwani', 'Principal Director, Urology', PATPARGANJ, ['urology'], years('25+')],
  ['Dr H. S. Bhatyal', 'Senior Director and HOD, Urology', BLK, ['urology']],
  ['Dr Sunil Prakash', 'Chairman and HOD, Nephrology', NOT_LISTED, ['nephrology'], years('41+')],
  ['Dr Dilip Bhalla', 'Principal Director, Nephrology', PATPARGANJ, ['nephrology'], years('35+')],
  ['Dr Dinesh Khullar', 'Group Chairman, Nephrology and Renal Transplant Medicine', SAKET, ['nephrology'], years('33+')],
  ['Dr Subhash Gupta', 'Group Chairman, Liver and Biliary Sciences', SAKET, ['liver-transplant'], years('37+')],
  ['Dr Sanjiv Saigal', 'Vice Chairman and Head, Hepatology and Liver Transplant Medicine', SAKET, ['liver-transplant'], years('29+')],
  ['Dr Abhideep Chaudhary', 'Chairman and HOD, Liver Transplant', BLK, ['liver-transplant'], years('21+')],
  ['Dr Dharma Choudhary', 'Chairman, Bone Marrow Transplant', BLK, ['bone-marrow-transplant'], years('23+')],
  ['Dr Rayaz Ahmed', 'Vice Chairman, Bone Marrow Transplant', SAKET, ['bone-marrow-transplant'], years('15+')],
  ['Dr Sanjeev Dua', 'Vice Chairman, Neurosurgery', PATPARGANJ, ['neurosurgery'], years('47+')],
  ['Dr V. K. Jain', 'Principal Director, Neurosurgery', SAKET, ['neurosurgery'], years('45+')],
  ['Dr Anil Kumar Kansal', 'Vice Chairman and HOD, Neurosurgery', BLK, ['neurosurgery'], years('32+')],
  ['Dr Bipin Walia', 'Chairman and Head, Neurosurgery and Neurospine', SAKET, ['neurosurgery'], years('29+')],
  ['Dr Ajay Kumar', 'Chairman, Gastroenterology', BLK, ['gastroenterology'], years('39+')],
  ['Dr Vivek Raj', 'Vice Chairman and HOD, Gastroenterology', SAKET, ['gastroenterology'], years('38+')],
  ['Dr Manav Wadhawan', 'Vice Chairman, Gastroenterology', BLK, ['gastroenterology'], years('21+')],
  ['Dr Vikas Singla', 'Vice Chairman and Head, Gastroenterology', SAKET, ['gastroenterology'], years('17+')],
  ['Dr Vivek Nangia', 'Vice Chairman and Head, Pulmonology', SAKET, ['pulmonology'], years('30+')],
  ['Dr Praveen Kumar Pandey', 'Principal Director, Pulmonology', PATPARGANJ, ['pulmonology'], years('25+')],
  ['Dr Sandeep Nayar', 'Principal Director and HOD, Pulmonology', BLK, ['pulmonology']],
  ['Dr Surveen Ghumman Sindhu', 'Senior Director and HOD, IVF', NOT_LISTED, ['fertility-ivf'], years('35+')],
  ['Dr Sweta Gupta', 'Director, IVF', NOT_LISTED, ['fertility-ivf'], years('32+')],
  ['Dr Sowjanya Aggarwal', 'Senior Director, IVF', NOT_LISTED, ['fertility-ivf'], years('21+')],
  ['Dr Sanjay Sachdeva', 'Chairman, ENT', SAKET, ['dental-ent'], years('40+')],
  ['Dr W. V. B. S. Ramalingam', 'Vice Chairman and HOD, ENT', BLK, ['dental-ent']],
  ['Dr Keshav Naithani', 'Principal Director, Maxillofacial Surgery and Implantology', NOT_LISTED, ['dental-ent'], years('21+')],
  ['Dr Praveen Kumar', 'Senior Director, Dental Surgery and Implantology', NOT_LISTED, ['dental-ent'], years('21+')],
]);
