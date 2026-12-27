import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Landmark, Lock, ShieldCheck } from 'lucide-react';
import { ADVOCATE_PROFILE } from '../data/profile';
import { TiltCard3D } from './TiltCard3D';

export const TrackRecordSection: React.FC = () => {
  return (
    <section id="track-record" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Courts & Tribunals Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-16 rounded-2xl border border-[#C8A253]/25 bg-[#0B261D]/70 p-7 backdrop-blur-xl sm:p-9"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A253]">
                Judicial Forums &amp; Tribunals
              </span>
              <h3 className="font-serif-editorial mt-1 text-2xl font-semibold text-[#F6F3EB] sm:text-3xl">
                Courts &amp; Statutory Bodies of Practice
              </h3>
            </div>
            <Landmark className="h-6 w-6 text-[#C8A253]/70" />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ADVOCATE_PROFILE.forumsList.map((forum) => (
              <div
                key={forum}
                className="flex items-center gap-2.5 rounded-xl border border-[#C8A253]/20 bg-[#061510]/75 px-4 py-3 text-xs font-medium text-[#F6F3EB]/90"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C8A253]" />
                <span>{forum}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Notable Professional Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A253]">
            Milestones &amp; Standing
          </span>
          <h2 className="font-serif-editorial mt-2 text-3xl font-semibold text-[#F6F3EB] sm:text-5xl">
            Notable Achievements &amp;{' '}
            <span className="gold-gradient-text italic">Institutional Trust</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ADVOCATE_PROFILE.achievements.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <TiltCard3D intensity={6} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#C8A253]/25 bg-[#0B261D]/78 p-6 backdrop-blur-xl">
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A253]">
                        {item.category}
                      </span>
                      <span className="rounded-full border border-[#C8A253]/30 bg-[#061510]/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#E5C882]">
                        {item.year}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial text-xl font-semibold leading-snug text-[#F6F3EB]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#F6F3EB]/78">
                      {item.description}
                    </p>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>

        {/* Client Confidentiality & Ethical Standards Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#C8A253]/25 bg-gradient-to-r from-[#0B261D]/85 to-[#071A14]/90 p-6 backdrop-blur-xl sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C8A253]/35 bg-[#061510] text-[#E5C882]">
              <Lock className="h-4 w-4" />
            </span>
            <div>
              <h4 className="font-serif-editorial text-xl font-semibold text-[#F6F3EB]">
                Client Confidentiality &amp; Professional Conduct (BCI Rule 36)
              </h4>
              <p className="mt-1 max-w-3xl text-xs leading-relaxed text-[#F6F3EB]/75 sm:text-sm">
                In strict adherence to advocate-client privilege and the Bar Council of India
                Rules against solicitation, confidential client identities, unverified case
                outcomes, and promotional testimonials are omitted from this public profile.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#C8A253]/35 bg-[#061510]/80 px-4 py-1.5 text-xs font-semibold text-[#E5C882]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Verified Credentials Only
          </span>
        </motion.div>
      </div>
    </section>
  );
};
