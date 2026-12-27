import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Quote, Scale } from 'lucide-react';
import { ADVOCATE_PROFILE } from '../data/profile';
import { TiltCard3D } from './TiltCard3D';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A253]">
            About The Practice
          </span>
          <h2 className="font-serif-editorial mt-2 text-3xl font-semibold text-[#F6F3EB] sm:text-5xl">
            Independent Advocacy Grounded in{' '}
            <span className="gold-gradient-text italic">Preparation &amp; Integrity</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Biography & Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="rounded-2xl border border-[#C8A253]/20 bg-[#0B261D]/75 p-7 backdrop-blur-xl sm:p-9">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C8A253]/35 bg-[#061510] text-[#C8A253]">
                  <BookOpen className="h-4 w-4" />
                </span>
                <h3 className="font-serif-editorial text-2xl font-semibold text-[#F6F3EB]">
                  Professional Biography
                </h3>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-[#F6F3EB]/85 sm:text-[15.5px]">
                {ADVOCATE_PROFILE.biography.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Core Philosophy Card */}
            <TiltCard3D intensity={5}>
              <div className="relative overflow-hidden rounded-2xl border border-[#C8A253]/35 bg-gradient-to-br from-[#0F3528]/90 to-[#071A14]/95 p-7 shadow-xl backdrop-blur-xl sm:p-9">
                <Quote className="mb-3 h-7 w-7 text-[#C8A253]/70" />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A253]">
                  Core Philosophy
                </p>
                <blockquote className="font-serif-editorial mt-3 text-xl leading-relaxed italic text-[#F6F3EB] sm:text-2xl">
                  &ldquo;{ADVOCATE_PROFILE.philosophy}&rdquo;
                </blockquote>
                <div className="mt-5 flex items-center gap-2 text-xs font-semibold tracking-wide text-[#E5C882]">
                  <Scale className="h-3.5 w-3.5" />
                  <span>Harsh Chaturvedi, Advocate</span>
                </div>
              </div>
            </TiltCard3D>
          </motion.div>

          {/* Right: Bar Association & Professional Credentials Ledger */}
          <motion.div
            id="credentials"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <TiltCard3D intensity={6} className="h-full">
              <div className="h-full rounded-2xl border border-[#C8A253]/30 bg-[#0B261D]/82 p-7 shadow-2xl backdrop-blur-xl sm:p-8">
                <div className="mb-6 flex items-center justify-between border-b border-[#C8A253]/20 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C8A253]/35 bg-[#061510] text-[#E5C882]">
                      <Award className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-serif-editorial text-2xl font-semibold text-[#F6F3EB]">
                        Bar &amp; Credentials
                      </h3>
                      <p className="text-xs text-[#F6F3EB]/60">
                        Verified Admissions &amp; Institutional Roles
                      </p>
                    </div>
                  </div>
                </div>

                <dl className="divide-y divide-[#C8A253]/15">
                  {ADVOCATE_PROFILE.credentials.map((row) => (
                    <div key={row.particular} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C8A253]">
                          {row.particular}
                        </dt>
                        {row.badge && (
                          <span className="rounded-full border border-[#C8A253]/35 bg-[#061510]/80 px-2.5 py-0.5 text-[10px] font-semibold text-[#E5C882]">
                            {row.badge}
                          </span>
                        )}
                      </div>
                      <dd className="mt-1 text-sm font-medium leading-snug text-[#F6F3EB]/92">
                        {row.detail}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 rounded-xl border border-[#C8A253]/20 bg-[#061510]/70 p-4 text-xs leading-relaxed text-[#F6F3EB]/70">
                  Bar Council Enrolment Number &amp; formal engagement credentials are
                  furnished directly upon client verification or vakalatnama execution.
                </div>
              </div>
            </TiltCard3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
