import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavoritesService } from '../../core/favorites.service';

@Component({ selector: 'app-favorites', standalone: true, imports: [RouterLink], template: `
  <section class="content-section page-section"><p class="eyebrow">YOUR PERSONAL COLLECTION</p><h1>Saved countries</h1><p class="muted">Keep the places you want to remember close at hand.</p>
    @if (favorites.favorites().length === 0) { <div class="status-panel"><div class="status-icon">♡</div><h3>Your collection is empty</h3><p>Save a country using the heart icon while exploring.</p><a class="button button-primary" routerLink="/">Explore countries</a></div> }
    @else { <div class="country-grid">@for (country of favorites.favorites(); track country.cca3) {<article class="country-card"><a class="flag-link" [routerLink]="['/country', country.cca3]"><img [src]="country.flags.svg || country.flags.png" [alt]="'Flag of ' + country.name.common"></a><div class="country-card-body"><div class="card-title-row"><h3><a [routerLink]="['/country', country.cca3]">{{ country.name.common }}</a></h3><button class="favorite-button is-favorite" (click)="favorites.toggle(country)" [attr.aria-label]="'Remove ' + country.name.common">♥</button></div><p><span>Capital</span>{{ country.capital?.[0] || 'Not available' }}</p><p><span>Region</span>{{ country.region }}</p><a class="card-link" [routerLink]="['/country', country.cca3]">Explore country →</a></div></article>}</div> }
  </section>
` })
export class FavoritesComponent { readonly favorites = inject(FavoritesService); }