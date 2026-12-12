import { bootstrapApplication } from '@angular/platform-browser';
import { inject as injectVercelAnalytics } from '@vercel/analytics';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Vercel Web Analytics only exists on a Vercel deployment; skip it during local development.
if (!['localhost', '127.0.0.1'].includes(window.location.hostname)) {
  injectVercelAnalytics();
}

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
