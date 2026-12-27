import { ADVOCATE_PROFILE } from '../data/profile';

export interface InquiryPayload {
  name: string;
  contact: string;
  practiceArea: string;
  mode: string;
  summary: string;
}

export interface SendEmailResult {
  ok: boolean;
  needsActivation?: boolean;
  error?: string;
}

/**
 * Sends a consultation inquiry directly to adv.harshchaturvedi@gmail.com
 * using FormSubmit's AJAX endpoint (zero backend keys required on Vercel).
 */
export async function sendInquiryEmail(payload: InquiryPayload): Promise<SendEmailResult> {
  const endpoint = `https://formsubmit.co/ajax/${ADVOCATE_PROFILE.contact.email}`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        Name: payload.name,
        Contact: payload.contact,
        'Practice Area': payload.practiceArea,
        'Consultation Mode': payload.mode,
        'Matter Overview': payload.summary || 'Requesting initial consultation.',
        _subject: `New Consultation Inquiry: ${payload.practiceArea} (${payload.name})`,
        _template: 'table',
        _captcha: 'false',
      }),
    });

    const data = (await response.json().catch(() => ({}))) as {
      success?: boolean | string;
      message?: string;
    };

    const isSuccess = data.success === true || data.success === 'true';
    const messageText = (data.message || '').toLowerCase();

    if (response.ok && isSuccess) {
      return { ok: true };
    }

    if (messageText.includes('activat')) {
      return {
        ok: true,
        needsActivation: true,
      };
    }

    return {
      ok: false,
      error: data.message || 'Unable to send automatically right now.',
    };
  } catch {
    return {
      ok: false,
      error: 'Network or browser extension blocked automatic submission.',
    };
  }
}

export function buildGmailComposeUrl(subject: string, body: string): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    ADVOCATE_PROFILE.contact.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${ADVOCATE_PROFILE.contact.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
