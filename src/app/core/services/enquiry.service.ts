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
}

/** Builds WhatsApp and email links. Nothing is sent from this site (there is no backend). */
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
}
