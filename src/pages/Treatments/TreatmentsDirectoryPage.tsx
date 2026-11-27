import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { PageBanner } from '../../components/Hero/PageBanner';
import { SafeImage } from '../../components/Media/SafeImage';
import { TREATMENTS } from '../../data/treatments';
import { ClinicButton } from '../../components/Buttons/ClinicButton';

const CATEGORIES = [
  'All Services',
  'Maternity & Gynaecology',
  'General & Laparoscopic Surgery',
  'Urology & Reconstructive',
  'General Medicine & Diagnostics',
];

export const TreatmentsDirectoryPage: React.FC = () => {
  useDocumentMeta({
    title: 'Services & Treatments | Aparna Multi Speciality Hospital, Deoghar',
    description:
      'Explore comprehensive medical and surgical services at Aparna Multi Speciality Hospital, Deoghar: Delivery & Cesarean, Obstetrics & Gynaecology, General Surgery, Laparoscopic Surgery, Urology, Hysteroscopy, Plastic Surgery & Medicine Facility.',
    canonicalPath: '/treatments',
  });

  const [category, setCategory] = useState('All Services');
  const filtered =
    category === 'All Services'
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === category);

  return (
    <div>
      <PageBanner
        eyebrow="Our Best Services"
        title="Medical & Surgical Services"
        subtitle="Comprehensive care in Delivery & Cesarean, Obstetrics & Gynaecology, General Surgery, Laparoscopic Surgery, Urology, Hysteroscopy, Plastic Surgery, and 24×7 Medicine."
        breadcrumbs={[{ label: 'Services & Treatments' }]}
      />

      <section className="py-16 lg:py-[100px] bg-white">
        <div className="site-container">
          <div className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-black/8" role="tablist">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-[50px] text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  category === cat
                    ? 'bg-[#C41E2E] text-white'
                    : 'bg-[#FEF7F7] text-[#2B2A2E] hover:bg-[#EAF2FD]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((item) => (
              <article key={item.slug} className="card-surface overflow-hidden flex flex-col h-full">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#FEF7F7]">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-bold text-[#C41E2E]">{item.category}</p>
                  <h2 className="mt-1.5 text-xl font-bold text-[#2B2A2E]">
                    <Link to={`/treatments/${item.slug}`} className="hover:text-[#C41E2E] transition-colors">
                      {item.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#555459] flex-1">
                    {item.heroSubtitle}
                  </p>
                  <Link
                    to={`/treatments/${item.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#C41E2E] hover:underline"
                  >
                    <span>Explore Treatment Details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-[12px] navy-gradient text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold">Need Guidance on Which Department to Consult?</h3>
              <p className="mt-1.5 text-white/85 max-w-2xl">
                Our doctors and 24×7 patient desk at Aparna Multi Speciality Hospital, Deoghar will guide you to the right specialist.
              </p>
            </div>
            <div className="shrink-0">
              <ClinicButton to="/book-appointment" variant="white">
                Schedule Evaluation
              </ClinicButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
