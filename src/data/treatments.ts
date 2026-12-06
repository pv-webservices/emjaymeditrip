export type Treatment = {
  slug: string;
  name: string;
  icon: string;
  /** Photo set in public/images (see src/data/images.ts). Specialties without one show an icon panel. */
  photo?: string;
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
    slug: 'cardiology', name: 'Cardiology and Cardiac Surgery', icon: 'heart', photo: 'cardiology',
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
    slug: 'orthopedics', name: 'Orthopedics and Joint Replacement', icon: 'bone', photo: 'orthopedics',
    alt: 'Person holding their knee, with the joint highlighted',
    description: 'Hip and knee replacement, bone and joint conditions, and muscle and cartilage concerns.',
    overview: 'Orthopedic specialists assess concerns involving bones, joints, muscles and cartilage. If limited mobility or joint pain has prompted you to explore care in India, we can help arrange a specialist review and plan around your visit.',
    procedures: [['Knee replacement review', 'Ask what the hospital requires for a preliminary knee replacement evaluation.'], ['Hip replacement review', 'Discuss how mobility, recovery and discharge planning may affect your stay.'], ['Bone, joint and soft tissue consultations', 'Explore assessment for joint stiffness, bone concerns, cartilage injuries or muscle problems.']],
    prepare: 'An orthopedic team may ask about daily activity, previous treatments and existing scans through a secure channel. Let us know if you need accessible transport.',
    question: 'Can I plan my return flight before a joint consultation?',
    answer: 'Ask the treating team about mobility and clearance to travel before committing to a return date.',
    related: ['cardiology', 'neurosurgery', 'nephrology'],
  },
  {
    slug: 'oncology', name: 'Oncology and Cancer Care', icon: 'ribbon', photo: 'oncology',
    alt: 'Hands holding a pink cancer awareness ribbon',
    description: 'Cancer specialist consultations for surgery, radiation therapy, chemotherapy and immunotherapy.',
    overview: 'Cancer care may involve several specialties and more than one hospital visit. We help international patients request an oncology opinion and discuss the scheduling and travel needs of a proposed review.',
    procedures: [['Surgical oncology', 'Coordinate a consultation to discuss surgical assessment for a known or suspected cancer.'], ['Medical oncology', 'Ask a specialist about chemotherapy or immunotherapy when clinically appropriate.'], ['Radiation oncology', 'Ask the team which evaluations, planning visits or treatment sessions might be needed.']],
    prepare: 'A cancer team may need pathology reports, scans and details of previous treatment. Ask about secure sharing and check with your current team before changing planned care.',
    question: 'Can a companion stay near the oncology centre?',
    answer: 'Tell us who is travelling and which appointments you have. We can discuss nearby accommodation and help you check visitor arrangements.',
    related: ['gastroenterology', 'neurosurgery', 'dental-ent'],
  },
  {
    slug: 'nephrology', name: 'Nephrology and Kidney Care', icon: 'kidneys', photo: 'nephrology',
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
    slug: 'liver-transplant', name: 'Liver and Kidney Transplant', icon: 'liver', photo: 'liver-transplant',
    alt: 'Clinician holding a liver anatomy teaching model',
    description: 'Liver and kidney transplant opinions and coordination of transplant-centre evaluations.',
    overview: 'Seeking a liver or kidney transplant opinion involves specialist review and careful planning. We can help you contact an appropriate transplant centre to discuss evaluation, documentation and hospital visits.',
    procedures: [['Liver transplant opinion', 'Request review of your liver condition and ask if a transplant-centre assessment is appropriate.'], ['Kidney transplant opinion', 'Ask a transplant team to review your kidney function and explain the evaluation process.'], ['Transplant evaluation', 'Discuss assessments, donor considerations and authorization requirements with the centre.']],
    prepare: 'Ask the centre to explain its evaluation and donor documentation requirements. The hospital determines clinical suitability and applicable approvals must be in place.',
    question: 'Will I be able to arrange a donor through Emjay Meditrip?',
    answer: 'We coordinate access to the transplant centre. Ask its transplant team directly about donor eligibility, documentation and the applicable legal process.',
    related: ['nephrology', 'gastroenterology', 'oncology'],
  },
  {
    slug: 'bone-marrow-transplant', name: 'Bone Marrow Transplant', icon: 'dna', photo: 'bone-marrow-transplant',
    alt: 'Haematology specialist holding a rack of blood sample tubes beside a microscope in a laboratory',
    description: 'Bone marrow and stem cell transplant opinions for blood disorders and blood cancers.',
    overview: 'A bone marrow transplant is planned by a specialist haematology and transplant team. We help you request an opinion, ask about donor testing and plan for the longer stay that transplant care often needs.',
    procedures: [['Transplant opinion', 'Ask a haematologist to review your diagnosis and explain whether a transplant assessment is appropriate.'], ['Donor evaluation', 'Ask the centre how family donor matching and testing are arranged.'], ['Stay planning', 'Discuss the expected length of stay, isolation needs and accommodation for a caregiver.']],
    prepare: 'Transplant centres usually ask for recent blood reports, bone marrow findings and treatment history. Ask us how to share them securely.',
    question: 'How long might I need to stay in India?',
    answer: 'Stays are often several weeks or longer. The transplant team gives an estimate after reviewing your case, and we can help plan accommodation around it.',
    related: ['oncology', 'liver-transplant', 'nephrology'],
  },
  {
    slug: 'neurosurgery', name: 'Neurosurgery and Spine Surgery', icon: 'brain', photo: 'neurosurgery',
    alt: 'Neurosurgeon holding a brain and spine teaching model in front of MRI scans',
    description: 'Brain, spine and nerve specialist opinions, including spine surgery evaluation.',
    overview: 'Neurosurgeons and spine specialists assess conditions of the brain, spinal cord and nerves. We help direct your reports to the appropriate team and coordinate consultations and travel around a proposed review.',
    procedures: [['Brain surgery opinion', 'Request review of a known brain condition and ask what further evaluation may be needed.'], ['Spine surgery evaluation', 'Ask a spine specialist to review back or neck problems and explain surgical and non-surgical options.'], ['Neurology consultation', 'Arrange a consultation for nerve or neurological concerns before any surgical discussion.']],
    prepare: 'The team may request MRI or CT scans and previous reports through a secure channel. Ask your current doctor about fitness to travel.',
    question: 'Will I be able to fly home soon after spine surgery?',
    answer: 'Ask the treating surgeon about recovery and clearance to fly before booking a return date.',
    related: ['orthopedics', 'oncology', 'cardiology'],
  },
  {
    slug: 'gastroenterology', name: 'Gastroenterology', icon: 'stomach', photo: 'gastroenterology',
    alt: 'Clinician reviewing a digestive system teaching model',
    description: 'Digestive health, endoscopy consultations and evaluation of ongoing symptoms.',
    overview: 'Gastroenterologists assess digestive system concerns. We help arrange specialist review and ask about the schedule for investigations recommended by the hospital.',
    procedures: [['Digestive health consultation', 'Arrange review for ongoing or previously assessed stomach and bowel concerns.'], ['Endoscopy planning', 'Ask what instructions the hospital provides if an investigation is needed.'], ['Liver and biliary review', 'Request assessment for liver, bile duct or gallbladder concerns.']],
    prepare: 'The hospital may request earlier investigations. Confirm any preparation, timing or escort requirements directly with the clinical team.',
    question: 'Should I schedule a digestive procedure before I arrive?',
    answer: 'Ask the specialist whether a consultation comes first and what to plan for if an investigation requires preparation or observation.',
    related: ['liver-transplant', 'oncology', 'nephrology'],
  },
  {
    slug: 'urology', name: 'Urology', icon: 'droplets', photo: 'urology',
    alt: 'Urologist pointing to a kidney and bladder teaching model',
    description: 'Kidney stone, prostate and urinary tract specialist consultations.',
    overview: 'Urologists assess conditions of the kidneys, bladder, prostate and urinary tract. We help arrange a specialist review and plan any investigations or procedures around your visit.',
    procedures: [['Kidney stone consultation', 'Ask a urologist to review your scans and explain the treatment options.'], ['Prostate consultation', 'Arrange assessment of prostate concerns and ask which tests may be needed.'], ['Urinary tract review', 'Request a specialist opinion for ongoing bladder or urinary symptoms.']],
    prepare: 'Share recent scans and urine or blood reports through a secure channel. Ask the team whether any tests are needed before you travel.',
    question: 'Can I have tests and a consultation in the same visit?',
    answer: 'We can ask the hospital to schedule them together. The urologist confirms which tests are appropriate.',
    related: ['nephrology', 'oncology', 'gastroenterology'],
  },
  {
    slug: 'pulmonology', name: 'Pulmonology', icon: 'wind', photo: 'pulmonology',
    alt: 'Lung specialist holding a lungs teaching model in front of a chest X-ray',
    description: 'Lung and breathing specialist opinions, including chronic lung conditions.',
    overview: 'Pulmonologists assess lung and breathing conditions. We help you request a specialist opinion and discuss oxygen, mobility and travel needs before your visit.',
    procedures: [['Lung specialist opinion', 'Request review of a known lung condition or ongoing breathing symptoms.'], ['Sleep and breathing assessment', 'Ask about evaluation for sleep-related breathing concerns.'], ['Lung function testing', 'Ask which breathing tests the specialist may recommend.']],
    prepare: 'Ask your current doctor whether you are fit to fly and whether you need oxygen during the journey. Airlines may need advance notice.',
    question: 'Can you help if I need oxygen while travelling?',
    answer: 'Tell us early. Your doctor and the airline decide what is needed, and we can help plan arrival transport and accommodation.',
    related: ['cardiology', 'oncology', 'neurosurgery'],
  },
  {
    slug: 'fertility-ivf', name: 'Fertility and IVF', icon: 'baby', photo: 'fertility-ivf',
    alt: 'Fertility specialist explaining a diagram on a tablet to a couple',
    description: 'Fertility specialist consultations, IVF planning and related treatments.',
    overview: 'Fertility care is planned around individual circumstances and treatment cycles. We help you contact an appropriate fertility centre and plan the visits and stay that a treatment cycle may require.',
    procedures: [['Fertility consultation', 'Arrange a first consultation for one or both partners.'], ['IVF planning', 'Ask the centre about the steps, timing and number of visits an IVF cycle may need.'], ['Related fertility treatments', 'Ask which other treatments may be appropriate after assessment.']],
    prepare: 'Fertility centres may ask for previous test results and treatment history. Ask about applicable legal requirements in India before planning.',
    question: 'How long should we plan to stay for an IVF cycle?',
    answer: 'It depends on the treatment plan. Ask the fertility team for the expected schedule before booking travel.',
    related: ['urology', 'oncology', 'gastroenterology'],
  },
  {
    slug: 'dental-ent', name: 'Dental and ENT', icon: 'tooth', photo: 'dental-care',
    alt: 'Dental mirror beside a model of teeth',
    description: 'Dental care plus ear, nose and throat specialist review, including hearing and sinus concerns.',
    overview: 'Dentists and ear, nose and throat specialists assess oral health, hearing, nasal and sinus issues and throat or voice concerns. We help arrange the relevant appointments and plan them around your travel.',
    procedures: [['Restorative and implant dentistry', 'Ask a dentist to review damaged or missing teeth and discuss restoration or implants.'], ['Ear and hearing consultation', 'Arrange assessment of hearing changes or ongoing ear concerns.'], ['Nose, sinus and throat review', 'Request an opinion for sinus, nasal or throat symptoms.']],
    prepare: 'Share any recent dental or ENT reports through a secure channel. Ask which parts of treatment could need separate visits.',
    question: 'Can all stages of dental care be completed in one trip?',
    answer: 'Some plans have stages with time between appointments. Ask the dental team about the full schedule and return visits before arranging travel.',
    related: ['oncology', 'neurosurgery', 'pulmonology'],
  },
];

export const treatmentPath = (slug: string) => '/treatments/' + slug;
