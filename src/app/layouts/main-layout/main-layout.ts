import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Icon } from '../../shared/components/icon';
import { InstallPrompt } from '../../shared/components/install-prompt';
import { SITE } from '../../core/config/site.config';
import { AnalyticsService } from '../../core/services/analytics.service';
import { EnquiryService } from '../../core/services/enquiry.service';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Icon, InstallPrompt],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
  host: {
    '(document:keydown.escape)': 'onEscape()',
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class MainLayout {
  protected readonly site = SITE;
  protected readonly enquiry = inject(EnquiryService);
  protected readonly analytics = inject(AnalyticsService);
  protected readonly menuOpen = signal(false);
  protected readonly year = new Date().getFullYear();
  protected readonly links = [
    { path: '/', label: 'Home', exact: true },
    { path: '/about', label: 'About', exact: false },
    { path: '/services', label: 'Services', exact: false },
    { path: '/menu', label: 'Menu', exact: false },
    { path: '/gallery', label: 'Gallery', exact: false },
    { path: '/contact', label: 'Contact', exact: false },
  ];
  private readonly burger = viewChild<ElementRef<HTMLButtonElement>>('burger');

  protected toggle(): void {
    this.menuOpen.update((v) => !v);
  }
  protected close(): void {
    this.menuOpen.set(false);
  }

  protected onEscape(): void {
    if (!this.menuOpen()) return;
    this.close();
    this.burger()?.nativeElement.focus();
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (!this.menuOpen()) return;
    const target = event.target as HTMLElement | null;
    if (!target?.closest('.hdr')) this.close();
  }
}
