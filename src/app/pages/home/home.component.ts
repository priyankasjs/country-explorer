import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CountryApiService } from '../../core/country-api.service';
import { FavoritesService } from '../../core/favorites.service';
import { Country } from '../../models/country.model';

@Component({
  selector: 'app-home', standalone: true, imports: [FormsModule, RouterLink],
  template: `
    <section class="hero">
      <div class="hero-copy"><p class="eyebrow">A WORLD OF DISCOVERY</p><h1>Explore the world,<br><em>one country at a time.</em></h1><p class="hero-text">Discover places, people and cultures. Search countries and learn more about the world around you.</p>
        <a class="button button-light" href="#country-list">Start exploring <span aria-hidden="true">↓</span></a>
      </div>
      <div class="hero-globe" aria-hidden="true"><div class="globe">🌍</div><span class="orbit orbit-one"></span><span class="orbit orbit-two"></span><span class="spark spark-one">✦</span><span class="spark spark-two">✧</span></div>
    </section>
    <section class="content-section" id="country-list">
      <div class="section-heading"><div><p class="eyebrow">THE WORLD IS YOURS</p><h2>Find your next discovery</h2><p class="muted">Browse countries or narrow the list with a search or region filter.</p></div><div class="result-count">{{ filteredCountries().length }} <span>countries shown</span></div></div>
      <div class="filter-bar">
        <label class="search-box"><span aria-hidden="true">⌕</span><input type="search" placeholder="Search countries..." [(ngModel)]="searchTerm" aria-label="Search countries"></label>
        <label class="select-wrap"><span class="sr-only">Filter by region</span><select [(ngModel)]="selectedRegion" aria-label="Filter by region"><option value="All">All regions</option>@for (region of regions; track region) {<option [value]="region">{{ region }}</option>}</select></label>
      </div>
      @if (loading()) { <div class="status-panel"><div class="spinner"></div><h3>Discovering the world...</h3><p>Loading country information from the public API.</p></div> }
      @else if (error()) { <div class="status-panel error-panel"><div class="status-icon">!</div><h3>We couldn't load the countries</h3><p>{{ error() }}</p><button class="button button-primary" (click)="loadCountries()">Try again</button></div> }
      @else if (filteredCountries().length === 0) { <div class="status-panel"><div class="status-icon">⌕</div><h3>No countries found</h3><p>Try another country name or choose a different region.</p><button class="button button-outline" (click)="clearFilters()">Clear filters</button></div> }
      @else { <div class="country-grid">@for (country of filteredCountries(); track country.cca3) {
        <article class="country-card"><a class="flag-link" [routerLink]="['/country', country.cca3]"><img [src]="country.flags.svg || country.flags.png" [alt]="country.flags.alt || 'Flag of ' + country.name.common" loading="lazy"></a>
          <div class="country-card-body"><div class="card-title-row"><h3><a [routerLink]="['/country', country.cca3]">{{ country.name.common }}</a></h3><button class="favorite-button" [class.is-favorite]="favorites.isFavorite(country.cca3)" (click)="favorites.toggle(country)" [attr.aria-label]="favorites.isFavorite(country.cca3) ? 'Remove ' + country.name.common + ' from favourites' : 'Add ' + country.name.common + ' to favourites'">{{ favorites.isFavorite(country.cca3) ? '♥' : '♡' }}</button></div>
            <p><span>Capital</span>{{ country.capital?.[0] || 'Not available' }}</p><p><span>Region</span>{{ country.region }}</p><p><span>Population</span>{{ country.population.toLocaleString() }}</p><a class="card-link" [routerLink]="['/country', country.cca3]">Explore country <span>→</span></a>
          </div></article>
      }</div> }
    </section>
  `
})
export class HomeComponent implements OnInit {
  private readonly api = inject(CountryApiService);
  readonly favorites = inject(FavoritesService);
  readonly countries = signal<Country[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');
  searchTerm = '';
  selectedRegion = 'All';
  readonly regions = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania', 'Antarctic'];
  readonly filteredCountries = computed(() => {
    const term = this.searchTerm.trim().toLowerCase();
    return this.countries().filter((country) => {
      const matchesName = country.name.common.toLowerCase().includes(term);
      const matchesRegion = this.selectedRegion === 'All' || country.region === this.selectedRegion;
      return matchesName && matchesRegion;
    }).sort((a, b) => a.name.common.localeCompare(b.name.common));
  });
  ngOnInit(): void { this.loadCountries(); }
  loadCountries(): void {
    this.loading.set(true); this.error.set('');
    this.api.getAllCountries().subscribe({
      next: (countries) => { this.countries.set(countries); this.loading.set(false); },
      error: (err: Error) => { this.error.set(err.message); this.loading.set(false); }
    });
  }
  clearFilters(): void { this.searchTerm = ''; this.selectedRegion = 'All'; }
}