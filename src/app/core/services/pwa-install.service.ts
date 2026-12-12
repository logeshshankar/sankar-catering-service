import { Injectable, computed, signal } from '@angular/core';

const DISMISS_KEY = 'sankar-pwa-install-dismissed';
const DISMISS_DAYS = 14;
const DAY_MS = 24 * 60 * 60 * 1000;

interface InstallPromptEvent extends Event {
  prompt(): Promise<void>;
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

/**
 * Tracks whether the app can be installed and remembers when a visitor says "not now".
 * Chromium fires `beforeinstallprompt`; iOS Safari does not, so it gets manual instructions.
 */
@Injectable({ providedIn: 'root' })
export class PwaInstallService {
  private deferred: InstallPromptEvent | null = null;
  private readonly installable = signal(false);
  private readonly dismissed = signal(this.wasRecentlyDismissed());
  readonly installed = signal(this.isStandalone());
  readonly isIos = signal(this.isIosSafari());
  /** True while the install banner has something useful to offer. */
  readonly available = computed(() => !this.installed() && !this.dismissed() && (this.installable() || this.isIos()));

  constructor() {
    if (typeof window === 'undefined') return;
    window.addEventListener('beforeinstallprompt', this.onBeforeInstall);
    window.addEventListener('appinstalled', this.onInstalled);
  }

  /** Shows the native install prompt. Returns 'unavailable' on iOS or after it has been used. */
  async prompt(): Promise<'accepted' | 'dismissed' | 'unavailable'> {
    const event = this.deferred;
    if (!event) return 'unavailable';

    this.deferred = null;
    this.installable.set(false);
    await event.prompt();
    const { outcome } = await event.userChoice;
    if (outcome === 'accepted') this.installed.set(true);
    return outcome;
  }

  dismiss(): void {
    this.dismissed.set(true);
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // Storage can be unavailable in private mode; dismissing still works for this visit.
    }
  }

  private readonly onBeforeInstall = (event: Event): void => {
    event.preventDefault();
    this.deferred = event as InstallPromptEvent;
    this.installable.set(true);
  };

  private readonly onInstalled = (): void => {
    this.installed.set(true);
    this.deferred = null;
    this.installable.set(false);
  };

  private isStandalone(): boolean {
    if (typeof window === 'undefined') return false;
    const iosStandalone = (navigator as Navigator & { standalone?: boolean }).standalone === true;
    return window.matchMedia('(display-mode: standalone)').matches || iosStandalone;
  }

  private isIosSafari(): boolean {
    if (typeof navigator === 'undefined') return false;
    const { userAgent, maxTouchPoints, platform } = navigator;
    const isIos = /iPad|iPhone|iPod/.test(userAgent) || (platform === 'MacIntel' && maxTouchPoints > 1);
    return isIos && !this.isStandalone();
  }

  private wasRecentlyDismissed(): boolean {
    try {
      const at = Number(localStorage.getItem(DISMISS_KEY));
      return Number.isFinite(at) && at > 0 && Date.now() - at < DISMISS_DAYS * DAY_MS;
    } catch {
      return false;
    }
  }
}
