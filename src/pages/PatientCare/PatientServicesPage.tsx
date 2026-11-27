import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pill, Scan, Activity, Shield, FileCheck2, Stethoscope } from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { PageBanner } from '../../components/Hero/PageBanner';
import { ClinicButton } from '../../components/Buttons/ClinicButton';

export const PatientServicesPage: React.FC = () => {
  useDocumentMeta({
    title: 'Patient Services | Aparna Multi Speciality Hospital',
    description:
      'Integrated patient services at Aparna Multi Speciality Hospital, Deoghar: 24-hour in-house medicine, Modular OT, dedicated labour room, diagnostics, private rooms, and affordable billing.',
    canonicalPath: '/patient-care/patient-services',
  });

  const services = [
    {
      icon: Scan,
      title: 'Diagnostic Imaging & Lab Coordination',
      description:
        'Comprehensive laboratory analysis and diagnostic imaging support including X-rays, CT scans, MRI scans, and ultrasound scans.',
      link: '/technology/diagnostics',
      linkLabel: 'Explore Diagnostics',
    },
    {
      icon: Activity,
      title: 'Modular OT & Dedicated Labour Room',
      description:
        'Modern Modular OT for General Surgery, Laparoscopic Surgery & LSCS, alongside a dedicated labour room for safe normal deliveries.',
      link: '/technology/surgical',
      linkLabel: 'View Surgical Suite',
    },
    {
      icon: Pill,
      title: '24 Hours In-House Medicine Facility',
      description:
        'Round-the-clock hospital pharmacy stocking essential maternity, surgical, emergency, and general medical prescriptions.',
      link: '/contact',
      linkLabel: 'Contact Pharmacy Desk',
    },
    {
      icon: FileCheck2,
      title: 'Easy & Affordable Billing & Packages',
      description:
        'Transparent, discounted health packages and itemized billing documentation for deliveries, surgeries, and inpatient stays.',
      link: '/patient-care/insurance-tpa',
      linkLabel: 'View Billing & Packages',
    },
    {
      icon: Stethoscope,
      title: '24×7 Emergency & Outdoor Checkup',
      description:
        'Dedicated emergency support for urgent medical and obstetric needs alongside daily OPD checkups with our qualified doctors.',
      link: '/book-appointment',
      linkLabel: 'Book Appointment',
    },
    {
      icon: Shield,
      title: 'Feel-Like-Home Rooms & Amenities',
      description:
        'AC & Non-AC Private Rooms, Neat & Clean General Ward, Lift Facility, RO Drinking Water, and on-site Parking Facility.',
      link: '/about/facilities',
      linkLabel: 'Tour Facilities',
    },
  ];

  return (
    <div>
      <PageBanner
        eyebrow="Patient Care"
        title="Patient Services"
        subtitle="Everything required for safe maternity care, laparoscopic surgery, 24×7 emergency support, and comfortable recovery in Deoghar."
        breadcrumbs={[
          { label: 'Patient Care', to: '/patient-care/patient-services' },
          { label: 'Patient Services' },
        ]}
      />

      <section className="py-16 lg:py-[100px] bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((srv) => {
              const Icon = srv.icon;
              return (
                <article key={srv.title} className="card-surface p-7 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-[12px] bg-[#FEF7F7] text-[#C41E2E] flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold text-[#2B2A2E]">{srv.title}</h2>
                  <p className="body-copy mt-3 flex-1">{srv.description}</p>
                  <Link
                    to={srv.link}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#C41E2E] hover:underline"
                  >
                    <span>{srv.linkLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="mt-14 rounded-[12px] bg-[#FEF7F7] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#C41E2E]/12">
            <div>
              <h3 className="text-2xl font-bold text-[#2B2A2E]">Have Questions About Admissions or Diagnostics?</h3>
              <p className="mt-1.5 text-[#555459]">
                Browse our patient FAQs or connect directly with our clinic reception desk.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <ClinicButton to="/patient-care/faqs">Read FAQs</ClinicButton>
              <ClinicButton to="/book-appointment" variant="white">
                Book Appointment
              </ClinicButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
