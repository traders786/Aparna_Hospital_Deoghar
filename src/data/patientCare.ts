import { CLINIC_IMAGES } from './clinicInfo';

export interface FAQItem {
  id: string;
  category:
    | 'General & Appointments'
    | 'Maternity & Gynaecology'
    | 'Surgery & Recovery'
    | 'Facilities & Billing';
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  location: string;
  condition: string;
  treatmentSummary: string;
  quote: string;
  doctorName: string;
}

export interface SpecialtyClinicItem {
  id: string;
  num: string;
  title: string;
  lead: string;
  summary: string;
  description: string;
  image: string;
  link: string;
}

export const SPECIALTY_CLINICS: SpecialtyClinicItem[] = [
  {
    id: 'delivery-and-cesarean',
    num: '01',
    title: 'Delivery & Cesarean',
    lead: 'Dr. Bina Kumari (M.B.B.S, DGO)',
    summary: 'Safe normal delivery, cesarean section (LSCS), labour room & postnatal care.',
    description:
      'Comprehensive maternity care with a dedicated labour room, Modular OT backup for LSCS, and attentive postnatal monitoring for mother and baby.',
    image: CLINIC_IMAGES.heroClinic,
    link: '/treatments/delivery-and-cesarean',
  },
  {
    id: 'obstetrics-and-gynaecology',
    num: '02',
    title: 'Obstetrics & Gynaecology',
    lead: 'Dr. Bina Kumari (M.B.B.S, DGO)',
    summary: 'LSCS, Hysterectomy, Myomectomy, Ovarian Cystectomy, BTL Tubectomy & Prolapse care.',
    description:
      'Personalized women’s healthcare including D&E, D&C, Vault Prolapse Surgery, Vaginal Hysterectomy, and stress urinary incontinence surgery.',
    image: CLINIC_IMAGES.specialistFemale,
    link: '/treatments/obstetrics-and-gynaecology',
  },
  {
    id: 'general-surgery',
    num: '03',
    title: 'General Surgery',
    lead: 'Dr. Vijay Kumar (M.B.B.S, M.S, FMAS, FIAGES)',
    summary: 'Hernia, Hydrocele, Appendix, Gallbladder, Piles, Fistula & Abdominal Emergencies.',
    description:
      'Expert surgical care for Hernia, Appendix, Gallbladder & CBD stones, Kidney stones, Piles, Anal Fissures, Fistula, Lipoma, S.cyst, and Intestinal emergencies.',
    image: CLINIC_IMAGES.surgicalSuite,
    link: '/treatments/general-surgery',
  },
  {
    id: 'laparoscopic-surgery',
    num: '04',
    title: 'Laparoscopic Surgery',
    lead: 'Dr. Vijay Kumar (Former Senior Doctor, MAMC & LNJP)',
    summary: 'Minimally invasive keyhole surgery with less pain, tiny scars & faster recovery.',
    description:
      'Advanced laparoscopic procedures for gallbladder disease, hernias, appendicitis, endometriosis, fibroids, ovarian cysts, and infertility.',
    image: CLINIC_IMAGES.surgicalSuite,
    link: '/treatments/laparoscopic-surgery',
  },
  {
    id: 'urology-and-endourology',
    num: '05',
    title: 'Urology & Endourology',
    lead: 'Dr. Vijay Kumar & Surgical Wing',
    summary: 'Kidney stones, urinary tract infections, prostate problems & male infertility.',
    description:
      'Comprehensive urological evaluation and minimally invasive endourology care for renal stones, UTIs, prostate disorders, and male infertility.',
    image: CLINIC_IMAGES.diagnosticMri,
    link: '/treatments/urology-and-endourology',
  },
  {
    id: 'hysteroscopy',
    num: '06',
    title: 'Hysteroscopy',
    lead: 'Dr. Bina Kumari (M.B.B.S, DGO)',
    summary: 'Scarless diagnostic & operative uterine evaluation for fibroids, polyps & infertility.',
    description:
      'Safe, minimally invasive uterine cavity inspection and treatment for abnormal bleeding, endometrial polyps, and fertility workups.',
    image: CLINIC_IMAGES.physiotherapyRehab,
    link: '/treatments/hysteroscopy',
  },
  {
    id: 'plastic-surgery',
    num: '07',
    title: 'Plastic Surgery',
    lead: 'Surgical & Reconstructive Team',
    summary: 'Reconstructive wound repair, scar revision, skin grafting & cosmetic closures.',
    description:
      'Modern reconstructive and soft-tissue surgical techniques performed in our sterile Modular OT for functional and aesthetic recovery.',
    image: CLINIC_IMAGES.surgeonMale,
    link: '/treatments/plastic-surgery',
  },
  {
    id: 'medicine-facility',
    num: '08',
    title: 'Medicine Facility & 24×7 Pharmacy',
    lead: 'Aparna Medical & Emergency Wing',
    summary: 'General medicine, outdoor checkups, 24-hour in-house medicine & diagnostics.',
    description:
      'Round-the-clock emergency support, outdoor checkups, 24-hour in-house medicine pharmacy, and diagnostic imaging (X-Ray, CT, MRI, Ultrasound).',
    image: CLINIC_IMAGES.diagnosticMri,
    link: '/treatments/medicine-facility',
  },
];

