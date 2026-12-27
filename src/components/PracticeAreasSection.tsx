import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Gavel,
  Landmark,
  Scale,
  ScrollText,
  ShieldAlert,
} from 'lucide-react';
import { ADVOCATE_PROFILE, PracticeArea } from '../data/profile';
import { TiltCard3D } from './TiltCard3D';

interface PracticeAreasSectionProps {
  onSelectPracticeArea: (title: string) => void;
}

const iconMap: Record<PracticeArea['iconName'], React.ReactNode> = {
  gavel: <Gavel className="h-5 w-5" />,
  shield: <ShieldAlert className="h-5 w-5" />,
  building: <Building2 className="h-5 w-5" />,
  scale: <Scale className="h-5 w-5" />,
  landmark: <Landmark className="h-5 w-5" />,
  scroll: <ScrollText className="h-5 w-5" />,
};

export const PracticeAreasSection: React.FC<PracticeAreasSectionProps> = ({
  onSelectPracticeArea,
}) => {
  return (
    <section id="practice-areas" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A253]">
              Areas of Practice
            </span>
            <h2 className="font-serif-editorial mt-2 text-3xl font-semibold text-[#F6F3EB] sm:text-5xl">
              Litigation, Regulatory Defence &amp;{' '}
              <span className="gold-gradient-text italic">Dispute Resolution</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#F6F3EB]/75">
            Strategic representation tailored for individuals, corporate entities, and
            statutory institutions across trial, appellate, and tribunal forums.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ADVOCATE_PROFILE.practiceAreas.map((area, idx) => (
            <motion.div
              key={area.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
            >
              <TiltCard3D intensity={8} className="h-full">
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#C8A253]/25 bg-[#0B261D]/78 p-7 shadow-xl backdrop-blur-xl transition-colors hover:border-[#C8A253]/55">
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C8A253]/35 bg-[#061510] text-[#E5C882] transition-transform duration-300 group-hover:scale-105">
                        {iconMap[area.iconName]}
                      </div>
                      <span className="font-serif-editorial text-2xl font-bold text-[#C8A253]/45">
                        {area.number}
                      </span>
                    </div>

                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A253]">
                      {area.shortTag}
                    </p>
                    <h3 className="font-serif-editorial mt-1.5 text-2xl font-semibold leading-snug text-[#F6F3EB]">
                      {area.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#F6F3EB]/80">
                      {area.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#C8A253]/15 pt-4">
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {area.forums.map((forum) => (
                        <span
                          key={forum}
                          className="rounded-md border border-[#C8A253]/20 bg-[#061510]/70 px-2.5 py-1 text-[11px] font-medium text-[#F6F3EB]/80"
                        >
                          {forum}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectPracticeArea(area.title)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E5C882] transition hover:text-[#F6F3EB]"
                    >
                      Inquire on this Practice Area
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
