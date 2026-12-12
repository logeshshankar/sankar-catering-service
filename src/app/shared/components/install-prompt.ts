import { Component, OnDestroy, computed, inject, signal } from '@angular/core';
import { AnalyticsService } from '../../core/services/analytics.service';
import { PwaInstallService } from '../../core/services/pwa-install.service';
import { Icon } from './icon';

/**
 * A small, dismissible banner that invites visitors to install the app.
 * It appears only when installation is actually possible and disappears for 14 days on "not now".
 */
@Component({
  selector: 'app-install-prompt',
  imports: [Icon],
  template: `
    @if (visible()) {
      <aside class="install" aria-label="Install Sankar Catering">
        <img class="install__icon" src="icons/icon-192.png" width="44" height="44" alt="" aria-hidden="true" />
        <div class="install__copy">
          @if (pwa.isIos()) {
            <strong>Add us to your home screen</strong>
            <p>Tap <span class="install__key">Share</span> in Safari, then <em>Add to Home Screen</em>.</p>
          } @else {
            <strong>Install Sankar Catering</strong>
            <p>Menus, photos and enquiries, one tap away.</p>
          }
        </div>
        @if (pwa.isIos()) {
          <button type="button" class="btn btn--gold install__go" (click)="dismiss()">Got it</button>
        } @else {
          <button type="button" class="btn btn--gold install__go" (click)="install()">Install</button>
        }
        <button type="button" class="install__close" aria-label="Not now" (click)="dismiss()">
          <app-icon name="x" [size]="16" />
        </button>
      </aside>
    }
  `,
  styles: `
    :host {
      position: fixed;
      left: 1rem;
      bottom: 1rem;
      z-index: 55;
      width: min(400px, calc(100vw - 2rem));
    }
    .install {
      position: relative;
      display: flex;
      align-items: center;
      gap: 0.8rem;
      padding: 0.85rem 2.3rem 0.85rem 0.9rem;
      border: 1px solid rgba(232, 207, 138, 0.35);
      border-radius: 16px;
      background: #162c20;
      color: var(--cream);
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.32);
      animation: install-in 0.45s var(--ease) both;
    }
    .install__icon {
      flex: none;
      border-radius: 11px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
    }
    .install__copy {
      min-width: 0;
    }
    .install__copy strong {
      display: block;
      font-family: var(--font-display);
      font-weight: 400;
      font-size: 1.02rem;
      line-height: 1.25;
    }
    .install__copy p {
      margin: 0.15rem 0 0;
      max-width: 34ch;
      font-size: 0.84rem;
      line-height: 1.45;
      color: rgba(246, 238, 220, 0.75);
    }
    .install__key {
      padding: 0.05rem 0.35rem;
      border-radius: 5px;
      background: rgba(246, 238, 220, 0.14);
      font-weight: 600;
    }
    .install__go {
      flex: none;
      margin-left: auto;
      padding: 0.55rem 1rem;
      font-size: 0.88rem;
    }
    .install__close {
      position: absolute;
      top: 0.3rem;
      right: 0.3rem;
      display: grid;
      place-items: center;
      width: 26px;
      height: 26px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: transparent;
      color: rgba(246, 238, 220, 0.7);
      cursor: pointer;
    }
    .install__close:hover {
      color: var(--cream);
      background: rgba(246, 238, 220, 0.1);
    }
    @keyframes install-in {
      from {
        opacity: 0;
        transform: translateY(14px);
      }
    }
    @media (max-width: 720px) {
      :host {
        left: 0.75rem;
        right: 0.75rem;
        bottom: calc(56px + 1.6rem);
        width: auto;
      }
    }
    @media (max-width: 420px) {
      .install__icon {
        display: none;
      }
      .install__copy p {
        font-size: 0.8rem;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .install {
        animation: none;
      }
    }
  `,
})
export class InstallPrompt implements OnDestroy {
  protected readonly pwa = inject(PwaInstallService);
  private readonly analytics = inject(AnalyticsService);
  private readonly ready = signal(false);
  protected readonly visible = computed(() => this.ready() && this.pwa.available());
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    if (typeof window === 'undefined') return;
    // Let the hero and first paint land before adding another call to action.
    this.timer = setTimeout(() => this.ready.set(true), 5000);
  }

  ngOnDestroy(): void {
    if (this.timer) clearTimeout(this.timer);
  }

  protected async install(): Promise<void> {
    const outcome = await this.pwa.prompt();
    if (outcome === 'accepted') this.analytics.event('pwa_install', { result: 'accepted' });
    if (outcome === 'dismissed') this.analytics.event('pwa_install', { result: 'dismissed' });
  }

  protected dismiss(): void {
    this.pwa.dismiss();
    this.analytics.event('pwa_install', { result: 'postponed' });
  }
}
