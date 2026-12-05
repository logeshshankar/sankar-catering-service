import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Icon } from '../../shared/components/icon';
import { SITE } from '../../core/config/site.config';
import { EnquiryService } from '../../core/services/enquiry.service';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Icon],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {
  protected readonly site = SITE;
  protected readonly enquiry = inject(EnquiryService);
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
  protected toggle(): void { this.menuOpen.update((v) => !v); }
  protected close(): void { this.menuOpen.set(false); }
}
