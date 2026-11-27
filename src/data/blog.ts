import { CLINIC_IMAGES } from './clinicInfo';

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  authorName: string;
  authorSlug: string;
  image: string;
  excerpt: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
}

export const BLOG_CATEGORIES = [
  'All Insights',
  'Maternity & Gynaecology',
  'Laparoscopic Surgery',
  'General & Urology Care',
  'Hospital Facilities',
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'preparing-for-safe-delivery-and-cesarean-deoghar',
    title: 'Preparing for a Safe Normal Delivery or Cesarean (LSCS): A Guide for Expectant Mothers',
    category: 'Maternity & Gynaecology',
    publishedAt: 'November 12, 2026',
    readTime: '5 min read',
    authorName: 'Dr. Bina Kumari',
    authorSlug: 'dr-bina-kumari',
    image: CLINIC_IMAGES.specialistFemale,
    excerpt:
      'From regular antenatal checkups to choosing a hospital with a dedicated labour room and Modular OT backup, learn how to plan a safe, comfortable childbirth.',
    sections: [
      {
        heading: 'Why Antenatal Monitoring Matters',
        paragraphs: [
          'Regular antenatal visits allow your obstetrician to track fetal growth, blood pressure, haemoglobin levels, and placental position throughout pregnancy.',
          'At Aparna Multi Speciality Hospital in Deoghar, Dr. Bina Kumari guides expectant mothers through each trimester with ultrasound monitoring and personalized birth planning.',
        ],
      },
      {
        heading: 'Normal Delivery vs. Planned or Emergency LSCS',
        paragraphs: [
          'Whenever safe for mother and baby, normal vaginal delivery is supported inside our dedicated, hygienic labour room. If clinical factors require a Cesarean section (LSCS), our Modular OT and anaesthesia team are ready immediately.',
        ],
        bullets: [
          'Dedicated labour room with continuous maternal and fetal monitoring.',
          '24-hour in-house medicine and emergency readiness.',
          'Postnatal care in comfortable AC/Non-AC Private Rooms or Neat General Ward.',
        ],
      },
    ],
  },
  {
    slug: 'laparoscopic-surgery-benefits-gallbladder-hernia-appendix',
    title: 'Why Laparoscopic Keyhole Surgery Means Faster Recovery for Gallbladder, Hernia & Appendix',
    category: 'Laparoscopic Surgery',
    publishedAt: 'November 4, 2026',
    readTime: '4 min read',
    authorName: 'Dr. Vijay Kumar',
    authorSlug: 'dr-vijay-kumar',
    image: CLINIC_IMAGES.surgicalSuite,
    excerpt:
      'Minimally invasive laparoscopic surgery uses tiny incisions and specialized instruments—reducing pain, scarring, and hospital stay compared to open surgery.',
    sections: [
      {
        heading: 'How Laparoscopic Surgery Works',
        paragraphs: [
          'Instead of a large abdominal incision, laparoscopic surgery uses small keyhole openings and a high-definition camera to treat gallbladder stones, hernias, appendicitis, endometriosis, fibroids, and ovarian cysts.',
        ],
      },
      {
        heading: 'Key Benefits for Patients in Deoghar',
        paragraphs: [
          'Led by Dr. Vijay Kumar (M.B.B.S, M.S, FMAS, FIAGES), our Modular OT laparoscopy program helps patients return home and resume normal routines much sooner.',
        ],
        bullets: [
          'Significantly less post-operative pain and minimal surgical scarring.',
          'Shorter hospital stays and faster return to work and family life.',
          'Lower risk of wound infection and post-operative complications.',
        ],
      },
    ],
  },
  {
    slug: 'kidney-stones-and-urology-care-when-to-consult',
    title: 'Kidney Stones & Urinary Health: Early Symptoms and Endourology Treatment Options',
    category: 'General & Urology Care',
    publishedAt: 'October 25, 2026',
    readTime: '4 min read',
    authorName: 'Dr. Vijay Kumar',
    authorSlug: 'dr-vijay-kumar',
    image: CLINIC_IMAGES.diagnosticMri,
    excerpt:
      'Sudden flank pain, burning urination, or blood in urine can signal kidney stones or urinary tract infections. Early ultrasound and urology care prevent complications.',
    sections: [
      {
        heading: 'Recognizing Warning Signs Early',
        paragraphs: [
          'Kidney and ureteric stones often cause sharp back or side pain, nausea, and urinary discomfort. Ignoring persistent symptoms can lead to urinary obstruction or infection.',
        ],
        bullets: [
          'Prompt ultrasound and urine testing to locate stone size and position.',
          'Medical management for small stones and endourology procedures for larger stones.',
          'Comprehensive care for prostate problems, UTIs, and male infertility.',
        ],
      },
    ],
  },
];
