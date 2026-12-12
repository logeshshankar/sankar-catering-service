import { Injectable } from '@angular/core';
import { track } from '@vercel/analytics';

/** Thin wrapper so components never have to care whether analytics is available. */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  event(name: string, properties?: Record<string, string | number | boolean>): void {
    try {
      track(name, properties);
    } catch {
      // Analytics is optional and must never block a real action such as sending an enquiry.
    }
  }
}
