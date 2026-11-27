import React from 'react';
import { Breadcrumbs, BreadcrumbItem } from '../Breadcrumbs/Breadcrumbs';

interface PageBannerProps {
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({
  title,
  subtitle,
  breadcrumbs,
  eyebrow,
}) => {
  return (
    <section className="navy-gradient relative overflow-hidden text-white py-14 lg:py-20 border-b-[3px] border-[#C41E2E]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full border-[28px] border-white/[0.05]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 w-64 h-64 rounded-full bg-[#C41E2E]/20 blur-3xl"
      />
      <div className="site-container relative z-10">
        <Breadcrumbs items={breadcrumbs} light />
        {eyebrow && (
          <p className="text-sm font-semibold text-[#FFD1D6] tracking-wide uppercase mb-2">{eyebrow}</p>
        )}
        <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-tight tracking-tight text-white max-w-3xl text-balance">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg font-medium leading-relaxed text-white/85 max-w-2xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
};