export const HOMEPAGE_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Medical Treatment & OPD Checkup',
    description:
      'Meet our qualified doctors led by Dr. Vijay Kumar and Dr. Bina Kumari for thorough clinical evaluation and personalized care.',
  },
  {
    step: '02',
    title: 'Diagnostics & In-House Support',
    description:
      'Prompt laboratory analysis, imaging coordination (Ultrasound, X-Ray, CT, MRI), and 24-hour in-house medicine availability.',
  },
  {
    step: '03',
    title: 'Modular OT & Dedicated Labour Room',
    description:
      'Safe normal deliveries, Cesarean (LSCS), General Surgery, and Laparoscopic procedures performed with modern equipment.',
  },
  {
    step: '04',
    title: 'Feel-Like-Home Recovery',
    description:
      'Comfortable AC & Non-AC Private Rooms, Neat & Clean General Ward, RO drinking water, lift access, and affordable billing.',
  },
];

export interface SpineReelItem {
  id: string;
  category: string;
  title: string;
  duration: string;
  doctor: string;
  image: string;
  caption: string;
}

export const SPINE_KNOWLEDGE_REELS: SpineReelItem[] = [
  {
    id: 'reel-1',
    category: 'Maternity Care',
    title: 'Safe Normal Delivery & Cesarean (LSCS) Care',
    duration: '03:15',
    doctor: 'Dr. Bina Kumari',
    image: CLINIC_IMAGES.specialistFemale,
    caption: 'Dedicated labour room, Modular OT readiness, and attentive postnatal support for mothers and newborns.',
  },
  {
    id: 'reel-2',
    category: 'Laparoscopic Surgery',
    title: 'Benefits of Keyhole Laparoscopic Surgery',
    duration: '02:50',
    doctor: 'Dr. Vijay Kumar',
    image: CLINIC_IMAGES.surgicalSuite,
    caption: 'Less pain, minimal scarring, shorter hospital stays, and faster recovery for gallbladder, hernia, and appendix.',
  },
  {
    id: 'reel-3',
    category: 'Women’s Health',
    title: 'Understanding Hysteroscopy & Gynae Surgery',
    duration: '03:30',
    doctor: 'Dr. Bina Kumari',
    image: CLINIC_IMAGES.heroClinic,
    caption: 'How diagnostic hysteroscopy and laparoscopy help treat fibroids, endometriosis, and ovarian cysts.',
  },
  {
    id: 'reel-4',
    category: 'Hospital Facilities',
    title: 'Inside Our Modular OT & 24×7 Facilities',
    duration: '02:20',
    doctor: 'Aparna Hospital Team',
    image: CLINIC_IMAGES.diagnosticMri,
    caption: 'Explore our Modular OT, lift facility, 24-hour in-house medicine, RO water, and AC/Non-AC private rooms.',
  },
];

