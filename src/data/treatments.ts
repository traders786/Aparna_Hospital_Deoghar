import { CLINIC_IMAGES } from './clinicInfo';

export interface TreatmentFAQ {
  question: string;
  answer: string;
}

export interface TreatmentData {
  slug: string;
  title: string;
  shortTitle: string;
  category:
    | 'Maternity & Gynaecology'
    | 'General & Laparoscopic Surgery'
    | 'Urology & Reconstructive'
    | 'General Medicine & Diagnostics';
  image: string;
  heroSubtitle: string;
  overview: string;
  symptomsAndConditions: string[];
  treatmentApproach: string[];
  benefits: string[];
  procedureSteps: { step: string; detail: string }[];
  technologyUsed: { name: string; role: string }[];
  specialistSlugs: string[];
  relatedSlugs: string[];
  faqs: TreatmentFAQ[];
}

export const TREATMENTS: TreatmentData[] = [
  {
    slug: 'delivery-and-cesarean',
    title: 'Delivery and Cesarean (LSCS)',
    shortTitle: 'Delivery & Cesarean',
    category: 'Maternity & Gynaecology',
    image: CLINIC_IMAGES.heroClinic,
    heroSubtitle:
      'Safe normal deliveries, cesarean sections (LSCS), dedicated labour room care, and attentive postnatal support for mother and baby.',
    overview:
      'Aparna Multi Speciality Hospital is recognized as a trusted centre in Deoghar for Delivery and Cesarean services. Led by Dr. Bina Kumari (M.B.B.S, DGO), our maternity wing combines a dedicated labour room, modern Modular OT backup, and compassionate nursing care so mothers and families experience safe, comfortable childbirth and structured postnatal follow-up.',
    symptomsAndConditions: [
      'Normal full-term pregnancy and supervised vaginal delivery',
      'High-risk pregnancies requiring close maternal and fetal monitoring',
      'Lower Segment Cesarean Section (LSCS) for clinical indications',
      'Previous cesarean pregnancy management and birth planning',
      'Postnatal maternal wellness, lactation guidance, and newborn care',
    ],
    treatmentApproach: [
      'Regular antenatal checkups, ultrasound monitoring, and nutritional guidance',
      'Dedicated labour room equipped for safe, hygienic normal deliveries',
      'Immediate Modular OT readiness for planned or emergency LSCS',
      'Postnatal care in AC/Non-AC Private Rooms or Neat & Clean General Ward',
    ],
    benefits: [
      'Safe, comfortable environment designed for expectant mothers and families',
      'Experienced obstetrician, anaesthetist, and nursing team on site',
      '24-hour in-house medicine and emergency support',
      'Easy and affordable billing with transparent maternity packages',
    ],
    procedureSteps: [
      {
        step: '01. Antenatal Assessment',
        detail:
          'Comprehensive maternal checkups, blood work, and ultrasound scans to monitor baby growth and plan delivery.',
      },
      {
        step: '02. Admission & Labour Monitoring',
        detail:
          'Continuous fetal and maternal vitals monitoring inside our dedicated, hygienic labour room.',
      },
      {
        step: '03. Safe Normal Delivery or LSCS',
        detail:
          'Assisted normal childbirth or precision Cesarean delivery in our Modular OT with experienced anaesthesia care.',
      },
      {
        step: '04. Postnatal Recovery',
        detail:
          'Dedicated mother-and-baby monitoring, pain management, and recovery support before discharge.',
      },
    ],
    technologyUsed: [
      {
        name: 'Dedicated Labour Room',
        role: 'Equipped with essential maternal and fetal monitoring for safe deliveries.',
      },
      {
        name: 'Modular Operation Theatre',
        role: 'Sterile surgical suite ready for planned and emergency LSCS procedures.',
      },
      {
        name: '24-Hour In-House Pharmacy',
        role: 'Immediate availability of maternity, surgical, and postnatal medications.',
      },
    ],
    specialistSlugs: ['dr-bina-kumari', 'dr-aparna-anaesthesia-medicine-team'],
    relatedSlugs: ['obstetrics-and-gynaecology', 'hysteroscopy', 'medicine-facility'],
    faqs: [
      {
        question: 'Does Aparna Multi Speciality Hospital handle both normal and cesarean deliveries?',
        answer:
          'Yes. We have a dedicated labour room for normal deliveries as well as a fully equipped Modular OT and anaesthesia team for safe planned and emergency Cesarean (LSCS) deliveries.',
      },
      {
        question: 'Are private rooms available for maternity stays?',
        answer:
          'Yes. Patients can choose between AC Private Rooms, Non-AC Private Rooms, and our Neat and Clean General Ward depending on their preference and budget.',
      },
    ],
  },
  {
    slug: 'obstetrics-and-gynaecology',
    title: 'Obstetrics and Gynaecology',
    shortTitle: 'Obstetrics & Gynaecology',
    category: 'Maternity & Gynaecology',
    image: CLINIC_IMAGES.specialistFemale,
    heroSubtitle:
      'Comprehensive women’s healthcare including LSCS, Hysterectomy, Myomectomy, Ovarian Cystectomy, BTL Tubectomy, and pelvic floor surgery.',
    overview:
      'Our Obstetrics and Gynaecology department provides personalized, evidence-based care for women across every stage of life. From routine gynaecological consultations and infertility evaluation to complex surgeries such as Abdominal/Vaginal Hysterectomy, Myomectomy, and Ovarian Cystectomy, our team ensures safety, dignity, and clinical excellence.',
    symptomsAndConditions: [
      'Uterine fibroids, heavy menstrual bleeding, and pelvic pain',
      'Ovarian cysts, endometriosis, and reproductive health concerns',
      'LSCS (Lower Segment Cesarean Section) & high-risk obstetric care',
      'Uterine prolapse, vault prolapse, and stress urinary incontinence',
      'Family planning (BTL Tubectomy) and D&E / D&C procedures',
    ],
    treatmentApproach: [
      'Detailed gynaecological evaluation, ultrasound, and diagnostic hysteroscopy',
      'Medical management first whenever clinically appropriate',
      'Abdominal, Vaginal, or Laparoscopic surgical options tailored to the patient',
      'Structured post-operative follow-up and women’s wellness counselling',
    ],
    benefits: [
      'Full spectrum of procedures: LSCS, Hysterectomy, Myomectomy, Ovarian Cystectomy',
      'Specialized procedures: BTL Tubectomy, D and E, D and C, Vault Prolapse Surgery',
      'Vaginal Hysterectomy & Surgery for Stress Urinary Incontinence',
      'Compassionate female-focused care led by Dr. Bina Kumari (M.B.B.S, DGO)',
    ],
    procedureSteps: [
      {
        step: '01. Specialist Consultation',
        detail:
          'Thorough clinical history, pelvic examination, and ultrasound/lab review with Dr. Bina Kumari.',
      },
      {
        step: '02. Personalized Care Plan',
        detail:
          'Selection of medical therapy, hysteroscopic intervention, or surgical repair based on diagnosis.',
      },
      {
        step: '03. Precision Procedure',
        detail:
          'Performed in our Modular OT with experienced anaesthetists and sterile surgical protocols.',
      },
      {
        step: '04. Guided Recovery',
        detail:
          'Attentive inpatient nursing care and clear post-discharge recovery instructions.',
      },
    ],
    technologyUsed: [
      {
        name: 'Modular OT & Laparoscopy',
        role: 'Enables minimally invasive myomectomy, cystectomy, and hysterectomy.',
      },
      {
        name: 'Ultrasound & Diagnostic Support',
        role: 'Accurate imaging for uterine, ovarian, and obstetric evaluation.',
      },
    ],
    specialistSlugs: ['dr-bina-kumari', 'dr-vijay-kumar'],
    relatedSlugs: ['delivery-and-cesarean', 'hysteroscopy', 'laparoscopic-surgery'],
    faqs: [
      {
        question: 'What gynaecological surgeries are performed at Aparna Hospital?',
        answer:
          'We perform LSCS, Hysterectomy, Myomectomy, Ovarian Cystectomy, BTL Tubectomy, D and E, D and C, Vault Prolapse Surgery, Vaginal Hysterectomy, and surgery for stress urinary incontinence.',
      },
      {
        question: 'Do you treat fibroids, endometriosis, and ovarian cysts?',
        answer:
          'Yes, our hospital offers both medical management and advanced laparoscopic or hysteroscopic surgery for fibroids, endometriosis, ovarian cysts, and infertility.',
      },
    ],
  },
  {
    slug: 'general-surgery',
    title: 'General Surgery',
    shortTitle: 'General Surgery',
    category: 'General & Laparoscopic Surgery',
    image: CLINIC_IMAGES.surgicalSuite,
    heroSubtitle:
      'Expert surgical care for Hernia, Hydrocele, Appendix, Gallbladder Stone, Kidney Stone, CBD Stone, Piles, Fissures, Fistula, and abdominal emergencies.',
    overview:
      'Led by Dr. Vijay Kumar (M.B.B.S, M.S, FMAS, FIAGES — Former senior doctor at MAMC & Lok Nayak Hospital, New Delhi), our General Surgery department manages a wide range of elective and emergency surgical conditions with modern equipment, strict sterilization, and transparent pricing.',
    symptomsAndConditions: [
      'Hernia, Hydrocele, Appendix, and Gallbladder Stone disease',
      'Kidney stone and CBD (Common Bile Duct) Stone Surgery',
      'Piles (Haemorrhoids), Anal Fissures, and Fistula',
      'Hydatid Cyst Surgery, Intestinal Obstruction, and Intestinal Perforation',
      'Lipoma, Sebaceous (S.cyst) Surgery, and Foreign Body Removal',
    ],
    treatmentApproach: [
      'Accurate preoperative ultrasound, X-ray, CT, and lab assessment',
      'Minimally invasive laparoscopic preference whenever suitable',
      '24×7 emergency surgical readiness for acute appendicitis, obstruction, or perforation',
      'Structured wound care and rapid post-operative mobilization',
    ],
    benefits: [
      'Led by a former senior doctor from Maulana Azad Medical College & Lok Nayak Hospital',
      'Comprehensive coverage from minor day-care excisions to complex abdominal surgery',
      'Modular OT with modern anaesthesia and infection-control standards',
      'Easy and affordable billing for Deoghar and neighbouring districts',
    ],
    procedureSteps: [
      {
        step: '01. Surgical Evaluation',
        detail:
          'Clinical examination and diagnostic imaging to confirm diagnosis and surgical fitness.',
      },
      {
        step: '02. Pre-Operative Preparation',
        detail:
          'Anaesthesia clearance and clear counselling on open vs. laparoscopic surgical options.',
      },
      {
        step: '03. Modular OT Procedure',
        detail:
          'Precision surgery performed by Dr. Vijay Kumar and our surgical team.',
      },
      {
        step: '04. Post-Operative Care',
        detail:
          'Pain control, wound monitoring, and early discharge planning.',
      },
    ],
    technologyUsed: [
      {
        name: 'Modular Operation Theatre',
        role: 'Equipped with advanced surgical and anaesthesia monitoring systems.',
      },
      {
        name: '24×7 Emergency & Pharmacy',
        role: 'Immediate support for acute abdominal emergencies and post-op care.',
      },
    ],
    specialistSlugs: ['dr-vijay-kumar', 'dr-aparna-anaesthesia-medicine-team'],
    relatedSlugs: ['laparoscopic-surgery', 'urology-and-endourology', 'medicine-facility'],
    faqs: [
      {
        question: 'Which general surgery procedures are available at Aparna Hospital?',
        answer:
          'We treat Hernia, Hydrocele, Appendix, Gallbladder Stone, Kidney stone, CBD Stone Surgery, Piles, Anal Fissures, Fistula, Hydatid Cyst Surgery, Intestinal Obstruction, Intestinal Perforation, Lipoma, S.cyst Surgery, and Foreign Body Removal.',
      },
      {
        question: 'Are emergency surgeries available 24×7?',
        answer:
          'Yes, Aparna Multi Speciality Hospital provides 24×7 emergency services for acute surgical conditions such as appendicitis, intestinal obstruction, and perforation.',
      },
    ],
  },
  {
    slug: 'laparoscopic-surgery',
    title: 'Laparoscopic Surgery',
    shortTitle: 'Laparoscopic Surgery',
    category: 'General & Laparoscopic Surgery',
    image: CLINIC_IMAGES.surgicalSuite,
    heroSubtitle:
      'Minimally invasive keyhole surgery using small incisions for hernias, gallbladder disease, appendicitis, endometriosis, fibroids, and ovarian cysts.',
    overview:
      'Laparoscopic surgery (minimally invasive surgery) uses small incisions and specialized high-definition instruments to diagnose and treat abdominal and pelvic conditions. At Aparna Multi Speciality Hospital, our experienced surgeons perform advanced laparoscopy for gallbladder stones, hernias, appendicitis, infertility, endometriosis, fibroids, and ovarian cysts—delivering less pain, minimal scarring, shorter hospital stays, and faster recovery.',
    symptomsAndConditions: [
      'Gallbladder stones and acute/chronic cholecystitis',
      'Inguinal, umbilical, and incisional hernias',
      'Acute or recurrent appendicitis',
      'Gynaecological conditions: infertility, endometriosis, fibroids, ovarian cysts',
      'Diagnostic laparoscopy for unexplained abdominal or pelvic pain',
    ],
    treatmentApproach: [
      'Keyhole access through tiny sub-centimeter incisions',
      'High-definition laparoscopic visualization for precise dissection',
      'Minimal blood loss and preservation of surrounding healthy tissue',
      'Early ambulation and rapid return to normal daily routine',
    ],
    benefits: [
      'Less post-operative pain and minimal surgical scarring compared to open surgery',
      'Shorter hospital stays and faster recovery times',
      'Lower risk of wound infection and post-operative complications',
      'Performed by FMAS & FIAGES certified surgeon Dr. Vijay Kumar',
    ],
    procedureSteps: [
      {
        step: '01. Pre-Op Imaging & Fitness',
        detail:
          'Ultrasound/CT review and anaesthesia evaluation prior to keyhole surgery.',
      },
      {
        step: '02. Keyhole Port Placement',
        detail:
          'Small incisions allow insertion of a high-definition laparoscope and fine instruments.',
      },
      {
        step: '03. Targeted Surgical Repair',
        detail:
          'Precise removal of gallbladder, appendix, cyst, or hernia repair under magnified view.',
      },
      {
        step: '04. Rapid Discharge',
        detail:
          'Most patients walk the same or next day and resume light activities quickly.',
      },
    ],
    technologyUsed: [
      {
        name: 'HD Laparoscopic Tower',
        role: 'High-clarity internal visualization for safe minimally invasive procedures.',
      },
      {
        name: 'Modular OT Suite',
        role: 'Controlled sterile environment with modern anaesthesia monitoring.',
      },
    ],
    specialistSlugs: ['dr-vijay-kumar', 'dr-bina-kumari'],
    relatedSlugs: ['general-surgery', 'hysteroscopy', 'obstetrics-and-gynaecology'],
    faqs: [
      {
        question: 'What are the benefits of laparoscopic surgery over traditional open surgery?',
        answer:
          'Laparoscopic surgery uses small incisions, resulting in less pain, minimal scarring, shorter hospital stays, faster recovery times, and fewer wound complications.',
      },
      {
        question: 'What conditions are treated laparoscopically at Aparna Hospital?',
        answer:
          'We perform laparoscopic surgery for hernias, gallbladder disease, appendicitis, endometriosis, fibroids, ovarian cysts, and infertility evaluation.',
      },
    ],
  },
  {
    slug: 'urology-and-endourology',
    title: 'Urology and Endourology',
    shortTitle: 'Urology & Endourology',
    category: 'Urology & Reconstructive',
    image: CLINIC_IMAGES.diagnosticMri,
    heroSubtitle:
      'Comprehensive urological diagnosis and treatment for kidney stones, urinary tract infections, prostate problems, and male infertility.',
    overview:
      'Our Urology and Endourology service provides specialized care for urinary tract and male reproductive conditions. From kidney stone management and urinary tract infections (UTIs) to prostate disorders and male infertility evaluation, our team delivers accurate diagnostics and minimally invasive endourological care.',
    symptomsAndConditions: [
      'Kidney stones, ureteric stones, and urinary obstruction',
      'Recurrent urinary tract infections (UTIs) and painful urination',
      'Prostate enlargement and urinary flow difficulties',
      'Male infertility and reproductive urological disorders',
      'Hydrocele and urinary incontinence concerns',
    ],
    treatmentApproach: [
      'Ultrasound, CT/X-ray, and laboratory urine/renal profiling',
      'Medical expulsive therapy and infection control where appropriate',
      'Minimally invasive endourological stone and prostate interventions',
      'Preventive hydration and dietary guidance to reduce stone recurrence',
    ],
    benefits: [
      'Targeted relief for kidney stones and urinary tract obstruction',
      'Minimally invasive endourological approach with faster recovery',
      'Comprehensive diagnostic and in-house medicine support',
      'Affordable, patient-friendly care in Deoghar',
    ],
    procedureSteps: [
      {
        step: '01. Urological Assessment',
        detail:
          'Symptom review, urine analysis, and ultrasound/imaging of kidneys and bladder.',
      },
      {
        step: '02. Treatment Selection',
        detail:
          'Choosing between medical therapy or endourological intervention.',
      },
      {
        step: '03. Minimally Invasive Procedure',
        detail:
          'Precision stone clearance or urological repair in our Modular OT.',
      },
      {
        step: '04. Follow-Up & Prevention',
        detail:
          'Post-procedure monitoring and long-term renal wellness advice.',
      },
    ],
    technologyUsed: [
      {
        name: 'Endourology & Imaging Support',
        role: 'Accurate localization and minimally invasive management of urinary stones.',
      },
      {
        name: 'In-House Lab & Pharmacy',
        role: 'Rapid diagnostics and 24-hour medication access.',
      },
    ],
    specialistSlugs: ['dr-vijay-kumar'],
    relatedSlugs: ['general-surgery', 'laparoscopic-surgery', 'medicine-facility'],
    faqs: [
      {
        question: 'Do you treat kidney stones and prostate problems?',
        answer:
          'Yes. Our Urology and Endourology wing offers diagnostic and surgical treatment for kidney stones, urinary tract infections, prostate problems, male infertility, and other urological disorders.',
      },
    ],
  },
  {
    slug: 'hysteroscopy',
    title: 'Hysteroscopy',
    shortTitle: 'Hysteroscopy',
    category: 'Maternity & Gynaecology',
    image: CLINIC_IMAGES.physiotherapyRehab,
    heroSubtitle:
      'Minimally invasive diagnostic and operative hysteroscopy for uterine evaluation, abnormal bleeding, polyps, fibroids, and infertility.',
    overview:
      'Hysteroscopy allows our gynaecology specialists to examine the inside of the uterus using a thin, illuminated hysteroscope without external abdominal incisions. At Aparna Multi Speciality Hospital, we provide both diagnostic and operative hysteroscopy in a safe, comfortable environment to ensure accurate diagnosis and targeted treatment.',
    symptomsAndConditions: [
      'Abnormal uterine bleeding or postmenopausal bleeding',
      'Infertility evaluation and recurrent pregnancy loss assessment',
      'Endometrial polyps and submucosal uterine fibroids',
      'Intrauterine adhesions or uterine septum',
      'Missing IUCD (copper-T) localization and removal',
    ],
    treatmentApproach: [
      'Gentle outpatient or short-stay hysteroscopic visualization',
      'Same-sitting operative removal of polyps or small fibroids when indicated',
      'Coordination with laparoscopic surgery for comprehensive fertility care',
      'Minimal discomfort and rapid return to normal routine',
    ],
    benefits: [
      'No external abdominal scars or incisions',
      'Direct visual accuracy inside the uterine cavity',
      'Short recovery time with same-day or next-day discharge',
      'Personalized care by Dr. Bina Kumari and our gynaecology team',
    ],
    procedureSteps: [
      {
        step: '01. Gynaecological Workup',
        detail:
          'Ultrasound and clinical evaluation to confirm suitability for hysteroscopy.',
      },
      {
        step: '02. Hysteroscopic Examination',
        detail:
          'A slender scope is gently guided into the uterine cavity for direct visualization.',
      },
      {
        step: '03. Targeted Intervention',
        detail:
          'Biopsy, polyp removal, or adhesiolysis performed with fine instruments if needed.',
      },
      {
        step: '04. Quick Recovery',
        detail:
          'Brief observation followed by discharge and follow-up review.',
      },
    ],
    technologyUsed: [
      {
        name: 'Diagnostic & Operative Hysteroscope',
        role: 'High-clarity uterine visualization without abdominal incisions.',
      },
    ],
    specialistSlugs: ['dr-bina-kumari'],
    relatedSlugs: ['obstetrics-and-gynaecology', 'delivery-and-cesarean', 'laparoscopic-surgery'],
    faqs: [
      {
        question: 'Is hysteroscopy a major surgery?',
        answer:
          'No. Hysteroscopy is a minimally invasive procedure performed through the natural vaginal route without any external cuts, allowing fast recovery.',
      },
    ],
  },
  {
    slug: 'plastic-surgery',
    title: 'Plastic Surgery',
    shortTitle: 'Plastic Surgery',
    category: 'Urology & Reconstructive',
    image: CLINIC_IMAGES.surgeonMale,
    heroSubtitle:
      'Reconstructive and aesthetic plastic surgery procedures performed with modern surgical precision in a safe hospital environment.',
    overview:
      'Our Plastic Surgery service offers reconstructive and corrective procedures designed to restore form, function, and confidence. Backed by our Modular OT, experienced surgical staff, and attentive nursing care, we prioritize patient safety and natural-looking outcomes.',
    symptomsAndConditions: [
      'Post-traumatic wound reconstruction and soft-tissue repair',
      'Scar revision, contracture release, and burn reconstruction',
      'Skin grafts and flap reconstruction for non-healing defects',
      'Benign skin lesion, lipoma, and cyst excision with cosmetic closure',
    ],
    treatmentApproach: [
      'Detailed pre-operative assessment of tissue healing and functional goals',
      'Fine microsurgical and reconstructive techniques for minimal scarring',
      'Sterile Modular OT protocols and attentive post-operative dressing care',
    ],
    benefits: [
      'Improved functional restoration and cosmetic outcomes',
      'Safe, hygienic hospital environment with Modular OT support',
      'Transparent counselling and affordable care',
    ],
    procedureSteps: [
      {
        step: '01. Reconstructive Consultation',
        detail: 'Assessment of the defect, scar, or functional limitation.',
      },
      {
        step: '02. Surgical Planning',
        detail: 'Tailored reconstructive or aesthetic technique explained clearly.',
      },
      {
        step: '03. Modular OT Procedure',
        detail: 'Precision surgical repair with fine suturing and tissue handling.',
      },
      {
        step: '04. Healing & Follow-Up',
        detail: 'Scheduled dressing reviews and scar-care guidance.',
      },
    ],
    technologyUsed: [
      {
        name: 'Modular Operation Theatre',
        role: 'Sterile environment supporting reconstructive and soft-tissue procedures.',
      },
    ],
    specialistSlugs: ['dr-vijay-kumar'],
    relatedSlugs: ['general-surgery', 'laparoscopic-surgery'],
    faqs: [
      {
        question: 'What types of plastic surgery are available?',
        answer:
          'We provide reconstructive soft-tissue repair, scar revision, contracture release, skin grafting, and cosmetic closure for cysts and benign lesions.',
      },
    ],
  },
  {
    slug: 'medicine-facility',
    title: 'Medicine Facility & 24×7 Diagnostics',
    shortTitle: 'Medicine Facility',
    category: 'General Medicine & Diagnostics',
    image: CLINIC_IMAGES.diagnosticMri,
    heroSubtitle:
      'Comprehensive general medical care, 24-hour in-house medicine pharmacy, outdoor checkups, and diagnostic imaging coordination (X-Ray, CT, MRI, Ultrasound).',
    overview:
      'Aparna Multi Speciality Hospital offers complete General Medicine services alongside a 24-hour in-house pharmacy so patients never have to search outside for essential medications. Our team manages acute fevers, chronic conditions, outdoor checkups, and coordinates diagnostic investigations including X-rays, CT scans, MRI scans, ultrasound scans, and laboratory analysis.',
    symptomsAndConditions: [
      'Acute infections, fever, respiratory illness, and gastrointestinal complaints',
      'Chronic conditions such as diabetes, hypertension, and thyroid disorders',
      'Routine outdoor checkups and pre-operative medical fitness',
      'Diagnostic support: X-rays, CT scans, MRI scans, ultrasound, and lab tests',
      '24-hour in-house medicine availability for inpatients and outpatients',
    ],
    treatmentApproach: [
      'Thorough physician evaluation and evidence-based medical prescriptions',
      '24-hour in-house pharmacy stocking essential and emergency medicines',
      'Coordinated laboratory analysis and diagnostic imaging',
      'Easy and affordable billing with discounted health packages',
    ],
    benefits: [
      '24-hour in-house medicine counter right inside the hospital',
      'Prompt outdoor checkup and 24×7 emergency medical stabilization',
      'Seamless coordination between general medicine, surgery, and maternity',
      'RO drinking water, lift facility, parking, and comfortable wards',
    ],
    procedureSteps: [
      {
        step: '01. OPD or Emergency Registration',
        detail: 'Quick registration for outdoor checkup or 24×7 emergency care.',
      },
      {
        step: '02. Clinical & Diagnostic Evaluation',
        detail: 'Physician checkup with laboratory tests or imaging as needed.',
      },
      {
        step: '03. Treatment & In-House Medicine',
        detail: 'Immediate medication dispensing from our 24-hour in-house pharmacy.',
      },
      {
        step: '04. Follow-Up Care',
        detail: 'Ongoing monitoring and affordable health checkup packages.',
      },
    ],
    technologyUsed: [
      {
        name: '24-Hour In-House Pharmacy',
        role: 'Round-the-clock availability of quality-assured medicines.',
      },
      {
        name: 'Diagnostic & Lab Coordination',
        role: 'Support for X-ray, ultrasound, CT, MRI, and pathology testing.',
      },
    ],
    specialistSlugs: ['dr-aparna-anaesthesia-medicine-team', 'dr-vijay-kumar'],
    relatedSlugs: ['general-surgery', 'delivery-and-cesarean', 'urology-and-endourology'],
    faqs: [
      {
        question: 'Is the medicine pharmacy open 24 hours?',
        answer:
          'Yes. Aparna Multi Speciality Hospital provides a 24-hour in-house medicine facility for both emergency and routine prescriptions.',
      },
    ],
  },
];
