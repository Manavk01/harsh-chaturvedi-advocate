import React, { useEffect, useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { ADVOCATE_PROFILE } from '../data/profile';
import { buildGmailComposeUrl, sendInquiryEmail } from '../utils/email';

interface ConsultationModalProps {
  open: boolean;
  onClose: () => void;
  defaultPracticeArea?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  open,
  onClose,
  defaultPracticeArea,
}) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [area, setArea] = useState(
    defaultPracticeArea || ADVOCATE_PROFILE.practiceAreas[0].title
  );
  const [mode, setMode] = useState('Office Visit (B-117, Sector-5, Noida, UP-201301)');
  const [note, setNote] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  useEffect(() => {
    if (defaultPracticeArea) {
      setArea(defaultPracticeArea);
    }
  }, [defaultPracticeArea]);

  if (!open) return null;

  const composed =
    `Hello Advocate Harsh Chaturvedi,\n` +
    `I would like to book a consultation.\n` +
    `Name: ${name || 'Client'}\n` +
    `Contact: ${contact || 'Not provided'}\n` +
    `Practice Area: ${area}\n` +
    `Preferred Mode: ${mode}\n` +
    `Brief Note: ${note || 'Please share available consultation slots.'}`;

  const whatsappHref = `https://wa.me/${ADVOCATE_PROFILE.contact.whatsappNumber}?text=${encodeURIComponent(
    composed
  )}`;
  const gmailHref = buildGmailComposeUrl(`Book Consultation — ${area}`, composed);

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSendError(null);
    const result = await sendInquiryEmail({
      name,
      contact,
      practiceArea: area,
      mode,
      summary: note,
    });
    setSending(false);
    setSent(true);
    if (!result.ok) {
      setSendError(result.error || 'Could not send directly. Use Open Gmail or WhatsApp below.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-modal-title"
    >
      <div className="relative my-auto w-full max-w-lg rounded-2xl border border-[#C8A253]/40 bg-[#081F17] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 cursor-pointer rounded-lg p-1.5 text-[#F6F3EB]/65 hover:bg-[#0E2E23] hover:text-[#F6F3EB]"
          aria-label="Close consultation dialog"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C8A253]/35 bg-[#061510] text-[#E5C882]">
            <CalendarCheck className="h-5 w-5" />
          </span>
          <div>
            <h3
              id="consult-modal-title"
              className="font-serif-editorial text-2xl font-semibold text-[#F6F3EB]"
            >
              Book a Consultation
            </h3>
            <p className="text-xs text-[#C8A253]">
              Harsh Chaturvedi, Advocate • Delhi NCR
            </p>
          </div>
        </div>

        {sent ? (
          <div className="mt-6 rounded-xl border border-[#C8A253]/35 bg-[#061510]/85 p-5 text-center">
            <CheckCircle2 className="mx-auto h-9 w-9 text-[#E5C882]" />
            <h4 className="font-serif-editorial mt-2 text-xl font-semibold text-[#F6F3EB]">
              {sendError ? 'Send via Gmail or WhatsApp' : 'Email Request Sent'}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#F6F3EB]/80">
              {sendError ||
                'Your consultation inquiry has been sent to adv.harshchaturvedi@gmail.com.'}
            </p>
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={gmailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C8A253] to-[#DFBF77] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#061510] hover:brightness-110"
              >
                <Mail className="h-4 w-4" />
                Open Gmail
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setSendError(null);
              }}
              className="mt-4 cursor-pointer text-xs text-[#C8A253] underline underline-offset-4"
            >
              Send another inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSendEmail} className="mt-5 space-y-3.5">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#C8A253]">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#C8A253]/25 bg-[#061510]/85 px-3.5 py-2.5 text-sm text-[#F6F3EB] placeholder:text-[#F6F3EB]/35 focus:border-[#E5C882] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#C8A253]">
                  Phone or Email
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+91 XXXXX XXXXX / email"
                  className="w-full rounded-xl border border-[#C8A253]/25 bg-[#061510]/85 px-3.5 py-2.5 text-sm text-[#F6F3EB] placeholder:text-[#F6F3EB]/35 focus:border-[#E5C882] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#C8A253]">
                Practice Area
              </label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full rounded-xl border border-[#C8A253]/25 bg-[#061510]/95 px-3.5 py-2.5 text-sm text-[#F6F3EB] focus:border-[#E5C882] focus:outline-none"
              >
                {ADVOCATE_PROFILE.practiceAreas.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#C8A253]">
                Preferred Mode
              </label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                className="w-full rounded-xl border border-[#C8A253]/25 bg-[#061510]/95 px-3.5 py-2.5 text-sm text-[#F6F3EB] focus:border-[#E5C882] focus:outline-none"
              >
                <option value="Office Visit (B-117, Sector-5, Noida, UP-201301)">
                  Office Visit (B-117, Sector-5, Noida, UP-201301)
                </option>
                <option value="Video / Phone Consultation">Video / Phone Consultation</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#C8A253]">
                Brief Matter Summary
              </label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Forum / nature of dispute (optional)"
                className="w-full rounded-xl border border-[#C8A253]/25 bg-[#061510]/85 px-3.5 py-2.5 text-sm text-[#F6F3EB] placeholder:text-[#F6F3EB]/35 focus:border-[#E5C882] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
              <button
                type="submit"
                disabled={sending}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C8A253] to-[#DFBF77] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#061510] transition hover:brightness-110 disabled:opacity-60"
              >
                {sending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Email Directly
                  </>
                )}
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                Continue on WhatsApp
              </a>
            </div>
          </form>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#C8A253]/15 pt-4 text-xs text-[#F6F3EB]/70">
          <div className="flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5 text-[#C8A253]" />
            <a
              href={`tel:${ADVOCATE_PROFILE.contact.phoneRaw}`}
              className="font-semibold text-[#E5C882] hover:underline"
            >
              {ADVOCATE_PROFILE.contact.phoneDisplay}
            </a>
          </div>
          <a
            href={gmailHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#C8A253] hover:text-[#E5C882] hover:underline"
          >
            <Mail className="h-3.5 w-3.5" />
            Open Gmail Compose
          </a>
        </div>
      </div>
    </div>
  );
};
