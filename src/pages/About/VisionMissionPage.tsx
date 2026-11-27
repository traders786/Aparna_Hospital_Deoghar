import React from 'react';
import { Target, Compass, HeartHandshake, ShieldCheck, Microscope, GraduationCap } from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { PageBanner } from '../../components/Hero/PageBanner';
import { ClinicButton } from '../../components/Buttons/ClinicButton';

export const VisionMissionPage: React.FC = () => {
  useDocumentMeta({
    title: 'Vision, Mission & Core Values | Aparna Multi Speciality Hospital',
    description:
      'Discover Aparna Multi Speciality Hospital’s vision to deliver ethical, compassionate, and affordable maternity, general surgery, and laparoscopic care in Deoghar.',
    canonicalPath: '/about/vision-mission',
  });

  const coreValues = [
    {
      icon: HeartHandshake,
      title: 'Compassionate, Family-Centred Care',
      description:
        'We prioritize empathy, respect, and clear communication—ensuring mothers, surgical patients, and families feel supported at every step.',
    },
    {
      icon: ShieldCheck,
      title: 'Surgical & Maternity Safety',
      description:
        'Standardized Modular OT sterilization, dedicated labour room monitoring, and 24×7 emergency readiness.',
    },
    {
      icon: Microscope,
      title: 'Modern Minimally Invasive Techniques',
      description:
        'Advancing laparoscopic surgery, hysteroscopy, and endourology for smaller incisions, less pain, and faster recovery.',
    },
    {
      icon: GraduationCap,
      title: 'Qualified Doctors & Affordable Care',
      description:
        'Led by Dr. Vijay Kumar (Former Senior Doctor, MAMC & LNJP New Delhi) and Dr. Bina Kumari (DGO) with easy, affordable billing.',
    },
  ];

  return (
    <div>
      <PageBanner
        eyebrow="About Aparna Multi Speciality Hospital"
        title="Vision, Mission & Core Values"
        subtitle="Our guiding commitment to delivering safe, compassionate, and affordable maternity and surgical healthcare in Deoghar."
        breadcrumbs={[
          { label: 'About Us', to: '/about/overview' },
          { label: 'Vision, Mission & Core Values' },
        ]}
      />

      <section className="py-16 lg:py-[100px] bg-white">
        <div className="site-container space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-[12px] bg-[#FEF7F7] border border-[#C41E2E]/15 p-8">
              <div className="w-12 h-12 rounded-[12px] bg-[#C41E2E] text-white flex items-center justify-center mb-5">
                <Target className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-bold text-[#2B2A2E]">Our Vision</h2>
              <p className="body-copy mt-3">
                To be Deoghar’s most trusted multi-speciality hospital for Maternity, Obstetrics &amp; Gynaecology, General Surgery, and Laparoscopic Surgery—delivering modern healthcare with warmth and integrity.
              </p>
            </div>

            <div className="rounded-[12px] bg-[#FEF7F7] border border-[#C41E2E]/15 p-8">
              <div className="w-12 h-12 rounded-[12px] bg-[#C41E2E] text-white flex items-center justify-center mb-5">
                <Compass className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-bold text-[#2B2A2E]">Our Mission</h2>
              <p className="body-copy mt-3">
                To provide accessible, evidence-based medical and surgical care supported by our Modular OT, dedicated labour room, 24-hour in-house medicine, and feel-like-home inpatient services at an affordable cost.
              </p>
            </div>
          </div>

          <div>
            <h2 className="heading-section mb-8">Core Clinical Values</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {coreValues.map((val) => {
                const Icon = val.icon;
                return (
                  <div key={val.title} className="card-surface p-6">
                    <div className="w-11 h-11 rounded-[12px] bg-[#FEF7F7] text-[#C41E2E] flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-[#2B2A2E]">{val.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#555459]">
                      {val.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[12px] navy-gradient text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold">Need a Consultation or Second Opinion?</h3>
              <p className="mt-2 text-white/85 max-w-2xl">
                Consult Dr. Vijay Kumar or Dr. Bina Kumari at Aparna Multi Speciality Hospital near Bajla Chowk, Deoghar for transparent clinical guidance.
              </p>
            </div>
            <div className="shrink-0">
              <ClinicButton to="/book-appointment" variant="white">
                Book Consultation
              </ClinicButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
