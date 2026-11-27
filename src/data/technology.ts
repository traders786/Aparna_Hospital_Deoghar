import { CLINIC_IMAGES } from './clinicInfo';

export interface TechItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  clinicalAdvantage: string;
  applications: string[];
  image: string;
}

export interface TechnologyCategory {
  slug: 'surgical' | 'physiotherapy-rehab' | 'diagnostics';
  title: string;
  heroTitle: string;
  heroDescription: string;
  image: string;
  items: TechItem[];
}

export interface OrbitalTechMachine {
  id: string;
  name: string;
  shortLabel: string;
  category: string;
  image: string;
  to: string;
}

export const ORBITAL_TECH_MACHINES: OrbitalTechMachine[] = [
  {
    id: 'orb-1',
    name: 'Modular Operation Theatre',
    shortLabel: 'Modular OT',
    category: 'Surgical',
    image: CLINIC_IMAGES.surgicalSuite,
    to: '/technology/surgical',
  },
  {
    id: 'orb-2',
    name: 'HD Laparoscopic Surgery System',
    shortLabel: 'Laparoscopy',
    category: 'Surgical',
    image: CLINIC_IMAGES.surgicalSuite,
    to: '/technology/surgical',
  },
  {
    id: 'orb-3',
    name: 'Dedicated Labour Room',
    shortLabel: 'Labour Room',
    category: 'Maternity',
    image: CLINIC_IMAGES.heroClinic,
    to: '/technology/surgical',
  },
  {
    id: 'orb-4',
    name: 'Diagnostic & Operative Hysteroscopy',
    shortLabel: 'Hysteroscopy',
    category: 'Gynaecology',
    image: CLINIC_IMAGES.physiotherapyRehab,
    to: '/technology/surgical',
  },
  {
    id: 'orb-5',
    name: 'Urology & Endourology Suite',
    shortLabel: 'Endourology',
    category: 'Surgical',
    image: CLINIC_IMAGES.diagnosticMri,
    to: '/technology/surgical',
  },
  {
    id: 'orb-6',
    name: '24-Hour In-House Medicine Pharmacy',
    shortLabel: '24×7 Pharmacy',
    category: 'Medicine Facility',
    image: CLINIC_IMAGES.heroClinic,
    to: '/technology/diagnostics',
  },
  {
    id: 'orb-7',
    name: 'Ultrasound, X-Ray, CT & MRI Support',
    shortLabel: 'Imaging Wing',
    category: 'Diagnostics',
    image: CLINIC_IMAGES.diagnosticMri,
    to: '/technology/diagnostics',
  },
  {
    id: 'orb-8',
    name: 'AC & Non-AC Private Rooms + General Ward',
    shortLabel: 'Patient Wards',
    category: 'Inpatient Care',
    image: CLINIC_IMAGES.physiotherapyRehab,
    to: '/technology/physiotherapy-rehab',
  },
];

