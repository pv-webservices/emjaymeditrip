export type Treatment = {
  slug: string;
  name: string;
  icon: string;
  alt: string;
  description: string;
  overview: string;
  procedures: [string, string][];
  prepare: string;
  question: string;
  answer: string;
  related: string[];
};

export const treatments: Treatment[] = [
  {
    slug: 'orthopedics', name: 'Orthopedics', icon: 'bone',
    alt: 'Person holding their knee, with the joint highlighted',
    description: 'Hip and knee replacement, bone and joint conditions, and muscle and cartilage concerns.',
    overview: 'Orthopedic specialists assess concerns involving bones, joints, muscles and cartilage. If limited mobility or joint pain has prompted you to explore care in India, we can help arrange a specialist review and plan around your visit.',
    procedures: [['Knee replacement review', 'Ask what the hospital requires for a preliminary knee replacement evaluation.'], ['Hip replacement review', 'Discuss how mobility, recovery and discharge planning may affect your stay.'], ['Bone, joint and soft tissue consultations', 'Explore assessment for joint stiffness, bone concerns, cartilage injuries or muscle problems.']],
    prepare: 'An orthopedic team may ask about daily activity, previous treatments and existing scans through a secure channel. Let us know if you need accessible transport.',
    question: 'Can I plan my return flight before a joint consultation?',
    answer: 'Ask the treating team about mobility and clearance to travel before committing to a return date.',
    related: ['cardiology', 'plastic-surgery', 'nephrology'],
  },
  {
    slug: 'cardiology', name: 'Cardiology', icon: 'heart',
    alt: 'Clinician holding a heart anatomy teaching model',
    description: 'Heart specialist opinions, bypass evaluation and assessment of structural heart concerns.',
    overview: 'Cardiology and cardiac surgery teams assess heart and circulation concerns. We can help direct your enquiry to the appropriate cardiac team and coordinate appointments, estimates and travel arrangements around a consultation.',
    procedures: [['Coronary bypass evaluation', 'Request an opinion on whether a coronary artery bypass grafting assessment is appropriate.'], ['Structural heart consultation', 'Request review of a known heart defect or other structural concern.'], ['Cardiac second opinion', 'Ask a specialist to review a previous assessment and explain what further evaluation may be needed.']],
    prepare: 'The cardiac team may request prior tests through a secure channel. Ask your current clinician about fitness to travel before planning an international trip.',
    question: 'Does a preliminary cardiac opinion confirm my procedure?',
    answer: 'A preliminary opinion guides planning. The cardiac team makes recommendations after reviewing your history, investigations and in-person assessment as needed.',
    related: ['nephrology', 'orthopedics', 'gastroenterology'],
  },
  {
    slug: 'oncology', name: 'Oncology', icon: 'ribbon',
    alt: 'Hands holding a pink cancer awareness ribbon',
    description: 'Cancer specialist consultations for surgery, radiation therapy, chemotherapy and immunotherapy.',
    overview: 'Cancer care may involve several specialties and more than one hospital visit. We help international patients request an oncology opinion and discuss the scheduling and travel needs of a proposed review.',
    procedures: [['Surgical oncology', 'Coordinate a consultation to discuss surgical assessment for a known or suspected cancer.'], ['Medical oncology', 'Ask a specialist about chemotherapy or immunotherapy when clinically appropriate.'], ['Radiation oncology', 'Ask the team which evaluations, planning visits or treatment sessions might be needed.']],
    prepare: 'A cancer team may need pathology reports, scans and details of previous treatment. Ask about secure sharing and check with your current team before changing planned care.',
    question: 'Can a companion stay near the oncology centre?',
    answer: 'Tell us who is travelling and which appointments you have. We can discuss nearby accommodation and help you check visitor arrangements.',
    related: ['gastroenterology', 'plastic-surgery', 'ent'],
  },
  {
    slug: 'nephrology', name: 'Nephrology', icon: 'kidneys',
    alt: 'Clinician holding a kidney anatomy teaching model',
    description: 'Kidney disease consultation, treatment planning and kidney transplant coordination.',
    overview: 'Nephrologists assess kidney function and help plan care for kidney disease. We coordinate specialist appointments and help you discuss practical needs if treatment or dialysis affects your travel schedule.',
    procedures: [['Kidney disease review', 'Arrange specialist assessment for an existing diagnosis or questions about kidney function.'], ['Dialysis coordination', 'Ask about availability and documentation requirements if you need dialysis during travel.'], ['Kidney transplant evaluation', 'Ask a transplant centre about assessment, donor requirements and applicable authorization.']],
    prepare: 'Confirm your current dialysis or care schedule with your treating clinician. Transplant eligibility and documentation must be confirmed by an authorized transplant centre.',
    question: 'Can an enquiry confirm kidney transplant eligibility?',
    answer: 'An enquiry can start a discussion. The transplant team and applicable authorities determine eligibility, donor approval and authorization.',
    related: ['liver-transplant', 'cardiology', 'gastroenterology'],
  },
  {
    slug: 'liver-transplant', name: 'Liver Transplant', icon: 'liver',
    alt: 'Clinician holding a liver anatomy teaching model',
    description: 'Liver specialist opinions and coordination of transplant-centre evaluations.',
    overview: 'Seeking a liver transplant opinion involves specialist review and careful planning. We can help you contact an appropriate centre to discuss evaluation, documentation and hospital visits.',
    procedures: [['Liver specialist opinion', 'Request review of your liver condition and ask if a transplant-centre assessment is appropriate.'], ['Transplant evaluation', 'Discuss assessments, donor considerations and authorization requirements with the centre.'], ['Hospital visit planning', 'Ask about the expected sequence of consultations and whether a family member needs to attend.']],
    prepare: 'Ask the centre to explain its evaluation and donor documentation requirements. The hospital determines clinical suitability and applicable approvals must be in place.',
    question: 'Will I be able to arrange a donor through Emjay Meditrip?',
    answer: 'We coordinate access to the transplant centre. Ask its transplant team directly about donor eligibility, documentation and the applicable legal process.',
    related: ['nephrology', 'gastroenterology', 'oncology'],
  },
  {
    slug: 'dental-care', name: 'Dental Care', icon: 'tooth',
    alt: 'Dental mirror beside a model of teeth',
    description: 'Dental consultations for restorative, implant and oral care planning.',
    overview: 'Dental care enquiries may cover function, comfort or restoration. We can help arrange an assessment and clarify whether proposed care could require more than one appointment or trip.',
    procedures: [['Restorative dentistry', 'Ask a dentist to review damaged or missing teeth and discuss restoration.'], ['Implant assessment', 'Review suitability and the timing of each stage if implants are advised.'], ['Dental and oral assessment', 'Discuss the tests or imaging the dentist may need.']],
    prepare: 'Tell the dental team about a recent dental assessment or upcoming travel dates. Ask which parts of treatment could require separate visits.',
    question: 'Can all stages of dental care be completed in one trip?',
    answer: 'Some plans have stages with time between appointments. Ask the dental team about the full schedule and return visits before arranging travel.',
    related: ['ent', 'plastic-surgery', 'orthopedics'],
  },
  {
    slug: 'ent', name: 'ENT', icon: 'ear',
    alt: 'An otoscope beside an ear teaching model',
    description: 'Ear, nose and throat specialist review, including hearing and sinus concerns.',
    overview: 'Ear, nose and throat specialists assess hearing, nasal and sinus issues, and concerns involving the throat or voice. We help coordinate the relevant appointment and discuss how it fits your travel plans.',
    procedures: [['Ear and hearing consultation', 'Arrange assessment of hearing changes or ongoing ear concerns.'], ['Nose and sinus review', 'Request an opinion for persistent nasal obstruction or sinus symptoms.'], ['Throat and voice assessment', 'Arrange a consultation and ask if the specialist expects further testing.']],
    prepare: 'If a previous ENT evaluation exists, ask the specialist how to share it securely. Tell the team about flight dates when discussing procedures.',
    question: 'Can I arrange a hearing test and ENT consultation on the same visit?',
    answer: 'We can ask the hospital to coordinate the appointments. The specialist and audiology team confirm availability and which tests are appropriate.',
    related: ['dental-care', 'oncology', 'plastic-surgery'],
  },
  {
    slug: 'plastic-surgery', name: 'Plastic Surgery', icon: 'scan',
    alt: 'Patient in profile during a consultation',
    description: 'Reconstructive and plastic surgery consultations with guidance on visit planning.',
    overview: 'Plastic surgery enquiries can involve reconstruction, scar review or other patient goals. We help coordinate a specialist consultation and discuss practical arrangements around your visit.',
    procedures: [['Reconstructive assessment', 'Discuss reconstruction after injury, surgery or illness.'], ['Scar review', 'Ask a specialist to assess a scar and explain what can be evaluated.'], ['Procedure planning opinion', 'Discuss treatment goals, timing and practical support with a specialist.']],
    prepare: 'Ask the specialist to explain options, risks, follow-up and travel timing. If the team needs photographs or reports, agree on a secure channel.',
    question: 'Can I see an expected result before deciding?',
    answer: 'Ask the specialist how they explain reasonable expectations and risks. Individual results vary and can only be assessed in consultation.',
    related: ['orthopedics', 'oncology', 'dental-care'],
  },
  {
    slug: 'gastroenterology', name: 'Gastroenterology', icon: 'stomach',
    alt: 'Clinician reviewing a digestive system teaching model',
    description: 'Digestive health, endoscopy consultations and evaluation of ongoing symptoms.',
    overview: 'Gastroenterologists assess digestive system concerns. We help arrange specialist review and ask about the schedule for investigations recommended by the hospital.',
    procedures: [['Digestive health consultation', 'Arrange review for ongoing or previously assessed stomach and bowel concerns.'], ['Endoscopy planning', 'Ask what instructions the hospital provides if an investigation is needed.'], ['Liver and biliary review', 'Request assessment for liver, bile duct or gallbladder concerns.']],
    prepare: 'The hospital may request earlier investigations. Confirm any preparation, timing or escort requirements directly with the clinical team.',
    question: 'Should I schedule a digestive procedure before I arrive?',
    answer: 'Ask the specialist whether a consultation comes first and what to plan for if an investigation requires preparation or observation.',
    related: ['liver-transplant', 'oncology', 'nephrology'],
  },
];

export const treatmentPath = (slug: string) => '/treatments/' + slug;
