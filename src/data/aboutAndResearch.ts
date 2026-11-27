import { CLINIC_IMAGES } from './clinicInfo';

export const CLINICAL_MILESTONES = [
  { value: '82', label: 'Patients Every Day' },
  { value: '3', label: 'Qualified Doctors' },
  { value: '9', label: 'Years Experience' },
  { value: '1,237+', label: 'Patients Treated' },
];

export const AWARDS_AND_RECOGNITIONS = [
  {
    year: 'Surgical Pedigree',
    title: 'Maulana Azad Medical College & Lok Nayak Hospital Legacy',
    body: 'General & Laparoscopic Surgery led by Dr. Vijay Kumar (M.B.B.S, M.S, FMAS, FIAGES), former senior doctor at MAMC & Lok Nayak Hospital, New Delhi.',
  },
  {
    year: 'Maternity Excellence',
    title: 'Dedicated Labour Room & Safe Delivery Care',
    body: 'Led by Dr. Bina Kumari (M.B.B.S, DGO) providing trusted normal delivery, Cesarean (LSCS), and postnatal care in Deoghar.',
  },
  {
    year: '24×7 Readiness',
    title: 'Round-the-Clock Emergency & In-House Medicine',
    body: 'Continuous emergency support, Modular OT readiness, and 24-hour in-house pharmacy for urgent medical and surgical needs.',
  },
  {
    year: 'Patient Trust',
    title: 'Feel-Like-Home Care & Affordable Billing',
    body: 'Committed to accessible healthcare in Deoghar with transparent, affordable billing and discounted health packages.',
  },
];

export const ACHIEVEMENT_SLIDES = [
  { id: 'ach-1', year: '24×7', title: '24×7 Emergency & In-House Medicine', badge: '24×7 CARE' },
  { id: 'ach-2', year: 'MAMC', title: 'Former Senior Doctor MAMC & LNJP New Delhi', badge: 'FMAS / FIAGES' },
  { id: 'ach-3', year: '82/Day', title: '82 Patients Cared For Every Day', badge: 'OPD CARE' },
  { id: 'ach-4', year: '1,237+', title: '1,237+ Patients Successfully Treated', badge: 'TRUSTED' },
  { id: 'ach-5', year: 'MODULAR', title: 'Modern Modular OT & Dedicated Labour Room', badge: 'MODULAR OT' },
  { id: 'ach-6', year: '9 YRS', title: '9+ Years of Quality Healthcare in Deoghar', badge: 'EXPERIENCE' },
];

export const LEADERSHIP_TEAM = [
  {
    name: 'Dr. Vijay Kumar',
    role: 'M.B.B.S, M.S, FMAS, FIAGES · Laparoscopic & General Surgeon',
    bio: 'Former senior doctor at Maulana Azad Medical College and Lok Nayak Hospital, New Delhi. Leads General Surgery, Laparoscopic Surgery, and Urology at Aparna Multi Speciality Hospital, Deoghar.',
    doctorSlug: 'dr-vijay-kumar',
    image: CLINIC_IMAGES.surgeonMale,
  },
  {
    name: 'Dr. Bina Kumari',
    role: 'M.B.B.S, DGO · Gynecologist and Obstetrician',
    bio: 'Leads Maternity, Delivery & Cesarean (LSCS), Obstetrics & Gynaecology, and Hysteroscopy services—delivering safe, compassionate care for mothers and women across Deoghar.',
    doctorSlug: 'dr-bina-kumari',
    image: CLINIC_IMAGES.specialistFemale,
  },
  {
    name: 'Aparna Critical Care & Anaesthesia Team',
    role: '24×7 Emergency, General Medicine & Perioperative Wing',
    bio: 'Qualified doctors, anaesthetists, and nursing professionals supporting Modular OT surgeries, labour room deliveries, and 24×7 emergency stabilization.',
    doctorSlug: 'dr-aparna-anaesthesia-medicine-team',
    image: CLINIC_IMAGES.doctorPortrait,
  },
];

export const ACCREDITATIONS = [
  {
    code: 'FMAS',
    title: 'Fellowship in Minimal Access Surgery (FMAS)',
    status: 'Dr. Vijay Kumar · Laparoscopic & General Surgery',
    description:
      'Recognized fellowship credential in minimally invasive laparoscopic procedures for gallbladder, hernia, appendix, and abdominal disorders.',
  },
  {
    code: 'FIAGES',
    title: 'Fellow of Indian Association of Gastrointestinal Endo Surgeons',
    status: 'Dr. Vijay Kumar · GI & Endoscopic Surgery',
    description:
      'Specialized certification in gastrointestinal minimal access surgery ensuring safe, evidence-based operative standards.',
  },
  {
    code: 'DGO',
    title: 'Diploma in Gynaecology & Obstetrics (M.B.B.S, DGO)',
    status: 'Dr. Bina Kumari · Maternity & Women’s Health',
    description:
      'Dedicated clinical training in safe normal childbirth, Cesarean (LSCS), high-risk obstetrics, and gynaecological surgery.',
  },
  {
    code: 'MODULAR OT',
    title: 'Modular Operation Theatre & Dedicated Labour Room',
    status: 'Hospital Infrastructure & Safety Standards',
    description:
      'Modern sterile surgical suite, dedicated labour room, 24-hour in-house medicine, RO water, lift facility, and hygienic wards.',
  },
];