export const TECHNOLOGY_CATEGORIES: Record<TechnologyCategory['slug'], TechnologyCategory> = {
  surgical: {
    slug: 'surgical',
    title: 'Modular OT & Surgical Technology',
    heroTitle: 'Modern Modular OT, Laparoscopy & Dedicated Labour Room',
    heroDescription:
      'Equipped for safe normal deliveries, Cesarean sections (LSCS), General Surgery, Laparoscopic Surgery, Hysteroscopy, and Urology in Deoghar.',
    image: CLINIC_IMAGES.surgicalSuite,
    items: [
      {
        id: 'modular-ot',
        name: 'Modular Operation Theatre',
        subtitle: 'Sterile Surgical Suite for Maternity, General & Laparoscopic Surgery',
        description:
          'Our Modular OT maintains strict infection-control standards, modern surgical lighting, and continuous patient monitoring for safe elective and emergency operations.',
        clinicalAdvantage:
          'Supports safe Cesarean deliveries (LSCS), abdominal surgeries, and minimally invasive procedures with low infection risk.',
        applications: [
          'General & Laparoscopic Surgery',
          'Lower Segment Cesarean Section (LSCS)',
          'Hysterectomy, Myomectomy & Ovarian Cystectomy',
          'Plastic & Reconstructive Procedures',
        ],
        image: CLINIC_IMAGES.surgicalSuite,
      },
      {
        id: 'hd-laparoscopy',
        name: 'Advanced Laparoscopic & Hysteroscopic Systems',
        subtitle: 'Minimally Invasive Keyhole Visualization',
        description:
          'High-definition laparoscopic and hysteroscopic instrumentation enables keyhole access through tiny incisions for faster recovery and minimal scarring.',
        clinicalAdvantage:
          'Reduces post-operative pain, hospital stay duration, and recovery time compared to traditional open surgery.',
        applications: [
          'Gallbladder Stone & Appendix Surgery',
          'Hernia Repair & Diagnostic Laparoscopy',
          'Endometriosis, Fibroids & Ovarian Cysts',
          'Diagnostic & Operative Hysteroscopy',
        ],
        image: CLINIC_IMAGES.heroClinic,
      },
      {
        id: 'labour-room',
        name: 'Dedicated Maternity Labour Room',
        subtitle: 'Safe, Hygienic & Supportive Childbirth Environment',
        description:
          'Designed specifically for expectant mothers, our labour room provides continuous maternal-fetal monitoring with immediate Modular OT backup if needed.',
        clinicalAdvantage:
          'Ensures calm, family-centred normal deliveries and prompt emergency readiness.',
        applications: [
          'Normal Vaginal Deliveries',
          'High-Risk Pregnancy Monitoring',
          'Immediate Newborn & Postnatal Stabilization',
        ],
        image: CLINIC_IMAGES.specialistFemale,
      },
    ],
  },
  'physiotherapy-rehab': {
    slug: 'physiotherapy-rehab',
    title: 'Inpatient Comfort & Post-Operative Recovery',
    heroTitle: 'Feel-Like-Home Inpatient Wards & Recovery Facilities',
    heroDescription:
      'Thoughtfully designed patient rooms, lift access, RO drinking water, parking, and attentive nursing support for smooth recovery.',
    image: CLINIC_IMAGES.physiotherapyRehab,
    items: [
      {
        id: 'private-rooms',
        name: 'AC & Non-AC Private Rooms',
        subtitle: 'Quiet, Comfortable Recovery for Mothers & Surgical Patients',
        description:
          'Spacious private rooms equipped for patient and attendant comfort, supporting peaceful postnatal and post-operative healing.',
        clinicalAdvantage:
          'Promotes rest, hygiene, and family presence during recovery.',
        applications: [
          'Post-Delivery & Cesarean Recovery',
          'Post-Surgical Inpatient Stays',
          'Attendant-Friendly Private Accommodation',
        ],
        image: CLINIC_IMAGES.physiotherapyRehab,
      },
      {
        id: 'general-ward-amenities',
        name: 'Neat & Clean General Ward + Campus Amenities',
        subtitle: 'Lift Facility, RO Drinking Water & Parking',
        description:
          'Our clean general ward, patient-friendly lift facility, purified RO drinking water, and on-site parking ensure accessible care for every family.',
        clinicalAdvantage:
          'Affordable inpatient care without compromising hygiene or accessibility.',
        applications: [
          'Easy Wheelchair & Stretcher Lift Access',
          '24×7 Nursing & Postnatal Monitoring',
          'Affordable & Transparent Billing',
        ],
        image: CLINIC_IMAGES.heroClinic,
      },
    ],
  },
  diagnostics: {
    slug: 'diagnostics',
    title: 'Diagnostics & 24-Hour Medicine Facility',
    heroTitle: '24-Hour In-House Medicine & Diagnostic Support',
    heroDescription:
      'Round-the-clock pharmacy availability alongside laboratory analysis and imaging coordination (X-Ray, CT, MRI, Ultrasound).',
    image: CLINIC_IMAGES.diagnosticMri,
    items: [
      {
        id: 'in-house-pharmacy',
        name: '24 Hours In-House Medicine',
        subtitle: 'Always-Open Hospital Pharmacy',
        description:
          'Essential surgical, maternity, paediatric, and emergency medications are stocked on-site 24 hours a day so families never face delays.',
        clinicalAdvantage:
          'Immediate medication access during night-time emergencies, deliveries, and post-operative recovery.',
        applications: [
          '24×7 Emergency Medications',
          'Maternity & Postnatal Prescriptions',
          'Surgical & General Medicine Supplies',
        ],
        image: CLINIC_IMAGES.heroClinic,
      },
      {
        id: 'diagnostic-imaging',
        name: 'Comprehensive Diagnostic & Lab Services',
        subtitle: 'X-Ray, CT Scan, MRI, Ultrasound & Laboratory Analysis',
        description:
          'Accurate diagnostic support enables our doctors to evaluate abdominal, urological, obstetric, and medical conditions without guesswork.',
        clinicalAdvantage:
          'Faster clinical decision-making for surgical planning and maternity care.',
        applications: [
          'Antenatal & Abdominal Ultrasound',
          'X-Ray, CT Scan & MRI Coordination',
          'Routine & Pre-Operative Blood/Urine Labs',
        ],
        image: CLINIC_IMAGES.diagnosticMri,
      },
    ],
  },
};
