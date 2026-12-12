import { Injectable } from '@angular/core';
import { SITE } from '../config/site.config';

export interface EnquiryValues {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  guests: string;
  message: string;
  /** Honeypot field; real visitors leave it empty. */
  website?: string;
}

export interface EnquiryResult {
  ok: boolean;
  message?: string;
}

/** Builds WhatsApp and email links, and optionally posts the enquiry to a small server endpoint. */
@Injectable({ providedIn: 'root' })
export class EnquiryService {
  whatsappLink(text: string): string {
    return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  whatsappHello(): string {
    return this.whatsappLink('Hello Sankar Catering, I would like to plan an event.');
  }

  mailtoLink(subject: string, body: string): string {
    return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  enquiryText(v: EnquiryValues): string {
    return [
      'Hello Sankar Catering, I would like a quote.',
      `Name: ${v.name}`,
      `Phone: ${v.phone}`,
      v.email && `Email: ${v.email}`,
      `Event type: ${v.eventType}`,
      v.eventDate && `Event date: ${v.eventDate}`,
      `Guests: ${v.guests}`,
      v.message && `Notes: ${v.message}`,
    ]
      .filter(Boolean)
      .join('\n');
  }

  /** Sends the enquiry to the configured endpoint, if one is set. */
  async submitEnquiry(v: EnquiryValues): Promise<EnquiryResult> {
    if (!SITE.enquiryEndpoint) {
      return { ok: false, message: 'Direct sending is not configured. Please use WhatsApp or email.' };
    }

    const response = await fetch(SITE.enquiryEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(v),
    });

    if (response.ok) return { ok: true };

    let message = '';
    try {
      const body = (await response.json()) as { error?: string };
      message = body.error ?? '';
    } catch {
      // The endpoint might not return JSON; the status code is enough to explain the fallback.
    }

    return {
      ok: false,
      message: message || `The enquiry could not be sent (${response.status}). Please use WhatsApp or email.`,
    };
  }
}
