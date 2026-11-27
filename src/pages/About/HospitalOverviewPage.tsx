import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { PageBanner } from '../../components/Hero/PageBanner';
import { SafeImage } from '../../components/Media/SafeImage';
import { ClinicButton } from '../../components/Buttons/ClinicButton';
import { CLINIC_IMAGES } from '../../data/clinicInfo';
import { CLINICAL_MILESTONES } from '../../data/aboutAndResearch';

export const HospitalOverviewPage: React.FC = () => {
  useDocumentMeta({
    title: 'Hospital Overview | About Aparna Multi Speciality Hospital',
    description:
      'Aparna Multi Speciality Hospital near Bajla Chowk, Deoghar — Quality Care for Maternity, Delivery & Cesarean, Obstetrics & Gynaecology, General Surgery & Laparoscopic Surgery led by Dr. Vijay Kumar and Dr. Bina Kumari.',
    canonicalPath: '/about/overview',
  });

  return (
    <div>
      <PageBanner
        eyebrow="About Aparna Hospital"
        title="Hospital Overview"
        subtitle="Aparna Multi Speciality Hospital — Quality Care for Maternity, General Surgery & Laparoscopic Surgery in Deoghar, Jharkhand."
        breadcrumbs={[
          { label: 'About Us', to: '/about/overview' },
          { label: 'Hospital Overview' },
        ]}
      />

      <section className="py-16 lg:py-[100px] bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6">
              <div className="rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(33,50,69,0.08)] h-full min-h-[320px]">
                <SafeImage
                  src={CLINIC_IMAGES.heroClinic}
                  alt="Aparna Multi Speciality Hospital in Deoghar, Jharkhand"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
              <h2 className="heading-section">
                Quality Maternity, General &amp; Laparoscopic Care in Deoghar
              </h2>
              <p className="body-copy">
                Aparna Multi Speciality Hospital is a trusted hospital near Bajla Chowk, Deoghar for Delivery and Cesarean, Obstetrics and Gynaecology, General Surgery, Urology, Hysteroscopy, Plastic Surgery, and Laparoscopic Surgery—equipped with a modern Modular OT, dedicated labour room, and 24-hour in-house medicine.
              </p>
              <p className="body-copy">
                Led by <strong>Dr. Vijay Kumar</strong> (M.B.B.S, M.S, FMAS, FIAGES — Former senior doctor, Maulana Azad Medical College and Lok Nayak Hospital, New Delhi) and <strong>Dr. Bina Kumari</strong> (M.B.B.S, DGO — Gynecologist and Obstetrician), our team is committed to quality healthcare at an affordable cost.
              </p>
              <ul className="space-y-2.5 pt-2 text-[15px] font-semibold text-[#213245]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#025EC1] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>24×7 Emergency Services, Dedicated Labour Room &amp; 24-Hour In-House Medicine</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#025EC1] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Modular OT for General Surgery, Laparoscopic Surgery, LSCS &amp; Gynaecology</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#025EC1] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Lift Facility, RO Drinking Water, Parking, AC/Non-AC Private Rooms &amp; Clean General Ward</span>
                </li>
              </ul>
              <div className="pt-4 flex flex-wrap gap-3">
                <ClinicButton to="/doctors">Meet Our Doctors</ClinicButton>
                <ClinicButton to="/about/facilities" variant="white">
                  Explore Facilities
                </ClinicButton>
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CLINICAL_MILESTONES.map((m) => (
              <div key={m.label} className="rounded-[12px] bg-[#F5F9FE] p-6 border border-[#025EC1]/12">
                <p className="text-3xl font-extrabold text-[#025EC1] tabular-nums">{m.value}</p>
                <p className="mt-2 text-sm font-bold text-[#213245]">{m.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: 'Vision, Mission & Core Values', to: '/about/vision-mission' },
              { title: 'Leadership Team', to: '/about/leadership' },
              { title: 'Accreditations & Certifications', to: '/about/accreditations' },
              { title: 'Facilities & Infrastructure', to: '/about/facilities' },
            ].map((navCard) => (
              <Link
                key={navCard.to}
                to={navCard.to}
                className="card-surface p-5 flex items-center justify-between gap-3 font-bold text-[#213245] hover:text-[#025EC1]"
              >
                <span>{navCard.title}</span>
                <ArrowRight className="w-4 h-4 text-[#025EC1] shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
