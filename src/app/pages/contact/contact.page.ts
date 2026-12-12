import { DOCUMENT } from '@angular/common';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Icon } from '../../shared/components/icon';
import { PageHeader } from '../../shared/components/page-header';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { AnalyticsService } from '../../core/services/analytics.service';
import { SITE } from '../../core/config/site.config';
import { EnquiryService } from '../../core/services/enquiry.service';
import { EVENT_TYPES } from '../../data/services.data';

@Component({
  selector: 'app-contact-page',
  imports: [ReactiveFormsModule, PageHeader, Icon, RevealDirective],
  templateUrl: './contact.page.html',
  styleUrl: './contact.page.scss',
})
export class ContactPage implements OnInit {
  /** Pre-selects the event type when arriving from a service card (?event=Wedding). */
  readonly event = input<string>();

  private readonly fb = inject(FormBuilder);
  private readonly svc = inject(EnquiryService);
  private readonly doc = inject(DOCUMENT);
  private readonly analytics = inject(AnalyticsService);

  protected readonly site = SITE;
  protected readonly eventTypes = EVENT_TYPES;
  protected readonly tab = signal<'enquiry' | 'message'>('enquiry');
  protected readonly notice = signal('');
  protected readonly submitting = signal(false);
  protected readonly sent = signal(false);
  /** Local calendar date (not UTC) so "today" does not slip a day for early or late hours. */
  protected readonly today = (() => {
    const now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
  })();

  protected readonly enquiry = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(80)]],
    phone: ['', [Validators.required, Validators.pattern(/^\+?\d{8,15}$/), Validators.maxLength(20)]],
    email: ['', [Validators.email, Validators.maxLength(120)]],
    eventType: ['', Validators.required],
    eventDate: [''],
    guests: ['', [Validators.required, Validators.pattern(/^[1-9]\d{0,4}$/), Validators.maxLength(5)]],
    message: ['', Validators.maxLength(1000)],
    /** Hidden from people, filled by bots. */
    website: [''],
  });

  protected readonly message = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(120)]],
    message: ['', [Validators.required, Validators.maxLength(1000)]],
  });

  ngOnInit(): void {
    const e = this.event();
    if (e && EVENT_TYPES.includes(e)) this.enquiry.patchValue({ eventType: e });
  }

  protected showError(group: 'enquiry' | 'message', name: string): boolean {
    const form = this[group] as FormGroup;
    const c = form.get(name);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  protected async sendEnquiry(): Promise<void> {
    if (!this.validEnquiry()) return;

    this.submitting.set(true);
    this.sent.set(false);
    this.analytics.event('enquiry_submit', { channel: 'direct' });

    try {
      const result = await this.svc.submitEnquiry(this.enquiry.getRawValue());
      if (result.ok) {
        this.sent.set(true);
        this.notice.set('Thank you — your enquiry has been sent. We will reply within one working day.');
        this.enquiry.reset({ eventType: '' });
      } else {
        this.notice.set(result.message ?? 'The enquiry could not be sent. Please use WhatsApp or email.');
      }
    } catch {
      this.notice.set('The enquiry could not be sent. Please use WhatsApp or email.');
    } finally {
      this.submitting.set(false);
    }
  }

  protected sendWhatsApp(): void {
    if (!this.validEnquiry()) return;
    this.analytics.event('enquiry_whatsapp', { channel: 'whatsapp' });
    window.open(this.svc.whatsappLink(this.svc.enquiryText(this.enquiry.getRawValue())), '_blank', 'noopener');
    this.notice.set('WhatsApp opened with your enquiry. Press send there to reach us.');
  }

  protected sendEnquiryEmail(): void {
    if (!this.validEnquiry()) return;
    const v = this.enquiry.getRawValue();
    this.analytics.event('enquiry_email', { channel: 'email' });
    window.location.href = this.svc.mailtoLink(`Catering enquiry: ${v.eventType}`, this.svc.enquiryText(v));
    this.notice.set('Your email app opened with the enquiry. Press send there to reach us.');
  }

  protected sendMessageEmail(): void {
    this.message.markAllAsTouched();
    if (this.message.invalid) {
      this.focusFirstInvalid();
      return;
    }
    const v = this.message.getRawValue();
    this.analytics.event('message_email', { channel: 'email' });
    window.location.href = this.svc.mailtoLink(`Message from ${v.name}`, `${v.message}\n\nFrom: ${v.name} (${v.email})`);
    this.notice.set('Your email app opened with the message. Press send there to reach us.');
  }

  protected copyEnquiry(): void {
    this.analytics.event('enquiry_copy', { channel: 'clipboard' });
    this.copy(
      this.svc.enquiryText(this.enquiry.getRawValue()),
      'Enquiry details copied. Paste them into WhatsApp or an email.',
    );
  }

  protected copyMessage(): void {
    const v = this.message.getRawValue();
    this.analytics.event('message_copy', { channel: 'clipboard' });
    this.copy(
      `${v.message}\n\nFrom: ${v.name} (${v.email})`,
      'Message copied. Paste it into WhatsApp or an email.',
    );
  }

  private validEnquiry(): boolean {
    this.notice.set('');
    this.enquiry.markAllAsTouched();
    if (this.enquiry.valid) return true;
    this.focusFirstInvalid();
    return false;
  }

  private focusFirstInvalid(): void {
    queueMicrotask(() => {
      this.doc.querySelector<HTMLElement>('form [formcontrolname].ng-invalid')?.focus();
    });
  }

  private copy(text: string, okMessage: string): void {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(() => this.notice.set(okMessage))
        .catch(() => this.copyFallback(text, okMessage));
      return;
    }
    this.copyFallback(text, okMessage);
  }

  private copyFallback(text: string, okMessage: string): void {
    const area = this.doc.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    this.doc.body.appendChild(area);
    area.select();
    const copied = this.doc.execCommand('copy');
    area.remove();
    this.notice.set(copied ? okMessage : 'Could not copy automatically. Select the details and copy them.');
  }
}
