import React, { useState } from 'react';
import { BookOpen, Globe2, ShieldCheck, FlaskConical } from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { PageBanner } from '../../components/Hero/PageBanner';
import { RESEARCH_PUBLICATIONS, ACCREDITATIONS } from '../../data/aboutAndResearch';
import { ClinicButton } from '../../components/Buttons/ClinicButton';

const PUB_CATEGORIES = [
  'All Publications',
  'Laparoscopic Surgery',
  'Maternity & Obstetrics',
  'Gynaecology',
];

export const ResearchPage: React.FC = () => {
  useDocumentMeta({
    title: 'Clinical Audits & Medical Excellence | Aparna Multi Speciality Hospital',
    description:
      'Clinical quality reviews, laparoscopic surgery audits, maternal safety protocols, and academic credentials at Aparna Multi Speciality Hospital, Deoghar.',
    canonicalPath: '/research',
  });

  const [selectedCat, setSelectedCat] = useState('All Publications');
  const publications =
    selectedCat === 'All Publications'
      ? RESEARCH_PUBLICATIONS
      : RESEARCH_PUBLICATIONS.filter((p) => p.category === selectedCat);

  return (
    <div>
      <PageBanner
        eyebrow="Clinical Quality & Audits"
        title="Clinical Excellence & Medical Audits"
        subtitle="Advancing safe maternity care, minimally invasive laparoscopic surgery, and evidence-based general medicine in Deoghar."
        breadcrumbs={[{ label: 'Clinical Quality' }]}
      />

      <section className="py-16 lg:py-[100px] bg-white">
        <div className="site-container space-y-16">
          {/* Research Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-surface p-7">
              <FlaskConical className="w-7 h-7 text-[#C41E2E] mb-4" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#2B2A2E]">Prospective Outcome Registries</h2>
              <p className="body-copy mt-2.5">
                Structured long-term tracking of pain scores, neurological recovery, and functional mobility across conservative and surgical cohorts.
              </p>
            </div>
            <div className="card-surface p-7">
              <ShieldCheck className="w-7 h-7 text-[#C41E2E] mb-4" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#2B2A2E]">Institutional Ethics Committee</h2>
              <p className="body-copy mt-2.5">
                Every clinical trial and retrospective audit operates under formal ethical oversight prioritizing patient safety and informed consent.
              </p>
            </div>
            <div className="card-surface p-7">
              <Globe2 className="w-7 h-7 text-[#C41E2E] mb-4" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#2B2A2E]">Global Society Collaborations</h2>
              <p className="body-copy mt-2.5">
                Active surgical and maternity outcome audits led by Dr. Vijay Kumar (FMAS, FIAGES) and Dr. Bina Kumari (DGO).
              </p>
            </div>
          </div>

          {/* Indexed Publications */}
          <div>
            <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-sm font-bold text-[#C41E2E] mb-1">Scientific Contributions</p>
                <h2 className="heading-section">Selected Peer-Reviewed Publications</h2>
              </div>
              <div className="flex flex-wrap gap-2" role="tablist">
                {PUB_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selectedCat === cat}
                    onClick={() => setSelectedCat(cat)}
                    className={`px-3.5 py-2 rounded-[50px] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      selectedCat === cat
                        ? 'bg-[#C41E2E] text-white'
                        : 'bg-[#FEF7F7] text-[#2B2A2E] hover:bg-[#EAF2FD]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {publications.map((pub) => (
                <article
                  key={pub.title}
                  className="rounded-[12px] border border-black/8 bg-white p-6 shadow-[0_2px_12px_rgba(43,42,46,0.05)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold text-[#C41E2E]">
                      {pub.category} · {pub.journal} · <span className="tabular-nums">{pub.year}</span>
                    </p>
                    <h3 className="text-lg font-bold text-[#2B2A2E]">{pub.title}</h3>
                    <p className="text-sm text-[#555459]">Authors: {pub.authors}</p>
                  </div>
                  <BookOpen className="w-6 h-6 text-[#C41E2E]/60 shrink-0 hidden sm:block" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>

          {/* Global Societies */}
          <div className="rounded-[12px] bg-[#FEF7F7] p-8 border border-[#C41E2E]/12">
            <h2 className="text-2xl font-bold text-[#2B2A2E] mb-5">
              Academic Affiliations &amp; Research Partners
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {ACCREDITATIONS.map((acc) => (
                <div key={acc.code} className="bg-white rounded-[12px] p-5 border border-black/6">
                  <p className="text-base font-extrabold text-[#C41E2E]">{acc.code}</p>
                  <p className="mt-1 text-sm font-bold text-[#2B2A2E]">{acc.title}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <ClinicButton to="/careers/fellowship">Explore Clinical Training</ClinicButton>
              <ClinicButton to="/doctors" variant="white">
                Meet Research Faculty
              </ClinicButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
