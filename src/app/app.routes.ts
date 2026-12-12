import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';

const brand = 'Sankar Catering';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', title: `${brand} | Weddings, events and celebrations`, loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage) },
      { path: 'about', title: `About | ${brand}`, loadComponent: () => import('./pages/about/about.page').then((m) => m.AboutPage) },
      { path: 'services', title: `Services | ${brand}`, loadComponent: () => import('./pages/services/services.page').then((m) => m.ServicesPage) },
      { path: 'menu', title: `Menu | ${brand}`, loadComponent: () => import('./pages/menu/menu.page').then((m) => m.MenuPage) },
      { path: 'gallery', title: `Gallery | ${brand}`, loadComponent: () => import('./pages/gallery/gallery.page').then((m) => m.GalleryPage) },
      { path: 'contact', title: `Contact | ${brand}`, loadComponent: () => import('./pages/contact/contact.page').then((m) => m.ContactPage) },
      {
        path: '**',
        title: `Page not found | ${brand}`,
        loadComponent: () => import('./pages/not-found/not-found.page').then((m) => m.NotFoundPage),
      },
    ],
  },
];
