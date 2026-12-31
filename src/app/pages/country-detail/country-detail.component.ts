import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CountryApiService } from '../../core/country-api.service';
import { FavoritesService } from '../../core/favorites.service';
import { Country } from '../../models/country.model';

@Component({ selector: 'app-country-detail', standalone: true, imports: [RouterLink], template: `
  <section class="detail-wrap"><a class="back-link" routerLink="/">← Back to all countries</a>
    @if (loading()) { <div class="status-panel"><div class="spinner"></div><h3>Loading country details...</h3></div> }
    @else if (error()) { <div class="status-panel error-panel"><h2>Country unavailable</h2><p>{{ error() }}</p><a class="button button-primary" routerLink="/">Return to explore</a></div> }
    @else if (country(); as item) { <div class="detail-header"><div><p class="eyebrow">COUNTRY PROFILE</p><h1>{{ item.name.common }}</h1><p class="detail-official">{{ item.name.official }}</p></div><button class="button button-outline" (click)="favorites.toggle(item)">{{ favorites.isFavorite(item.cca3) ? '♥ Saved to favourites' : '♡ Save to favourites' }}</button></div>
      <div class="detail-layout"><div class="detail-flag"><img [src]="item.flags.svg || item.flags.png" [alt]="item.flags.alt || 'Flag of ' + item.name.common"></div><div class="detail-info"><h2>Country facts</h2><div class="facts-grid">
        <div class="fact"><span>Capital</span><strong>{{ item.capital?.join(', ') || 'Not available' }}</strong></div><div class="fact"><span>Region</span><strong>{{ item.region }}</strong></div><div class="fact"><span>Subregion</span><strong>{{ item.subregion || 'Not available' }}</strong></div><div class="fact"><span>Population</span><strong>{{ item.population.toLocaleString() }}</strong></div><div class="fact"><span>Country code</span><strong>{{ item.cca3 }}</strong></div><div class="fact"><span>Languages</span><strong>{{ languageList(item) }}</strong></div><div class="fact"><span>Currencies</span><strong>{{ currencyList(item) }}</strong></div><div class="fact"><span>Time zones</span><strong>{{ item.timezones?.slice(0, 3)?.join(', ') || 'Not available' }}</strong></div>
      </div>@if (item.maps?.googleMaps) {<a class="button button-primary map-button" [href]="item.maps?.googleMaps" target="_blank" rel="noopener noreferrer">View on Google Maps ↗</a>}</div></div>
    }
  </section>
` })
export class CountryDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(CountryApiService);
  readonly favorites = inject(FavoritesService);
  readonly country = signal<Country | null>(null);
  readonly loading = signal(true);
  readonly error = signal('');
  ngOnInit(): void {
    const code = this.route.snapshot.paramMap.get('code');
    if (!code) { this.error.set('No country code was supplied.'); this.loading.set(false); return; }
    this.api.getCountryByCode(code).subscribe({ next: (country) => { this.country.set(country); this.loading.set(false); }, error: (err: Error) => { this.error.set(err.message); this.loading.set(false); } });
  }
  languageList(country: Country): string { return country.languages ? Object.values(country.languages).join(', ') : 'Not available'; }
  currencyList(country: Country): string { return country.currencies ? Object.values(country.currencies).map((c) => `${c.name}${c.symbol ? ` (${c.symbol})` : ''}`).join(', ') : 'Not available'; }
}