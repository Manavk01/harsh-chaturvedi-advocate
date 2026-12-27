import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CalendarCheck, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { ADVOCATE_PROFILE } from '../data/profile';
import { TiltCard3D } from './TiltCard3D';

interface HeroSectionProps {
  onBookConsultation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onBookConsultation }) => {
  const whatsappUrl = `https://wa.me/${ADVOCATE_PROFILE.contact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Advocate Harsh Chaturvedi, I would like to inquire about scheduling a legal consultation.'
  )}`;

  return (
    <section
      id="top"
      className="relative z-10 flex min-h-screen items-center pt-24 pb-14 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:gap-12 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#C8A253]/35 bg-[#0B261D]/75 px-3.5 py-1.5 backdrop-blur-md sm:px-4">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#E5C882] shadow-[0_0_10px_#E5C882]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E5C882] sm:text-[11px] sm:tracking-[0.2em]">
              {ADVOCATE_PROFILE.location} • Bar Council of Delhi
            </span>
          </div>

          <h1 className="font-serif-editorial text-4xl leading-[1.06] font-semibold tracking-tight text-[#F6F3EB] sm:text-6xl lg:text-[4.25rem]">
            {ADVOCATE_PROFILE.name}
            <span className="gold-gradient-text mt-1 block text-2xl font-medium italic sm:text-4xl">
              Advocate
            </span>
          </h1>

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A253] sm:text-sm">
            {ADVOCATE_PROFILE.designation}
          </p>

          <div className="mt-6 space-y-3 border-l-2 border-[#C8A253]/60 pl-5">
            <p className="text-base leading-relaxed text-[#F6F3EB]/92 sm:text-lg">
              {ADVOCATE_PROFILE.pitch}
            </p>
            <p className="text-sm leading-relaxed text-[#F6F3EB]/70">
              {ADVOCATE_PROFILE.supportingLine}
            </p>
          </div>

          {/* Primary / Secondary / Tertiary CTAs */}
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <button
              type="button"
              onClick={onBookConsultation}
              className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#C8A253] via-[#DFBF77] to-[#C8A253] px-7 py-3.5 text-sm font-bold tracking-wide text-[#061510] shadow-xl shadow-[#C8A253]/25 transition-all hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
            >
              <CalendarCheck className="h-4 w-4" />
              Book a Consultation
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href={`tel:${ADVOCATE_PROFILE.contact.phoneRaw}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C8A253]/45 bg-[#0B261D]/70 px-6 py-3.5 text-sm font-semibold text-[#F6F3EB] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#E5C882] hover:bg-[#10382A] sm:w-auto"
            >
              <Phone className="h-4 w-4 text-[#E5C882]" />
              Call Now
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-950/50 px-6 py-3.5 text-sm font-semibold text-emerald-100 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-emerald-300/60 hover:bg-emerald-900/60 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-emerald-300" />
              Connect on WhatsApp
            </a>
          </div>

          {/* Institutional Credibility Strip */}
          <div className="mt-10 flex flex-wrap gap-3">
            {ADVOCATE_PROFILE.heroBadges.map((badge) => (
              <div
                key={badge}
                className="inline-flex items-center gap-2 rounded-lg border border-[#C8A253]/25 bg-[#0B261D]/65 px-3.5 py-2 text-xs font-medium text-[#F6F3EB]/90 backdrop-blur-md"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#C8A253]" />
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right 3D Editorial Portrait Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <TiltCard3D intensity={9} className="mx-auto max-w-md">
            <div className="relative overflow-hidden rounded-2xl border border-[#C8A253]/40 bg-[#0B261D]/85 p-3 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.75)] backdrop-blur-xl">
              {/* Studio Frame for Advocate Headshot */}
              <div
                className="relative overflow-hidden rounded-xl border border-[#C8A253]/25"
                style={{
                  background:
                    'radial-gradient(circle at 50% 35%, #ffffff 0%, #f4efe4 72%, #dfd3b8 100%)',
                }}
              >
                <img
                  src="/images/harsh-chaturvedi.jpg"
                  alt="Harsh Chaturvedi, Advocate in formal court attire"
                  className="aspect-[4/4.3] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                />
                {/* Subtle bottom gradient blend into dark caption */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#061510]/65 to-transparent" />
              </div>

              {/* Frame Footer Plate */}
              <div className="mt-3 flex items-center justify-between rounded-xl border border-[#C8A253]/20 bg-[#061510]/85 px-4 py-3">
                <div>
                  <p className="font-serif-editorial text-lg font-semibold text-[#F6F3EB]">
                    Harsh Chaturvedi
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8A253]">
                    Advocate • Delhi &amp; NCR
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest text-[#F6F3EB]/55">
                    Enrolled
                  </p>
                  <p className="text-xs font-semibold text-[#E5C882]">BCD • Sept 2024</p>
                </div>
              </div>
            </div>
          </TiltCard3D>
        </motion.div>
      </div>
    </section>
  );
};
