import React, { useEffect, useState } from 'react';
import { Menu, Phone, X, CalendarCheck } from 'lucide-react';
import { MonogramCrest } from './MonogramCrest';
import { ADVOCATE_PROFILE } from '../data/profile';

interface NavbarProps {
  onBookConsultation: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Practice Areas', href: '#practice-areas' },
  { label: 'Track Record', href: '#track-record' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onBookConsultation }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#061510]/88 backdrop-blur-xl border-b border-[#C8A253]/20 py-3 shadow-2xl shadow-black/40'
          : 'bg-gradient-to-b from-[#061510]/90 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Harsh Chaturvedi Advocate Home"
        >
          <MonogramCrest className="h-10 w-10 transition-transform duration-300 group-hover:scale-105" />
          <div className="leading-tight">
            <span className="font-serif-editorial block text-lg font-semibold tracking-wide text-[#F6F3EB] sm:text-xl">
              {ADVOCATE_PROFILE.name}
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C8A253]">
              Advocate • New Delhi
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#F6F3EB]/80 transition-colors hover:text-[#E5C882]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${ADVOCATE_PROFILE.contact.phoneRaw}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#C8A253]/35 px-4 py-2 text-xs font-semibold tracking-wide text-[#F6F3EB] transition hover:border-[#C8A253] hover:bg-[#C8A253]/10"
          >
            <Phone className="h-3.5 w-3.5 text-[#C8A253]" />
            {ADVOCATE_PROFILE.contact.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={onBookConsultation}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#C8A253] to-[#DFBF77] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#061510] shadow-lg shadow-[#C8A253]/20 transition hover:brightness-110"
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            Book Consultation
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C8A253]/30 text-[#F6F3EB] lg:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#C8A253]/20 bg-[#061510]/96 px-6 py-5 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-2 text-sm font-medium text-[#F6F3EB]/90 hover:bg-[#0E2E23] hover:text-[#E5C882]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#C8A253]/15 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookConsultation();
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C8A253] to-[#DFBF77] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#061510]"
            >
              <CalendarCheck className="h-4 w-4" />
              Book a Consultation
            </button>
            <a
              href={`tel:${ADVOCATE_PROFILE.contact.phoneRaw}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C8A253]/40 px-5 py-2.5 text-xs font-semibold text-[#F6F3EB]"
            >
              <Phone className="h-3.5 w-3.5 text-[#C8A253]" />
              Call {ADVOCATE_PROFILE.contact.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