export const HOSPITAL_FACILITIES = [
  {
    title: 'Modular Operation Theatre (Modular OT)',
    detail:
      'Well-equipped modern operation theatre supporting General Surgery, Laparoscopic Surgery, LSCS, Urology, and Gynaecological procedures.',
    image: CLINIC_IMAGES.surgicalSuite,
  },
  {
    title: 'Dedicated Labour Room & Maternity Wing',
    detail:
      'Safe, hygienic labour room for normal deliveries with immediate Modular OT backup and attentive postnatal care for mother and baby.',
    image: CLINIC_IMAGES.heroClinic,
  },
  {
    title: '24 Hours In-House Medicine & Diagnostics',
    detail:
      'Round-the-clock in-house pharmacy alongside laboratory testing and diagnostic imaging coordination (X-Ray, CT, MRI, Ultrasound).',
    image: CLINIC_IMAGES.diagnosticMri,
  },
  {
    title: 'AC & Non-AC Private Rooms + Neat General Ward',
    detail:
      'Comfortable inpatient rooms, Lift Facility, RO Drinking Water, and Parking Facility designed for a feel-like-home recovery.',
    image: CLINIC_IMAGES.physiotherapyRehab,
  },
];

export const RESEARCH_PUBLICATIONS = [
  {
    year: '2025',
    category: 'Laparoscopic Surgery',
    title: 'Minimally Invasive Laparoscopic Management of Gallbladder & Hernia Cases in Semi-Urban Jharkhand',
    journal: 'Clinical Surgical Audit — Aparna Multi Speciality Hospital, Deoghar',
    authors: 'Dr. Vijay Kumar et al.',
    summary:
      'Outcome review demonstrating shorter hospital stays, minimal scarring, and rapid return to daily activities following keyhole laparoscopic surgery.',
  },
  {
    year: '2024',
    category: 'Maternity & Obstetrics',
    title: 'Safe Maternal & Neonatal Outcomes Through Dedicated Labour Room & Prompt LSCS Protocols',
    journal: 'Obstetrics & Maternity Quality Review — Deoghar',
    authors: 'Dr. Bina Kumari et al.',
    summary:
      'Evaluation of structured antenatal checkups, intrapartum monitoring, and postnatal care in reducing maternal complications.',
  },
  {
    year: '2023',
    category: 'Gynaecology',
    title: 'Diagnostic & Operative Hysteroscopy in Abnormal Uterine Bleeding and Infertility Workups',
    journal: 'Gynaecological Practice Notes',
    authors: 'Dr. Bina Kumari, Dr. Vijay Kumar',
    summary:
      'Clinical findings highlighting high diagnostic accuracy and scarless recovery using outpatient and short-stay hysteroscopy.',
  },
];

export const FELLOWSHIP_PROGRAMS = [
  {
    id: 'fell-surgical',
    title: 'Surgical & Laparoscopic Clinical Observership',
    duration: '3 – 6 Months',
    eligibility: 'MBBS / MS Surgery Residents & Medical Graduates',
    description:
      'Structured clinical observership in general and laparoscopic surgery with Modular OT exposure and perioperative patient care.',
    highlights: [
      'Hands-on exposure to Modular OT protocols and laparoscopic instrumentation',
      'Mentorship under Dr. Vijay Kumar (Former Senior Doctor, MAMC & LNJP New Delhi)',
      'Pre-operative diagnostic workup and post-operative ward rounds',
    ],
  },
  {
    id: 'fell-obgyn',
    title: 'Obstetrics, Gynaecology & Maternity Training',
    duration: '3 – 6 Months',
    eligibility: 'MBBS / DGO / MS Obs-Gynae Trainees',
    description:
      'Comprehensive maternity, labour room, LSCS, and hysteroscopic gynaecology clinical training under senior specialist supervision.',
    highlights: [
      'Antenatal clinic evaluation and labour room delivery assistance',
      'LSCS, Hysterectomy, and Hysteroscopy perioperative observation',
      'Postnatal mother-and-baby care protocols under Dr. Bina Kumari',
    ],
  },
];

export const OPEN_POSITIONS = [
  {
    id: 'pos-rmo',
    title: 'Resident Medical Officer (RMO)',
    department: '24×7 Emergency & Inpatient Wards',
    type: 'Full-Time · Deoghar',
    summary: 'Manage emergency triage, ward rounds, and coordinate with senior surgeons and obstetricians.',
  },
  {
    id: 'pos-nurse',
    title: 'Staff Nurse (Labour Room & Modular OT)',
    department: 'Maternity & Surgical Nursing',
    type: 'Full-Time · Shift Basis',
    summary: 'GNM / B.Sc Nursing professionals experienced in labour room assistance, OT sterilization, and postnatal care.',
  },
  {
    id: 'pos-pharmacist',
    title: 'In-House Pharmacist',
    department: '24-Hour Medicine Facility',
    type: 'Full-Time · Rotational Shifts',
    summary: 'D.Pharm / B.Pharm registered pharmacist for 24-hour prescription dispensing and inventory management.',
  },
];
