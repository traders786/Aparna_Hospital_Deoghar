export interface ClinicCenter {
  name: string;
  address: string;
  timings: string;
  phone: string;
  phoneHref: string;
}

export const CLINIC_INFO = {
  name: 'Aparna Multi Speciality Hospital',
  specialityName: 'Aparna Multi Speciality Hospital',
  subtitle: 'Maternity, Obstetrics & Gynaecology, General & Laparoscopic Surgery',
  fullTitle:
    'Aparna Multi Speciality Hospital — Maternity, General Surgery & Laparoscopic Surgery in Deoghar',
  badgeLabel: 'Deoghar · Bajla Chowk',
  tagline:
    'Quality Care for Maternity, Delivery & Cesarean, General Surgery & Laparoscopic Surgery in Deoghar, Jharkhand',
  leadDoctor: 'Dr. Vijay Kumar & Dr. Bina Kumari',
  leadDoctorShort: 'Dr. Vijay Kumar',
  leadDoctorCredentials: 'M.B.B.S, M.S, FMAS, FIAGES · Laparoscopic & General Surgeon',
  leadDoctorFellowship: 'Former Senior Doctor, MAMC & Lok Nayak Hospital, New Delhi',
  foundedYear: 2017,
  addressLine1: 'Near Bajla Chowk, Deoghar',
  addressLine2: 'Deoghar, Jharkhand 814112, India',
  fullAddress: 'Near Bajla Chowk, Deoghar, Jharkhand 814112, India',
  phone: '+91 8294136115',
  phoneHref: 'tel:+918294136115',
  secondaryPhone: '06432 - 313098',
  secondaryPhoneHref: 'tel:+916432313098',
  whatsappNumber: '918294136115',
  whatsappDisplay: '+91 8294136115',
  email: 'aparnaclinic@gmail.com',
  website: 'www.aparnamultispecialityhospital.in',
  hours: 'Mon–Sat: 10:00 AM – 04:00 PM · Sun: 10:00 AM – 02:00 PM · 24×7 Emergency',
  primaryHours: 'Mon–Sat: 10:00 AM – 04:00 PM | Sun: 10:00 AM – 02:00 PM',
  emergencyNote: '24×7 Emergency Services & 24 Hours In-House Medicine · Near Bajla Chowk, Deoghar',
  centers: [
    {
      name: 'Aparna Multi Speciality Hospital (Main Campus)',
      address: 'Near Bajla Chowk, Deoghar, Jharkhand 814112',
      timings: 'Mon–Sat: 10:00 AM – 04:00 PM · Sun: 10:00 AM – 02:00 PM',
      phone: '+91 8294136115',
      phoneHref: 'tel:+918294136115',
    },
    {
      name: '24×7 Emergency & In-House Pharmacy Desk',
      address: 'Aparna Clinic — Maternity & Surgical Centre, Bajla Chowk, Deoghar',
      timings: 'Open 24 Hours · Emergency, Labour Room & In-House Medicine',
      phone: '06432 - 313098',
      phoneHref: 'tel:+916432313098',
    },
  ] as ClinicCenter[],
  socialLinks: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    youtube: 'https://www.youtube.com/',
    linkedin: 'https://www.linkedin.com/',
  },
};

const BASE = import.meta.env.BASE_URL;

export const CLINIC_IMAGES = {
  heroClinic: `${BASE}src/assets/images/hero_spine_clinic_1794931045284.jpg`,
  surgicalSuite: `${BASE}src/assets/images/surgical_robotics_suite_1794931045722.jpg`,
  diagnosticMri: `${BASE}src/assets/images/spine_diagnostic_mri_1794931045487.jpg`,
  physiotherapyRehab: `${BASE}src/assets/images/physiotherapy_rehab_1794931046089.jpg`,
  doctorPortrait: `${BASE}src/assets/images/doctor_team_portrait_1794931046293.jpg`,
  heritageHealing: `${BASE}images/babadham-mandir-deoghar.jpg`,
  surgeonMale: `${BASE}images/dr-vijay-kumar.jpg`,
  specialistFemale: `${BASE}images/dr-bina-kumari.jpg`,
  journeyBg: `${BASE}src/assets/images/spine_patient_journey_bg_1794933434675.jpg`,
};