export const PATIENT_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'OPD Registration & Triage',
    description:
      'Visit Aparna Multi Speciality Hospital near Bajla Chowk, Deoghar or call +91 8294136115 for OPD or 24×7 emergency assistance.',
  },
  {
    step: '02',
    title: 'Specialist Consultation',
    description:
      'Consult Dr. Vijay Kumar (General & Laparoscopic Surgery), Dr. Bina Kumari (Obs & Gynae), or our general medical team.',
  },
  {
    step: '03',
    title: 'Diagnostics & Care Plan',
    description:
      'Complete lab tests, ultrasound, X-ray, CT, or MRI coordination with transparent counselling and affordable package estimates.',
  },
  {
    step: '04',
    title: 'Procedure, Labour Room or Medical Care',
    description:
      'Receive treatment in our Modular OT, dedicated labour room, or medical wing supported by 24-hour in-house pharmacy.',
  },
  {
    step: '05',
    title: 'Inpatient Comfort & Post-Care',
    description:
      'Recover in AC/Non-AC Private Rooms or our Neat & Clean General Ward with feel-like-home nursing and follow-up visits.',
  },
];

export const TESTIMONIALS: (TestimonialItem & { timeAgo?: string; avatarBg?: string })[] = [
  {
    id: 't1',
    patientName: 'Suman Kumari',
    location: 'Deoghar, Jharkhand',
    condition: 'Normal Delivery & Postnatal Care',
    treatmentSummary: 'Safe Normal Delivery in Dedicated Labour Room',
    quote:
      'Dr. Bina Kumari and the nursing staff took wonderful care of me throughout my pregnancy and delivery. The labour room and private room were very clean, and the billing was transparent and affordable.',
    doctorName: 'Dr. Bina Kumari',
    timeAgo: '2 weeks ago',
    avatarBg: '#C41E2E',
  },
  {
    id: 't2',
    patientName: 'Rajeshwar Prasad',
    location: 'Jasidih, Deoghar',
    condition: 'Gallbladder Stone',
    treatmentSummary: 'Laparoscopic Cholecystectomy',
    quote:
      'I had severe gallbladder stone pain and consulted Dr. Vijay Kumar. He explained the laparoscopic surgery clearly. With tiny incisions, I had very little pain and returned home quickly.',
    doctorName: 'Dr. Vijay Kumar',
    timeAgo: '1 month ago',
    avatarBg: '#00AAEE',
  },
  {
    id: 't3',
    patientName: 'Anjali Devi',
    location: 'Madhupur, Jharkhand',
    condition: 'Emergency LSCS & Maternity',
    treatmentSummary: 'Cesarean Section (LSCS) & Newborn Care',
    quote:
      'We came in late at night for an emergency delivery. The 24×7 emergency team, Modular OT, and 24-hour in-house medicine made everything smooth and stress-free for our family.',
    doctorName: 'Dr. Bina Kumari',
    timeAgo: '2 months ago',
    avatarBg: '#19355C',
  },
  {
    id: 't4',
    patientName: 'Manoj Kumar Jha',
    location: 'Dumka, Jharkhand',
    condition: 'Inguinal Hernia',
    treatmentSummary: 'Laparoscopic Hernia Repair',
    quote:
      'Having a former senior doctor from MAMC & Lok Nayak Hospital right here in Deoghar is a blessing. Dr. Vijay Kumar’s surgical skill and the hospital’s lift and room facilities were excellent.',
    doctorName: 'Dr. Vijay Kumar',
    timeAgo: '3 months ago',
    avatarBg: '#C41E2E',
  },
];

