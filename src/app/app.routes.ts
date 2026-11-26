import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { DemoStoreService } from './core/services/demo-store.service';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/storefront/storefront.component').then(m => m.StorefrontComponent), title: 'Jewel House — The Art of Adornment' },
  { path: 'jewellery', data: { pageKey: 'jewellery' }, loadComponent: () => import('./features/storefront/storefront-page.component').then(m => m.StorefrontPageComponent), title: 'All Jewellery — Jewel House' },
  { path: 'gold', data: { pageKey: 'gold' }, loadComponent: () => import('./features/storefront/storefront-page.component').then(m => m.StorefrontPageComponent), title: 'Gold Jewellery — Jewel House' },
  { path: 'diamond', data: { pageKey: 'diamond' }, loadComponent: () => import('./features/storefront/storefront-page.component').then(m => m.StorefrontPageComponent), title: 'Diamond Jewellery — Jewel House' },
  { path: 'silver', data: { pageKey: 'silver' }, loadComponent: () => import('./features/storefront/storefront-page.component').then(m => m.StorefrontPageComponent), title: 'Silver Jewellery — Jewel House' },
  { path: 'collections', data: { pageKey: 'collections' }, loadComponent: () => import('./features/storefront/storefront-page.component').then(m => m.StorefrontPageComponent), title: 'Collections — Jewel House' },
  { path: 'new-arrivals', data: { pageKey: 'new-arrivals' }, loadComponent: () => import('./features/storefront/storefront-page.component').then(m => m.StorefrontPageComponent), title: 'New Arrivals — Jewel House' },
  { path: 'offers', data: { pageKey: 'offers' }, loadComponent: () => import('./features/storefront/storefront-page.component').then(m => m.StorefrontPageComponent), title: 'Offers — Jewel House' },
  { path: 'custom-jewellery', data: { pageKey: 'custom-jewellery' }, loadComponent: () => import('./features/storefront/storefront-page.component').then(m => m.StorefrontPageComponent), title: 'Custom Jewellery — Jewel House' },
  { path: 'about', data: { pageKey: 'about' }, loadComponent: () => import('./features/storefront/storefront-page.component').then(m => m.StorefrontPageComponent), title: 'About & Contact — Jewel House' },
  { path: 'product/:id', data: { pageKey: 'product' }, loadComponent: () => import('./features/storefront/storefront-page.component').then(m => m.StorefrontPageComponent), title: 'Jewellery Piece — Jewel House' },
  { path: 'cart', loadComponent: () => import('./features/storefront/cart.component').then(m => m.CartComponent), title: 'Your Bag — Jewel House' },
  { path: 'checkout', loadComponent: () => import('./features/storefront/checkout.component').then(m => m.CheckoutComponent), title: 'Checkout — Jewel House' },
  { path: 'account', loadComponent: () => import('./features/storefront/account.component').then(m => m.AccountComponent), title: 'Your Account — Jewel House' },
  { path: 'admin/login', loadComponent: () => import('./features/authentication/admin-login.component').then(m => m.AdminLoginComponent), title: 'Admin Login — Jewel House' },
  { path: 'admin', canActivate: [() => inject(DemoStoreService).state().authenticated || inject(Router).createUrlTree(['/admin/login'])], loadComponent: () => import('./features/admin/admin.component').then(m => m.AdminComponent), title: 'Jewellery ERP — Jewel House' },
  { path: 'admin/:section', canActivate: [() => inject(DemoStoreService).state().authenticated || inject(Router).createUrlTree(['/admin/login']), route => ['products','collections','inventory','orders','customer','sales','pos','purchases','suppliers','employees','attendance','payroll','expenses','accounts','returns','hallmarking','coupons','rates','reports','custom','settings'].includes(route.paramMap.get('section') ?? '') || inject(Router).createUrlTree(['/admin'])], loadComponent: () => import('./features/admin/admin.component').then(m => m.AdminComponent), title: 'Jewellery ERP — Jewel House' },
  { path: '**', redirectTo: '' },
];
