import React from 'react';
import { Globe, Plane, Video, FileCheck, HeartHandshake } from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { PageBanner } from '../../components/Hero/PageBanner';
import { AppointmentForm } from '../../components/Forms/AppointmentForm';

export const InternationalPatientsPage: React.FC = () => {
  useDocumentMeta({
    title: 'Outstation & Regional Patients | Aparna Multi Speciality Hospital',
    description:
      'Quality maternity, general surgery, and laparoscopic care in Deoghar for patients from Santhal Pargana, Jharkhand, Bihar, and neighbouring regions.',
    canonicalPath: '/patient-care/international-patients',
  });

  const pillars = [
    {
      icon: Video,
      title: 'Pre-Visit Phone & Report Review',
      detail:
        'Call +91 8294136115 or share ultrasound and lab reports before traveling to Deoghar for prompt scheduling.',
    },
    {
      icon: FileCheck,
      title: 'Easy & Affordable Packages',
      detail:
        'Upfront cost estimates for Delivery, LSCS, Laparoscopic Surgery, and inpatient stays with no hidden charges.',
    },
    {
      icon: Plane,
      title: 'Central Bajla Chowk Location',
      detail:
        'Conveniently located near Bajla Chowk, Deoghar with on-site parking and easy connectivity from Jasidih & Deoghar stations.',
    },
    {
      icon: HeartHandshake,
      title: 'Feel-Like-Home Inpatient Care',
      detail:
        'AC & Non-AC Private Rooms, Neat General Ward, RO drinking water, lift access, and 24-hour in-house medicine.',
    },
  ];

  return (
    <div>
      <PageBanner
        eyebrow="Patient Care · Deoghar & Surrounding Districts"
        title="Outstation & Regional Patients"
        subtitle="Trusted maternity, gynaecology, general surgery, and laparoscopic care for families across Deoghar, Jasidih, Madhupur, Dumka, and neighbouring regions."
        breadcrumbs={[
          { label: 'Patient Care', to: '/patient-care/patient-services' },
          { label: 'Outstation Patients' },
        ]}
      />

      <section className="py-16 lg:py-[100px] bg-white">
        <div className="site-container space-y-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-surface p-6 h-full flex flex-col">
                  <div className="w-11 h-11 rounded-[12px] bg-[#F5F9FE] text-[#025EC1] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h2 className="text-lg font-bold text-[#213245]">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#59616B]">{item.detail}</p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#025EC1]">
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span>Regional Patient Desk</span>
              </div>
              <h2 className="heading-section">
                Plan Your Visit to Aparna Multi Speciality Hospital
              </h2>
              <p className="body-copy">
                Families visit our hospital near Bajla Chowk, Deoghar from across Jharkhand and Bihar for safe normal &amp; cesarean deliveries, obstetrics &amp; gynaecology, general surgery, urology, and minimally invasive laparoscopic surgery.
              </p>
              <div className="rounded-[12px] bg-[#F5F9FE] p-6 border border-[#025EC1]/12 space-y-2.5 text-sm text-[#213245]">
                <p className="font-bold">What to Bring for Your Consultation:</p>
                <ul className="list-disc pl-5 space-y-1 text-[#59616B]">
                  <li>Previous ultrasound, X-ray, CT, or blood test reports</li>
                  <li>Current prescriptions or antenatal/maternity records</li>
                  <li>Government Photo ID for inpatient admission</li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="card-surface p-7 sm:p-9">
                <h3 className="text-2xl font-bold text-[#213245] mb-2">
                  International Patient Inquiry &amp; Tele-Review
                </h3>
                <p className="body-copy mb-6">
                  Submit your details below to schedule a pre-travel specialist review with our international desk.
                </p>
                <AppointmentForm defaultMode="international" showCountryField />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
