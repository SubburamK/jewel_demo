import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { NgIconComponent } from '@ng-icons/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { DemoStoreService } from '../../core/services/demo-store.service';

@Component({
  selector: 'app-storefront-chrome',
  standalone: true,
  imports: [FormsModule, CurrencyPipe, NgIconComponent, RouterLink, RouterLinkActive],
  template: `
    <div class="announcement">{{store.state().settings.companyName}} · Complimentary insured delivery above {{store.state().settings.freeShippingThreshold|currency:'INR':'symbol':'1.0-0':'en-IN'}} <span>✦</span> Crafted with care, made to be treasured</div>
    <header class="site-header">
      <a class="wordmark" routerLink="/"><span class="mark">✳</span><span>J E W E L <b>H O U S E</b><small>THE ART OF ADORNMENT</small></span></a>
      <div class="header-actions">
        <form class="search" (ngSubmit)="searchJewellery()"><span aria-hidden="true">⌕</span><input [(ngModel)]="search" name="storeSearch" placeholder="Search your next heirloom" aria-label="Search jewellery"></form>
        <a class="icon-link" routerLink="/account" aria-label="Your profile" title="Your profile"><ng-icon name="lucideUserRound" size="19"></ng-icon></a>
        <a class="icon-link" [routerLink]="['/account']" [queryParams]="{tab:'wishlist'}" aria-label="Your wishlist" title="Your wishlist"><ng-icon name="lucideHeart" size="19"></ng-icon>@if(store.state().wishlist.length){<sup>{{store.state().wishlist.length}}</sup>}</a>
        <a class="icon-link" routerLink="/cart" aria-label="Shopping bag" title="Shopping bag"><ng-icon name="lucideShoppingBag" size="19"></ng-icon>@if(store.cartCount()){<sup>{{store.cartCount()}}</sup>}</a>
        <a class="admin-link" routerLink="/admin/login">ADMIN LOGIN ↗</a>
      </div>
    </header>
    <nav class="main-nav" aria-label="Main navigation">
      <a routerLink="/" routerLinkActive="nav-active" [routerLinkActiveOptions]="{exact:true}">HOME</a><a routerLink="/jewellery" routerLinkActive="nav-active">ALL JEWELLERY</a><a routerLink="/gold" routerLinkActive="nav-active">GOLD</a><a routerLink="/diamond" routerLinkActive="nav-active">DIAMOND</a><a routerLink="/silver" routerLinkActive="nav-active">SILVER</a><a routerLink="/collections" routerLinkActive="nav-active">COLLECTIONS</a><a routerLink="/new-arrivals" routerLinkActive="nav-active">NEW ARRIVALS</a><a routerLink="/offers" routerLinkActive="nav-active">OFFERS</a><a routerLink="/custom-jewellery" routerLinkActive="nav-active">CUSTOM DESIGN</a><a routerLink="/about" routerLinkActive="nav-active">ABOUT / CONTACT</a>
    </nav>
    <ng-content></ng-content>
    <footer class="footer"><a class="wordmark" routerLink="/"><span class="mark">✳</span><span>J E W E L <b>H O U S E</b><small>THE ART OF ADORNMENT</small></span></a><span>Considered jewellery. Collected for life.</span><span>© 2025 Jewel House · DEMO STOREFRONT</span></footer>
  `
})
export class StorefrontChromeComponent {
  readonly store = inject(DemoStoreService);
  private readonly router = inject(Router);
  private readonly searchState = signal('');
  get search(): string { return this.searchState(); }
  set search(value: string) { this.searchState.set(value); }

  searchJewellery(): void {
    void this.router.navigate(['/jewellery'], { queryParams: { search: this.search.trim() || null } });
  }
}
