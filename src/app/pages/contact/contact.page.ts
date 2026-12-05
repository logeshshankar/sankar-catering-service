import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Icon } from '../../shared/components/icon';
import { PageHeader } from '../../shared/components/page-header';
import { SITE } from '../../core/config/site.config';
import { EnquiryService } from '../../core/services/enquiry.service';
import { EVENT_TYPES } from '../../data/services.data';

@Component({
  selector: 'app-contact-page',
  imports: [ReactiveFormsModule, PageHeader, Icon],
  templateUrl: './contact.page.html',
  styleUrl: './contact.page.scss',
})
export class ContactPage implements OnInit {
  /** Pre-selects the event type when arriving from a service card (?event=Wedding). */
  readonly event = input<string>();

  private readonly fb = inject(FormBuilder);
  private readonly svc = inject(EnquiryService);

  protected readonly site = SITE;
  protected readonly eventTypes = EVENT_TYPES;
  protected readonly tab = signal<'enquiry' | 'message'>('enquiry');
  protected readonly notice = signal('');
  protected readonly today = new Date().toISOString().slice(0, 10);

  protected readonly enquiry = this.fb.nonNullable.group({
    name: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^\+?[\d\s-]{8,15}$/)]],
    email: ['', Validators.email],
    eventType: ['', Validators.required],
    eventDate: [''],
    guests: ['', [Validators.required, Validators.pattern(/^[1-9]\d{0,4}$/)]],
    message: [''],
  });

  protected readonly message = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    message: ['', Validators.required],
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

  protected sendWhatsApp(): void {
    if (!this.validEnquiry()) return;
    window.open(this.svc.whatsappLink(this.svc.enquiryText(this.enquiry.getRawValue())), '_blank', 'noopener');
    this.notice.set('WhatsApp opened with your enquiry. Press send there to reach us.');
  }

  protected sendEnquiryEmail(): void {
    if (!this.validEnquiry()) return;
    const v = this.enquiry.getRawValue();
    window.location.href = this.svc.mailtoLink(`Catering enquiry: ${v.eventType}`, this.svc.enquiryText(v));
    this.notice.set('Your email app opened with the enquiry. Press send there to reach us.');
  }

  protected sendMessageEmail(): void {
    this.message.markAllAsTouched();
    if (this.message.invalid) return;
    const v = this.message.getRawValue();
    window.location.href = this.svc.mailtoLink(`Message from ${v.name}`, `${v.message}\n\nFrom: ${v.name} (${v.email})`);
    this.notice.set('Your email app opened with the message. Press send there to reach us.');
  }

  private validEnquiry(): boolean {
    this.notice.set('');
    this.enquiry.markAllAsTouched();
    return this.enquiry.valid;
  }
}