export const CLINICAL_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'General & Appointments',
    question: 'Where is Aparna Multi Speciality Hospital located and what are the OPD timings?',
    answer:
      'We are located Near Bajla Chowk, Deoghar, Jharkhand 814112. OPD hours are Monday to Saturday 10:00 AM – 4:00 PM and Sunday 10:00 AM – 2:00 PM. Emergency services and in-house medicine are open 24×7.',
  },
  {
    id: 'faq-2',
    category: 'General & Appointments',
    question: 'How can I book an appointment or contact the hospital?',
    answer:
      'You can call +91 8294136115 or 06432 - 313098, email aparnaclinic@gmail.com, or submit the online appointment/feedback form on our website.',
  },
  {
    id: 'faq-3',
    category: 'Maternity & Gynaecology',
    question: 'What maternity and gynaecology services does Dr. Bina Kumari provide?',
    answer:
      'Dr. Bina Kumari (M.B.B.S, DGO) provides antenatal checkups, normal delivery, Cesarean (LSCS), postnatal care, Hysterectomy, Myomectomy, Ovarian Cystectomy, BTL Tubectomy, D&E, D&C, Vault Prolapse Surgery, Vaginal Hysterectomy, and Hysteroscopy.',
  },
  {
    id: 'faq-4',
    category: 'Surgery & Recovery',
    question: 'What surgeries does Dr. Vijay Kumar perform?',
    answer:
      'Dr. Vijay Kumar (M.B.B.S, M.S, FMAS, FIAGES) performs General and Laparoscopic surgeries including Gallbladder Stone, Hernia, Appendix, Hydrocele, Kidney/CBD Stone, Piles, Anal Fissures, Fistula, Intestinal Obstruction/Perforation, Lipoma, S.cyst, and Foreign Body Removal.',
  },
  {
    id: 'faq-5',
    category: 'Surgery & Recovery',
    question: 'Why choose laparoscopic surgery over open surgery?',
    answer:
      'Laparoscopic surgery uses small incisions and specialized instruments, resulting in less post-operative pain, minimal scarring, shorter hospital stays, faster recovery, and fewer complications.',
  },
  {
    id: 'faq-6',
    category: 'Facilities & Billing',
    question: 'What facilities are available at Aparna Multi Speciality Hospital?',
    answer:
      'Our hospital features a Modular OT, dedicated Labour Room, 24-hour in-house medicine, Lift facility, RO drinking water, Parking facility, AC & Non-AC Private Rooms, and a Neat & Clean General Ward with easy, affordable billing.',
  },
];

export const INSURANCE_TPA_PARTNERS = [
  'Easy & Affordable Self-Pay Maternity Packages (Normal & LSCS)',
  'Transparent Laparoscopic & General Surgery Packages',
  '24-Hour In-House Pharmacy Consolidated Billing',
  'Discounted Preventive & Antenatal Health Checkup Packages',
  'Itemized Discharge Summaries & Bills for Insurance Reimbursement',
  'AC / Non-AC Private Room & General Ward Flexible Options',
];

export const PATIENT_RIGHTS = [
  {
    title: 'Respectful & Compassionate Care',
    detail: 'Receive dignified medical, maternity, and surgical treatment without discrimination.',
  },
  {
    title: 'Informed Consent & Clarity',
    detail: 'Receive clear explanations of diagnosis, surgical options, and expected risks prior to consent.',
  },
  {
    title: 'Easy & Affordable Billing Transparency',
    detail: 'Understand package estimates, room charges, and itemized bills clearly before admission.',
  },
  {
    title: 'Privacy & Confidentiality',
    detail: 'Maintain strict confidentiality of personal health, maternity, and surgical records.',
  },
  {
    title: '24×7 Emergency & Medicine Access',
    detail: 'Prompt access to emergency stabilization and 24-hour in-house medicine support.',
  },
];

export const PATIENT_RESPONSIBILITIES = [
  'Provide accurate medical history, pregnancy records, allergies, and current medications.',
  'Follow pre-operative fasting, medication, and post-discharge follow-up instructions.',
  'Respect hospital visiting hours, cleanliness, and quiet zones in wards and labour rooms.',
  'Settle hospital bills promptly as per agreed package or room-category terms.',
];
