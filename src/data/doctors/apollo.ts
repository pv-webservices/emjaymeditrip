import { fromRows, years } from './types';

const DELHI = 'New Delhi';
const CHENNAI = 'Greams Road, Chennai';
const HYDERABAD = 'Jubilee Hills, Hyderabad';
const KOLKATA = 'EM Bypass, Kolkata';
const BENGALURU = 'Bannerghatta Road, Bengaluru';
const GURUGRAM = 'Gurugram';

/**
 * Source: apollohospitals.com doctor listing, December 2026, which shows specialty, campus and years of
 * experience. The title is the listed specialty unless Apollo names a designation.
 */
export const apollo = fromRows('apollo', [
  ['Dr Sudhir Naik', 'Cardiologist', HYDERABAD, ['cardiology'], years('50+')],
  ['Dr N Sastri', 'Cardiothoracic and vascular surgeon', DELHI, ['cardiology'], years('47+')],
  ['Dr Mahesh Chandra Garg', 'Cardiologist', DELHI, ['cardiology'], years('45+')],
  ['Dr Vijay Dikshit', 'Cardiothoracic and vascular surgeon', HYDERABAD, ['cardiology'], years('42+')],
  ['Dr Sathyamurthy I', 'Cardiologist', CHENNAI, ['cardiology'], years('40+')],
  ['Dr Kumud Kumar Dhital', 'Heart and lung transplant surgeon', 'Chennai, Mumbai and Bengaluru', ['heart-transplant'], years('25+')],
  ['Dr Prakash M Ludhani', 'Cardiothoracic and heart transplant surgeon', 'Chennai and Bengaluru', ['heart-transplant'], years('14+')],
  ['Dr Jairam Chandra Pingle', 'Orthopaedic surgeon', HYDERABAD, ['orthopedics'], years('50+')],
  ['Dr Vinod Sukhija', 'Orthopaedic surgeon', DELHI, ['orthopedics'], years('45+')],
  ['Dr (Prof.) Raju Vaishya', 'Orthopaedic surgeon', DELHI, ['orthopedics'], years('40+')],
  ['Dr Ramani Narasimhan', 'Paediatric orthopaedic surgeon', DELHI, ['orthopedics'], years('40+')],
  ['Dr Ramesh Sarin', 'Clinical Advisor, Breast Oncology', DELHI, ['oncology'], years('40+')],
  ['Dr Arunabha Sengupta', 'Surgical oncologist', KOLKATA, ['oncology'], years('40+')],
  ['Dr Harit Kumar Chaturvedi', 'CEO and Head, Surgical Oncology', DELHI, ['oncology'], years('38+')],
  ['Dr Umanath Nayak Karopadi', 'Head and neck oncologist', HYDERABAD, ['oncology'], years('38+')],
  ['Dr Anil K D’Cruz', 'Lead, Head and Neck Oncology', 'Mumbai and New Delhi', ['oncology'], years('33+')],
  ['Dr Nitin Shrivastava', 'Senior Consultant, Uro-Oncology and Robotic Surgery', GURUGRAM, ['prostate-cancer', 'urology'], years('16+')],
  ['Dr Harshit Garg', 'Uro-oncologist and robotic surgeon', 'New Delhi and Noida', ['prostate-cancer'], years('10+')],
  ['Dr Ashwin Sunil Tamhankar', 'Uro-oncologist and robotic surgeon', 'Mumbai', ['prostate-cancer'], years('8+')],
  ['Dr (Col) Akhil Mishra', 'Nephrologist', DELHI, ['nephrology'], years('50+')],
  ['Dr Soundara Pandian P', 'Nephrologist', 'Madurai', ['nephrology'], years('50+')],
  ['Dr Gokul Nath', 'Nephrologist', BENGALURU, ['nephrology'], years('46+')],
  ['Dr Sanjay Kumar Agarwal', 'Senior Consultant, Nephrology', GURUGRAM, ['nephrology'], years('45+')],
  ['Dr Sandeep Guleria', 'Kidney transplant surgeon', 'New Delhi and Gurugram', ['liver-transplant'], years('33+')],
  ['Dr Sanjay Govil', 'Liver transplant surgeon', BENGALURU, ['liver-transplant'], years('32+')],
  ['Dr Ravichand Siddachari', 'Liver transplant surgeon', HYDERABAD, ['liver-transplant'], years('26+')],
  ['Dr Neerav Goyal', 'Liver transplant surgeon', 'New Delhi and Gurugram', ['liver-transplant'], years('25+')],
  ['Dr Velu Nair', 'Haemato-oncology and BMT specialist', 'Ahmedabad', ['bone-marrow-transplant'], years('36+')],
  ['Dr Chirag A Shah', 'Haemato-oncology and BMT specialist', 'Ahmedabad', ['bone-marrow-transplant'], years('18+')],
  ['Dr Padmaja Lokireddy', 'Haemato-oncology and BMT specialist', HYDERABAD, ['bone-marrow-transplant'], years('17+')],
  ['Dr Ravi Bhatia', 'Neurosurgeon', DELHI, ['neurosurgery'], years('48+')],
  ['Dr Vincent Thamburaj', 'Neurosurgeon', 'Teynampet, Chennai', ['neurosurgery'], years('45+')],
  ['Dr Satish Satyanarayana', 'Neurosurgeon', BENGALURU, ['neurosurgery'], years('35+')],
  ['Dr Ari G Chacko', 'Neurosurgeon', 'Apollo Proton Cancer Centre, Chennai', ['neurosurgery'], years('35+')],
  ['Dr Prasanna Kumar Reddy', 'Surgical gastroenterologist', CHENNAI, ['gastroenterology'], years('48+')],
  ['Dr K R Palaniswamy', 'Gastroenterologist', CHENNAI, ['gastroenterology'], years('48+')],
  ['Dr Sohan Lal Broor', 'Gastroenterologist', 'New Delhi and Gurugram', ['gastroenterology'], years('46+')],
  ['Dr Mahesh Goenka', 'Gastroenterologist', KOLKATA, ['gastroenterology'], years('45+')],
  ['Dr Amlesh Seth', 'Senior Consultant and Lead, Urology', GURUGRAM, ['urology'], years('46+')],
  ['Dr Suresh Kr Rawat', 'Urologist', 'New Delhi and Noida', ['urology'], years('42+')],
  ['Dr Rajagopal V', 'Urologist', HYDERABAD, ['urology'], years('40+')],
  ['Dr M S Kanwar', 'Pulmonologist', DELHI, ['pulmonology'], years('47+')],
  ['Dr Ashok Bajpai', 'Pulmonologist', 'Indore', ['pulmonology'], years('47+')],
  ['Dr Samir Sahu', 'Pulmonologist', 'Bhubaneswar', ['pulmonology'], years('44+')],
  ['Dr Narasimhan R', 'Pulmonologist', CHENNAI, ['pulmonology'], years('40+')],
  ['Dr Sushma Prasad Sinha', 'Reproductive medicine and infertility specialist', 'New Delhi and Noida', ['fertility-ivf'], years('35+')],
  ['Dr Sunitha Ilinani', 'Reproductive medicine and infertility specialist', HYDERABAD, ['fertility-ivf'], years('23+')],
  ['Dr Abdul Basith', 'Reproductive medicine and infertility specialist', 'Apollo Women’s Hospital, Chennai', ['fertility-ivf'], years('15+')],
  ['Dr P L Dhingra', 'ENT specialist', DELHI, ['dental-ent'], years('61+')],
  ['Dr Krishna Kumar', 'ENT specialist', 'OMR, Chennai', ['dental-ent'], years('49+')],
  ['Dr Amita Agarwal', 'Dentist', 'Lucknow', ['dental-ent'], years('40+')],
  ['Dr Prabhu S', 'Oral and maxillofacial surgeon', 'Madurai', ['dental-ent'], years('36+')],
]);
