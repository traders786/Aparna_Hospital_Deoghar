import React from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
} from 'lucide-react';
import { CLINIC_INFO } from '../../data/clinicInfo';
import { Reveal } from '../Motion/Reveal';

export const Footer: React.FC = () => {
  const whatsappHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Aparna Multi Speciality Hospital, I would like to book an appointment.'
  )}`;

  return (
    <footer className="bg-[#FEF7F7] border-t-2 border-[#C41E2E]/15 relative z-10">
      {/* Top Appointment Contact Card Grid */}
      <Reveal direction="up" delay={0.15} duration={0.8} className="py-10 lg:py-[48px]">
        <div className="site-container">
          <div className="bg-white rounded-[18px] border border-black/[0.04] shadow-[0_2px_18px_rgba(43,42,46,0.03)] px-6 py-6 sm:px-8 sm:py-7 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Clinic Phones (Momentum & Nichtipur) */}
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-[54px] h-[54px] rounded-[14px] bg-[#C41E2E] text-white flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" strokeWidth={1.9} />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-[#555459]">Clinic Phones</span>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="text-[14.5px] font-semibold text-[#2B2A2E] hover:text-[#C41E2E] transition-colors tracking-wide tabular-nums"
                  >
                    {CLINIC_INFO.phone}
                  </a>
                  <span className="text-[#555459]/50" aria-hidden="true">/</span>
                  <a
                    href={CLINIC_INFO.secondaryPhoneHref}
                    className="text-[14.5px] font-semibold text-[#2B2A2E] hover:text-[#C41E2E] transition-colors tracking-wide tabular-nums"
                  >
                    {CLINIC_INFO.secondaryPhone}
                  </a>
                </div>
              </div>
            </div>

            {/* E-mail */}
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-[54px] h-[54px] rounded-[14px] bg-[#C41E2E] text-white flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" strokeWidth={1.9} />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-[#555459]">E-Mail</span>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="text-[15px] font-semibold text-[#2B2A2E] hover:text-[#C41E2E] transition-colors mt-0.5 break-all sm:break-normal truncate"
                >
                  {CLINIC_INFO.email}
                </a>
              </div>
            </div>

            {/* Chat on WhatsApp */}
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-[54px] h-[54px] rounded-[14px] bg-[#C41E2E] text-white flex items-center justify-center shrink-0">
                <MessageCircle className="w-6 h-6" strokeWidth={1.9} />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-[#555459]">Chat With Us</span>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] font-semibold text-[#2B2A2E] hover:text-[#C41E2E] transition-colors mt-0.5 truncate"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Main Footer */}
      <div className="pb-10 lg:pb-[52px]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 items-start">
            {/* Brand Column */}
            <Reveal direction="up" delay={0.15} duration={0.8} className="lg:col-span-4">
              <div className="mb-5">
                <Link to="/" className="inline-flex items-center">
                  <img
                    src={`${import.meta.env.BASE_URL}images/aparna-logo.png`}
                    alt="Aparna Multi Speciality Hospital, Deoghar"
                    className="h-11 sm:h-12 w-auto object-contain"
                  />
                </Link>
              </div>
              <p className="text-[14.5px] leading-[1.65] text-[#555459] mb-6">
                {CLINIC_INFO.fullTitle}. Led by Dr. Vijay Kumar (M.B.B.S, M.S, FMAS, FIAGES) and Dr. Bina Kumari (M.B.B.S, DGO) — delivering trusted Maternity, Delivery &amp; Cesarean, General Surgery, and Laparoscopic Surgery near Bajla Chowk, Deoghar.
              </p>

              <div className="flex items-center flex-wrap gap-3">
                <a
                  href={CLINIC_INFO.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with Aparna Multi Speciality Hospital on LinkedIn"
                  className="w-9 h-9 rounded-full bg-[#0A66C2] text-white flex items-center justify-center shadow-[0_4px_10px_rgba(0,0,0,0.16)] hover:-translate-y-0.5 hover:scale-110 transition-transform"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={CLINIC_INFO.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Aparna Multi Speciality Hospital on Facebook"
                  className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-[0_4px_10px_rgba(0,0,0,0.16)] hover:-translate-y-0.5 hover:scale-110 transition-transform"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={CLINIC_INFO.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Subscribe to Aparna Multi Speciality Hospital on YouTube"
                  className="w-9 h-9 rounded-full bg-[#FF0000] text-white flex items-center justify-center shadow-[0_4px_10px_rgba(0,0,0,0.16)] hover:-translate-y-0.5 hover:scale-110 transition-transform"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Aparna Multi Speciality Hospital on WhatsApp"
                  className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_4px_10px_rgba(0,0,0,0.16)] hover:-translate-y-0.5 hover:scale-110 transition-transform"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={CLINIC_INFO.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Aparna Multi Speciality Hospital on Instagram"
                  className="w-9 h-9 rounded-full instagram-gradient text-white flex items-center justify-center shadow-[0_4px_10px_rgba(0,0,0,0.16)] hover:-translate-y-0.5 hover:scale-110 transition-transform"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </Reveal>

            {/* Quick Links & Our Department Columns */}
            <Reveal
              direction="up"
              delay={0.2}
              duration={0.8}
              className="lg:col-span-5 footer-links-bordered grid grid-cols-2 gap-6"
            >
              <div>
                <h4 className="text-[13px] font-bold uppercase tracking-wider text-[#2B2A2E] mb-4">
                  Quick Links
                </h4>
                <ul className="space-y-2.5 text-[14px] font-medium text-[#555459]">
                  <li>
                    <Link to="/about/overview" className="hover:text-[#C41E2E] transition-colors">
                      About Aparna Hospital
                    </Link>
                  </li>
                  <li>
                    <Link to="/about/facilities" className="hover:text-[#C41E2E] transition-colors">
                      Our Facilities
                    </Link>
                  </li>
                  <li>
                    <Link to="/about/vision-mission" className="hover:text-[#C41E2E] transition-colors">
                      Vision &amp; Mission
                    </Link>
                  </li>
                  <li>
                    <Link to="/research" className="hover:text-[#C41E2E] transition-colors">
                      Media &amp; Updates
                    </Link>
                  </li>
                  <li>
                    <Link to="/doctors" className="hover:text-[#C41E2E] transition-colors">
                      Our Doctors
                    </Link>
                  </li>
                  <li>
                    <Link to="/careers/fellowship" className="hover:text-[#C41E2E] transition-colors">
                      Training &amp; Careers
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:text-[#C41E2E] transition-colors">
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link to="/blog" className="hover:text-[#C41E2E] transition-colors">
                      Health Blog
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-[13px] font-bold uppercase tracking-wider text-[#2B2A2E] mb-4">
                  Our Services
                </h4>
                <ul className="space-y-2.5 text-[14px] font-medium text-[#555459]">
                  <li>
                    <Link to="/treatments/delivery-and-cesarean" className="hover:text-[#C41E2E] transition-colors">
                      Delivery and Cesarean
                    </Link>
                  </li>
                  <li>
                    <Link to="/treatments/obstetrics-and-gynaecology" className="hover:text-[#C41E2E] transition-colors">
                      Obstetrics &amp; Gynaecology
                    </Link>
                  </li>
                  <li>
                    <Link to="/treatments/general-surgery" className="hover:text-[#C41E2E] transition-colors">
                      General Surgery
                    </Link>
                  </li>
                  <li>
                    <Link to="/treatments/urology-and-endourology" className="hover:text-[#C41E2E] transition-colors">
                      Urology &amp; Endourology
                    </Link>
                  </li>
                  <li>
                    <Link to="/treatments/laparoscopic-surgery" className="hover:text-[#C41E2E] transition-colors">
                      Laparoscopic Surgery
                    </Link>
                  </li>
                  <li>
                    <Link to="/treatments/plastic-surgery" className="hover:text-[#C41E2E] transition-colors">
                      Plastic Surgery
                    </Link>
                  </li>
                  <li>
                    <Link to="/treatments/medicine-facility" className="hover:text-[#C41E2E] transition-colors">
                      Medicine Facility
                    </Link>
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* Contact Info Column */}
            <Reveal direction="up" delay={0.25} duration={0.8} className="lg:col-span-3">
              <h4 className="text-[13px] font-bold uppercase tracking-wider text-[#2B2A2E] mb-4">
                Our Centers
              </h4>
              <div className="space-y-4">
                {CLINIC_INFO.centers.map((center) => (
                  <div key={center.name} className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#C41E2E] shrink-0 mt-1" strokeWidth={1.9} />
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <Link
                        to="/contact"
                        className="text-[13.5px] font-bold text-[#2B2A2E] hover:text-[#C41E2E] transition-colors leading-snug"
                      >
                        {center.name}
                      </Link>
                      <span className="text-[13px] text-[#555459] leading-snug">
                        {center.address}
                      </span>
                      <span className="text-[12px] font-medium text-[#555459] tabular-nums">
                        {center.timings}
                      </span>
                      <a
                        href={center.phoneHref}
                        className="text-[12.5px] font-semibold text-[#C41E2E] hover:underline tabular-nums"
                      >
                        {center.phone}
                      </a>
                    </div>
                  </div>
                ))}

                <div className="inline-block px-4 py-2 rounded-[12px] border border-black/10 bg-white/60 text-[12.5px] font-semibold text-[#2B2A2E]">
                  {CLINIC_INFO.leadDoctorFellowship} · {CLINIC_INFO.badgeLabel}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Bottom White Rounded Bar */}
      <div className="pb-6 lg:pb-8">
        <div className="site-container">
          <div className="bg-white rounded-[14px] border border-black/[0.04] px-6 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <p className="text-xs sm:text-sm text-[#555459]">
              © {new Date().getFullYear()} {CLINIC_INFO.fullTitle}
            </p>
            <div className="footer-slash-links flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-[#555459]">
              <Link to="/privacy-policy" className="hover:text-[#C41E2E] hover:underline">
                Privacy Policy
              </Link>
              <Link to="/terms-conditions" className="hover:text-[#C41E2E] hover:underline">
                Terms &amp; Conditions
              </Link>
              <Link to="/refund-policy" className="hover:text-[#C41E2E] hover:underline">
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
