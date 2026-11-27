import { CLINIC_IMAGES } from './clinicInfo';

export interface DoctorProfile {
  slug: string;
  name: string;
  designation: string;
  department: string;
  specialization: string;
  experienceLabel: string;
  image: string;
  focusAreas: string[];
  summary: string;
  clinicalApproach: string;
  academicRole: string;
  consultationDays: string;
  languages: string[];
}

export const DOCTORS: DoctorProfile[] = [
  {
    slug: 'dr-vijay-kumar',
    name: 'Dr. Vijay Kumar',
    designation: 'M.B.B.S, M.S, FMAS, FIAGES · Laparoscopic & General Surgeon',
    department: 'General & Laparoscopic Surgery',
    specialization:
      'Minimally Invasive Laparoscopic Surgery, General Surgery, Gallbladder, Hernia & Urology Procedures',
    experienceLabel: '9+ Years Surgical Excellence',
    image: CLINIC_IMAGES.surgeonMale,
    focusAreas: [
      'Laparoscopic Cholecystectomy (Gallbladder Stone) & Appendectomy',
      'Hernia, Hydrocele, Piles, Anal Fissure & Fistula Surgery',
      'Kidney Stone, CBD Stone & Endourology Interventions',
      'Intestinal Obstruction, Perforation, Lipoma & Sebaceous Cyst Surgery',
    ],
    summary:
      'Former senior doctor at Maulana Azad Medical College (MAMC) and Lok Nayak Hospital, New Delhi. Dr. Vijay Kumar (M.B.B.S, M.S, FMAS, FIAGES) leads General and Laparoscopic Surgery at Aparna Multi Speciality Hospital, Deoghar—delivering safe, minimally invasive, and evidence-based surgical care with faster recovery and minimal scarring.',
    clinicalApproach:
      'Combines Maulana Azad Medical College and Lok Nayak Hospital surgical training with modern Modular OT laparoscopy to ensure precision, reduced post-operative pain, and shorter hospital stays.',
    academicRole:
      'Fellow in Minimal Access Surgery (FMAS) & Fellow of Indian Association of Gastrointestinal Endo Surgeons (FIAGES) · Former Senior Doctor, MAMC & Lok Nayak Hospital, New Delhi.',
    consultationDays: 'Mon–Sat: 10:00 AM – 04:00 PM · Sun: 10:00 AM – 02:00 PM',
    languages: ['English', 'Hindi'],
  },
  {
    slug: 'dr-bina-kumari',
    name: 'Dr. Bina Kumari',
    designation: 'M.B.B.S, DGO · Gynecologist and Obstetrician',
    department: 'Obstetrics & Gynaecology',
    specialization:
      'Normal Delivery, Cesarean (LSCS), High-Risk Pregnancy, Hysterectomy & Hysteroscopy',
    experienceLabel: '9+ Years Maternity & Gynae Care',
    image: CLINIC_IMAGES.specialistFemale,
    focusAreas: [
      'Normal Delivery, Painless Labour & Cesarean Section (LSCS)',
      'Abdominal & Vaginal Hysterectomy, Myomectomy & Ovarian Cystectomy',
      'Diagnostic & Operative Hysteroscopy for Infertility & Fibroids',
      'BTL Tubectomy, D&E, D&C, Vault Prolapse & Stress Urinary Incontinence Surgery',
    ],
    summary:
      'Experienced Gynecologist and Obstetrician (M.B.B.S, DGO) at Aparna Multi Speciality Hospital, Deoghar. Dr. Bina Kumari provides compassionate, comprehensive women’s healthcare spanning antenatal care, safe normal and cesarean deliveries, postnatal recovery, and advanced gynaecological & hysteroscopic surgeries.',
    clinicalApproach:
      'Prioritizes maternal and newborn safety through dedicated labour room monitoring, individualized birthing plans, and minimally invasive gynaecological care in a supportive, family-friendly environment.',
    academicRole:
      'Lead Consultant in Obstetrics, Gynaecology & Maternal Wellness at Aparna Multi Speciality Hospital, Near Bajla Chowk, Deoghar.',
    consultationDays: 'Mon–Sat: 10:00 AM – 04:00 PM · Sun: 10:00 AM – 02:00 PM',
    languages: ['English', 'Hindi'],
  },
  {
    slug: 'dr-aparna-anaesthesia-medicine-team',
    name: 'Aparna Critical Care & Anaesthesia Team',
    designation: '24×7 Emergency, General Medicine & Perioperative Anaesthesia Wing',
    department: 'General Medicine & Emergency',
    specialization: '24×7 Emergency Stabilization, General Medical Care & Safe Surgical Anaesthesia',
    experienceLabel: '24×7 In-House Coverage',
    image: CLINIC_IMAGES.doctorPortrait,
    focusAreas: [
      '24×7 Emergency Triage & Urgent Medical Support',
      'General Medicine OPD Checkups & Chronic Illness Management',
      'Perioperative Anaesthesia for Modular OT & Labour Room',
      'Post-Operative Recovery, General Ward & Private Room Care',
    ],
    summary:
      'Our dedicated team of qualified doctors, anaesthetists, and nursing professionals provides round-the-clock emergency support, general medical consultations, and safe perioperative anaesthesia at Aparna Multi Speciality Hospital, Deoghar.',
    clinicalApproach:
      'Delivers feel-like-home bedside care backed by 24-hour in-house medicine availability, diagnostic imaging coordination, and easy, affordable billing.',
    academicRole:
      'Multidisciplinary clinical governance team supporting Modular OT safety, infection control, and 24×7 emergency readiness.',
    consultationDays: '24×7 Emergency · OPD: Mon–Sat 10:00 AM – 04:00 PM',
    languages: ['English', 'Hindi'],
  },
];

export const DOCTOR_DEPARTMENTS = [
  'All Departments',
  ...Array.from(new Set(DOCTORS.map((d) => d.department))),
];
