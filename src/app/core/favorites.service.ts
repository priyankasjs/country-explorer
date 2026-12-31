import { Injectable, signal } from '@angular/core';
import { Country } from '../models/country.model';

const STORAGE_KEY = 'country-explorer-favorites';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  readonly favorites = signal<Country[]>(this.readFromStorage());

  isFavorite(code: string): boolean {
    return this.favorites().some((country) => country.cca3 === code);
  }

  toggle(country: Country): void {
    const current = this.favorites();
    const next = this.isFavorite(country.cca3)
      ? current.filter((item) => item.cca3 !== country.cca3)
      : [...current, country];
    this.favorites.set(next);
    this.saveToStorage(next);
  }

  private readFromStorage(): Country[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) as Country[] : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(countries: Country[]): void {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(countries)); }
    catch { /* The app still works for this session if browser storage is unavailable. */ }
  }
}