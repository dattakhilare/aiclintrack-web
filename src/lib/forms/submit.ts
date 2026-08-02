import { SITE } from '@/lib/seo/config';

/**
 * Typed submission payload shared by the demo and contact forms.
 */
export interface LeadPayload {
  formType: 'demo' | 'contact';
  name: string;
  workEmail: string;
  organization: string;
  role?: string;
  message: string;
  consent: boolean;
  /** Honeypot field — must be empty for a legitimate submission. */
  company_website?: string;
}

export type SubmitResult =
  | { status: 'success' }
  | { status: 'fallback'; mailtoHref: string }
  | { status: 'error'; message: string };

/**
 * Endpoint is provided at build time via an environment variable so no secret
 * or vendor URL is hard-coded in the repository. When it is absent we fall back
 * to a documented mailto: contact using the verified business email.
 */
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

function buildMailto(payload: LeadPayload): string {
  const subject =
    payload.formType === 'demo'
      ? 'Demo request via aiclintrack.com'
      : 'Enquiry via aiclintrack.com';
  const bodyLines = [
    `Name: ${payload.name}`,
    `Work email: ${payload.workEmail}`,
    `Organization: ${payload.organization}`,
    payload.role ? `Role: ${payload.role}` : undefined,
    '',
    payload.message,
  ].filter(Boolean);
  const body = bodyLines.join('\n');
  return `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

/**
 * Submit a lead. If a configured endpoint exists, POST JSON to it. Otherwise
 * return a mailto fallback so the visitor can still reach the team. Secrets are
 * never handled in the browser — the endpoint is expected to be a server that
 * holds any credentials.
 */
export async function submitLead(payload: LeadPayload): Promise<SubmitResult> {
  // Basic spam guard: reject if the honeypot was filled.
  if (payload.company_website && payload.company_website.trim() !== '') {
    return { status: 'success' };
  }

  if (!CONTACT_ENDPOINT) {
    return { status: 'fallback', mailtoHref: buildMailto(payload) };
  }

  try {
    const response = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      return {
        status: 'error',
        message: 'We could not submit your request. Please try again or email us directly.',
      };
    }
    return { status: 'success' };
  } catch {
    return {
      status: 'error',
      message: 'A network error occurred. Please try again or email us directly.',
    };
  }
}

export const CONTACT_EMAIL = SITE.contactEmail;
