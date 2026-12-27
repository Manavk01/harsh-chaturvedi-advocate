import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { ADVOCATE_PROFILE } from '../data/profile';
import { buildGmailComposeUrl, buildMailtoUrl, sendInquiryEmail } from '../utils/email';
import { TiltCard3D } from './TiltCard3D';

interface ContactSectionProps {
  preselectedArea?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedArea }) => {
  const [name, setName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [practiceArea, setPracticeArea] = useState(
    preselectedArea || ADVOCATE_PROFILE.practiceAreas[0].title
  );
  const [mode, setMode] = useState<'Office Visit (Sector-5, Noida)' | 'Video Conference' | 'Phone Call'>(
    'Office Visit (Sector-5, Noida)'
  );
  const [summary, setSummary] = useState('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [needsActivation, setNeedsActivation] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (preselectedArea) {
      setPracticeArea(preselectedArea);
    }
  }, [preselectedArea]);

  const buildMessage = () =>
    `Consultation Request — Harsh Chaturvedi, Advocate\n` +
    `Name: ${name || 'Not provided'}\n` +
    `Contact: ${phoneOrEmail || 'Not provided'}\n` +
    `Practice Area: ${practiceArea}\n` +
    `Preferred Mode: ${mode}\n` +
    `Brief Summary: ${summary || 'Requesting initial discussion.'}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSendError(null);
    setNeedsActivation(false);

    const result = await sendInquiryEmail({
      name,
      contact: phoneOrEmail,
      practiceArea,
      mode,
      summary,
    });

    setSending(false);
    setSubmitted(true);
    if (!result.ok) {
      setSendError(result.error || 'Could not send directly. Use Gmail or WhatsApp below.');
    } else if (result.needsActivation) {
      setNeedsActivation(true);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ADVOCATE_PROFILE.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback if clipboard blocked
    }
  };

  const subject = `Consultation Inquiry: ${practiceArea}`;
  const body = buildMessage();
  const whatsappDirectUrl = `https://wa.me/${ADVOCATE_PROFILE.contact.whatsappNumber}?text=${encodeURIComponent(
    body
  )}`;
  const gmailUrl = buildGmailComposeUrl(subject, body);
  const mailtoUrl = buildMailtoUrl(subject, body);

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A253]">
            Contact &amp; Chambers
          </span>
          <h2 className="font-serif-editorial mt-2 text-3xl font-semibold text-[#F6F3EB] sm:text-5xl">
            Schedule a <span className="gold-gradient-text italic">Consultation</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#F6F3EB]/75 sm:text-base">
            Reach out by telephone, WhatsApp, or email to arrange a confidential legal
            consultation at our office (B-117, Sector-5, Noida, UP-201301), or virtually.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels & Noida Office Map */}
          <div className="space-y-6 lg:col-span-5">
            <TiltCard3D intensity={5}>
              <div className="rounded-2xl border border-[#C8A253]/25 bg-[#0B261D]/80 p-6 backdrop-blur-xl sm:p-7">
                <h3 className="font-serif-editorial text-2xl font-semibold text-[#F6F3EB]">
                  Chamber &amp; Direct Desk
                </h3>

                <div className="mt-5 space-y-4">
                  <a
                    href={`tel:${ADVOCATE_PROFILE.contact.phoneRaw}`}
                    className="flex items-start gap-3.5 rounded-xl border border-[#C8A253]/20 bg-[#061510]/70 p-3.5 transition hover:border-[#C8A253]/55"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C882]" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-[#C8A253]">
                        Telephone
                      </p>
                      <p className="text-sm font-semibold text-[#F6F3EB]">
                        {ADVOCATE_PROFILE.contact.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`https://wa.me/${ADVOCATE_PROFILE.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 rounded-xl border border-emerald-400/20 bg-[#061510]/70 p-3.5 transition hover:border-emerald-400/55"
                  >
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-300">
                        WhatsApp Desk
                      </p>
                      <p className="text-sm font-semibold text-[#F6F3EB]">
                        {ADVOCATE_PROFILE.contact.phoneDisplay} (Direct Message)
                      </p>
                    </div>
                  </a>

                  {/* Electronic Mail Card with Copy + Open Gmail + Mail App */}
                  <div className="rounded-xl border border-[#C8A253]/20 bg-[#061510]/70 p-3.5 transition hover:border-[#C8A253]/55">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-3.5">
                        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C882]" />
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#C8A253]">
                            Electronic Mail
                          </p>
                          <p className="break-all text-sm font-semibold text-[#F6F3EB]">
                            {ADVOCATE_PROFILE.contact.email}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#C8A253]/30 bg-[#0B261D] px-2.5 py-1 text-[11px] font-semibold text-[#E5C882] transition hover:border-[#E5C882]"
                        title="Copy email address"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>

                    <div className="mt-2.5 flex flex-wrap gap-2 pl-7">
                      <a
                        href={buildGmailComposeUrl('Legal Consultation Inquiry', '')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-[#C8A253]/25 bg-[#0B261D]/80 px-2.5 py-1 text-[11px] font-medium text-[#E5C882] hover:border-[#E5C882]"
                      >
                        Open in Gmail
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <a
                        href={`mailto:${ADVOCATE_PROFILE.contact.email}`}
                        className="inline-flex items-center gap-1 rounded-md border border-[#C8A253]/20 bg-[#0B261D]/50 px-2.5 py-1 text-[11px] font-medium text-[#F6F3EB]/80 hover:text-[#F6F3EB]"
                      >
                        Default Mail App
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-xl border border-[#C8A253]/15 bg-[#061510]/55 p-3.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A253]" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-[#C8A253]">
                        Office Address
                      </p>
                      <p className="text-sm text-[#F6F3EB]/90">
                        {ADVOCATE_PROFILE.contact.officeAddressNote}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-xl border border-[#C8A253]/15 bg-[#061510]/55 p-3.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A253]" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-[#C8A253]">
                        Consultation Hours
                      </p>
                      <p className="text-sm text-[#F6F3EB]/90">
                        {ADVOCATE_PROFILE.contact.hoursNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard3D>

            {/* Google Maps Embed for B-117, Sector-5, Noida */}
            <div className="overflow-hidden rounded-2xl border border-[#C8A253]/25 bg-[#0B261D]/70 p-2 backdrop-blur-xl">
              <iframe
                title="B-117 Sector-5 Noida Office Location Map"
                src={ADVOCATE_PROFILE.contact.mapEmbedUrl}
                className="h-56 w-full rounded-xl border-0 grayscale-[30%] contrast-110"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Interactive Consultation Booking Form */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-[#C8A253]/30 bg-[#0B261D]/82 p-7 shadow-2xl backdrop-blur-xl sm:p-9">
              <h3 className="font-serif-editorial text-2xl font-semibold text-[#F6F3EB] sm:text-3xl">
                Request an Appointment
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F6F3EB]/70 sm:text-sm">
                Submit your consultation request directly to{' '}
                <span className="text-[#E5C882]">{ADVOCATE_PROFILE.contact.email}</span> or
                continue via WhatsApp / Gmail.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-2xl border border-[#C8A253]/40 bg-[#061510]/85 p-6 text-center sm:p-8">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#E5C882]" />
                  <h4 className="font-serif-editorial mt-3 text-2xl font-semibold text-[#F6F3EB]">
                    {sendError ? 'Send via Gmail or WhatsApp' : 'Consultation Request Sent'}
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#F6F3EB]/80">
                    {sendError
                      ? `${sendError} Click below to deliver your inquiry immediately.`
                      : 'Your inquiry has been dispatched to Advocate Harsh Chaturvedi. You may also follow up directly via WhatsApp or Gmail below.'}
                  </p>

                  {needsActivation && (
                    <p className="mx-auto mt-3 max-w-md rounded-xl border border-[#C8A253]/30 bg-[#0B261D]/90 px-4 py-2.5 text-xs text-[#E5C882]">
                      First-time setup: Please check <strong>adv.harshchaturvedi@gmail.com</strong>{' '}
                      (and Spam) to click the one-time FormSubmit activation link so future emails
                      deliver automatically.
                    </p>
                  )}

                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C8A253] to-[#DFBF77] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#061510] transition hover:brightness-110"
                    >
                      <Mail className="h-4 w-4" />
                      Open in Gmail
                    </a>
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 rounded-full border border-[#C8A253]/40 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F6F3EB] transition hover:border-[#E5C882]"
                    >
                      Mail App
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSendError(null);
                    }}
                    className="mt-5 cursor-pointer text-xs font-medium text-[#C8A253] underline underline-offset-4"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#C8A253]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-[#C8A253]/25 bg-[#061510]/80 px-4 py-3 text-sm text-[#F6F3EB] placeholder:text-[#F6F3EB]/35 focus:border-[#E5C882] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-info"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#C8A253]"
                      >
                        Phone or Email
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        required
                        value={phoneOrEmail}
                        onChange={(e) => setPhoneOrEmail(e.target.value)}
                        placeholder="+91 XXXXX XXXXX / email"
                        className="w-full rounded-xl border border-[#C8A253]/25 bg-[#061510]/80 px-4 py-3 text-sm text-[#F6F3EB] placeholder:text-[#F6F3EB]/35 focus:border-[#E5C882] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-area"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#C8A253]"
                      >
                        Practice Area
                      </label>
                      <select
                        id="contact-area"
                        value={practiceArea}
                        onChange={(e) => setPracticeArea(e.target.value)}
                        className="w-full rounded-xl border border-[#C8A253]/25 bg-[#061510]/90 px-4 py-3 text-sm text-[#F6F3EB] focus:border-[#E5C882] focus:outline-none"
                      >
                        {ADVOCATE_PROFILE.practiceAreas.map((area) => (
                          <option key={area.id} value={area.title}>
                            {area.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-mode"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#C8A253]"
                      >
                        Consultation Mode
                      </label>
                      <select
                        id="contact-mode"
                        value={mode}
                        onChange={(e) =>
                          setMode(
                            e.target.value as
                              | 'Office Visit (Sector-5, Noida)'
                              | 'Video Conference'
                              | 'Phone Call'
                          )
                        }
                        className="w-full rounded-xl border border-[#C8A253]/25 bg-[#061510]/90 px-4 py-3 text-sm text-[#F6F3EB] focus:border-[#E5C882] focus:outline-none"
                      >
                        <option value="Office Visit (Sector-5, Noida)">
                          Office Visit (B-117, Sector-5, Noida)
                        </option>
                        <option value="Video Conference">Video Conference</option>
                        <option value="Phone Call">Phone Consultation</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-summary"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#C8A253]"
                    >
                      Brief Matter Overview (Non-Confidential Summary)
                    </label>
                    <textarea
                      id="contact-summary"
                      rows={4}
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder="Briefly mention the court/forum, stage of proceedings, or nature of assistance sought (please avoid sharing sensitive confidential documents here)."
                      className="w-full rounded-xl border border-[#C8A253]/25 bg-[#061510]/80 px-4 py-3 text-sm text-[#F6F3EB] placeholder:text-[#F6F3EB]/35 focus:border-[#E5C882] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="max-w-sm text-[11px] leading-relaxed text-[#F6F3EB]/55">
                      Submitting an appointment request does not create an advocate-client
                      relationship until formal engagement is confirmed.
                    </p>
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#C8A253] to-[#DFBF77] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#061510] shadow-lg shadow-[#C8A253]/20 transition hover:brightness-110 disabled:opacity-60"
                    >
                      {sending ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          Sending Email...
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" />
                          Send Consultation Request
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
