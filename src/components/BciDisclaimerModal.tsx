import React, { useEffect, useState } from 'react';
import { Scale, ShieldCheck } from 'lucide-react';
import { ADVOCATE_PROFILE } from '../data/profile';

const STORAGE_KEY = 'hc_bci_disclaimer_accepted_v1';

export const BciDisclaimerModal: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const accepted = sessionStorage.getItem(STORAGE_KEY);
      if (!accepted) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handleAcknowledge = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // Ignore storage failures
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030D09]/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bci-title"
    >
      <div className="w-full max-w-xl rounded-2xl border border-[#C8A253]/45 bg-[#081F17] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.85)] sm:p-8">
        <div className="flex items-center gap-3 border-b border-[#C8A253]/20 pb-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C8A253]/40 bg-[#061510] text-[#E5C882]">
            <Scale className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C8A253]">
              Bar Council of India • Rule 36 Notice
            </p>
            <h2
              id="bci-title"
              className="font-serif-editorial text-2xl font-semibold text-[#F6F3EB]"
            >
              Disclaimer &amp; User Acknowledgment
            </h2>
          </div>
        </div>

        <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#F6F3EB]/85 sm:text-sm">
          <p>{ADVOCATE_PROFILE.disclaimer}</p>
          <ul className="list-disc space-y-1.5 pl-5 text-xs text-[#F6F3EB]/75">
            <li>
              There has been no advertisement, personal communication, solicitation,
              invitation, or inducement of any sort whatsoever from Harsh Chaturvedi,
              Advocate, to solicit work through this website.
            </li>
            <li>
              The visitor wishes to gain informational background about the Advocate for
              their own use and information.
            </li>
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#C8A253]/20 pt-5">
          <span className="inline-flex items-center gap-1.5 text-[11px] text-[#C8A253]">
            <ShieldCheck className="h-4 w-4" />
            Informational Profile Only
          </span>
          <button
            type="button"
            onClick={handleAcknowledge}
            className="cursor-pointer rounded-full bg-gradient-to-r from-[#C8A253] to-[#DFBF77] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#061510] shadow-lg transition hover:brightness-110"
          >
            I Acknowledge &amp; Enter
          </button>
        </div>
      </div>
    </div>
  );
};
