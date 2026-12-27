import React from 'react';
import { ADVOCATE_PROFILE } from '../data/profile';
import { MonogramCrest } from './MonogramCrest';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-[#C8A253]/20 bg-[#04100C]/95 pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#C8A253]/15 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <MonogramCrest className="h-11 w-11" />
              <div>
                <p className="font-serif-editorial text-xl font-semibold text-[#F6F3EB]">
                  {ADVOCATE_PROFILE.name}, {ADVOCATE_PROFILE.title}
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8A253]">
                  {ADVOCATE_PROFILE.location}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-[#F6F3EB]/70">
              {ADVOCATE_PROFILE.designation}
            </p>
          </div>

          <div className="md:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A253]">
              Regulatory Disclaimer (Bar Council of India Rules)
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#F6F3EB]/68">
              {ADVOCATE_PROFILE.disclaimer}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-[#F6F3EB]/55 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {ADVOCATE_PROFILE.name}, Advocate. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#about" className="hover:text-[#E5C882]">
              About
            </a>
            <a href="#credentials" className="hover:text-[#E5C882]">
              Credentials
            </a>
            <a href="#practice-areas" className="hover:text-[#E5C882]">
              Practice Areas
            </a>
            <a href="#contact" className="hover:text-[#E5C882]">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
