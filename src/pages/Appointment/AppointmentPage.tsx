import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Video, ShieldCheck, FileText, Clock } from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { PageBanner } from '../../components/Hero/PageBanner';
import { AppointmentForm } from '../../components/Forms/AppointmentForm';
import { CLINIC_INFO } from '../../data/clinicInfo';

interface AppointmentPageProps {
  mode?: 'in-person' | 'telemedicine';
}

export const AppointmentPage: React.FC<AppointmentPageProps> = ({ mode = 'in-person' }) => {
  const [searchParams] = useSearchParams();
  const doctorParam = searchParams.get('doctor') || '';
  const treatmentParam = searchParams.get('treatment') || '';

  const isTelemedicine = mode === 'telemedicine';

  useDocumentMeta({
    title: isTelemedicine
      ? 'Telemedicine Consultation | Aparna Multi Speciality Hospital'
      : 'Book Appointment | Aparna Multi Speciality Hospital — Deoghar',
    description: isTelemedicine
      ? 'Consult Dr. Vijay Kumar & Dr. Bina Kumari at Aparna Multi Speciality Hospital remotely for report reviews and follow-ups.'
      : 'Schedule an OPD appointment for Maternity, Gynaecology, General Surgery, Laparoscopic Surgery, or Medicine at Aparna Multi Speciality Hospital, Near Bajla Chowk, Deoghar.',
    canonicalPath: isTelemedicine ? '/telemedicine' : '/book-appointment',
  });

  return (
    <div>
      <PageBanner
        eyebrow={isTelemedicine ? 'Remote Consultation' : 'OPD Scheduling'}
        title={
          isTelemedicine
            ? 'Telemedicine Video Consultation'
            : 'Book Appointment & Feedback'
        }
        subtitle={
          isTelemedicine
            ? 'Connect remotely with Aparna Multi Speciality Hospital doctors for ultrasound/lab report evaluation and follow-up guidance.'
            : 'Schedule your OPD visit with Dr. Vijay Kumar or Dr. Bina Kumari at Aparna Multi Speciality Hospital, Near Bajla Chowk, Deoghar.'
        }
        breadcrumbs={[
          { label: isTelemedicine ? 'Telemedicine' : 'Book Appointment' },
        ]}
      />

      <section className="py-16 lg:py-[100px] bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <div className="card-surface p-7 sm:p-9">
                <h2 className="text-2xl font-bold text-[#2B2A2E] mb-2">
                  {isTelemedicine
                    ? 'Request a Video Teleconsultation Slot'
                    : 'Patient Appointment Request Form'}
                </h2>
                <p className="body-copy mb-6">
                  Complete your contact details, preferred specialist or treatment, and convenient date. Our scheduling desk confirms slots during working hours ({CLINIC_INFO.hours}).
                </p>

                <AppointmentForm
                  defaultDoctorSlug={doctorParam}
                  defaultDepartment={treatmentParam}
                  defaultMode={isTelemedicine ? 'telemedicine' : 'in-person'}
                />
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-[12px] bg-[#FEF7F7] border border-[#C41E2E]/12 p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-[#C41E2E]">
                  <Video className="w-5 h-5" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-[#2B2A2E]">
                    How Telemedicine Works
                  </h3>
                </div>
                <ol className="space-y-3 text-sm text-[#555459]">
                  <li>
                    <strong className="text-[#2B2A2E]">1. Submit Request:</strong> Choose Video Telemedicine and preferred date/time.
                  </li>
                  <li>
                    <strong className="text-[#2B2A2E]">2. Share Prior Reports:</strong> Keep your ultrasound, X-ray, or lab reports ready for doctor review.
                  </li>
                  <li>
                    <strong className="text-[#2B2A2E]">3. Video Review:</strong> Discuss diagnosis, maternity planning, or laparoscopic surgical options directly with our specialist.
                  </li>
                </ol>
              </div>

              <div className="card-surface p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-[#C41E2E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="text-sm font-bold text-[#2B2A2E]">Prepare for Your Visit</h4>
                    <p className="text-xs text-[#555459] mt-1 leading-relaxed">
                      Keep recent ultrasound, X-ray, blood test reports, and current prescriptions ready.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#C41E2E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="text-sm font-bold text-[#2B2A2E]">Clinic Helplines</h4>
                    <p className="text-xs text-[#555459] mt-1 leading-relaxed">
                      OPD (Bajla Chowk):{' '}
                      <a href={CLINIC_INFO.phoneHref} className="font-bold text-[#C41E2E] tabular-nums">
                        {CLINIC_INFO.phone}
                      </a>
                      <br />
                      24x7 Emergency:{' '}
                      <a href={CLINIC_INFO.secondaryPhoneHref} className="font-bold text-[#C41E2E] tabular-nums">
                        {CLINIC_INFO.secondaryPhone}
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#C41E2E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="text-sm font-bold text-[#2B2A2E]">24×7 Emergency &amp; Affordable Care</h4>
                    <p className="text-xs text-[#555459] mt-1 leading-relaxed">
                      24-hour in-house medicine, dedicated labour room, Modular OT, and easy, affordable billing.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
