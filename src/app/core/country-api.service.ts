
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, catchError, map, throwError } from 'rxjs';
import { Country, CountryName, Currency } from '../models/country.model';

@Injectable({
  providedIn: 'root'
})
export class CountryApiService {

  private readonly http = inject(HttpClient);

  private readonly baseUrl = 'https://countries.dev';

  getAllCountries(): Observable<Country[]> {

    const params = new HttpParams().set(
      'fields',
      'name,alpha2Code,alpha3Code,capital,region,subregion,population,flags,currencies,languages,timezones,flag'
    );

    return this.http
      .get<unknown>(`${this.baseUrl}/countries`, { params })
      .pipe(
        map((response) => {

          if (!Array.isArray(response)) {
            throw new Error('Unexpected country API response.');
          }

          return response.map((item) => this.convertCountry(item));
        }),
        catchError((error: unknown) => this.handleError(error))
      );
  }

  getCountryByCode(code: string): Observable<Country> {

    return this.getAllCountries().pipe(
      map((countries) => {

        const country = countries.find(
          (item) => item.cca3.toLowerCase() === code.toLowerCase()
        );

        if (!country) {
          throw new Error('Country details could not be found.');
        }

        return country;
      })
    );
  }

  private convertCountry(value: unknown): Country {

    const raw = value as Record<string, unknown>;

    const rawName = raw['name'];

    let name: CountryName;

    if (typeof rawName === 'string') {
      name = {
        common: rawName,
        official: rawName
      };
    } else {
      const nameObject = rawName as Record<string, unknown>;

      name = {
        common: String(nameObject['common'] ?? 'Unknown'),
        official: String(nameObject['official'] ?? nameObject['common'] ?? 'Unknown')
      };
    }

    const alpha2 = String(raw['alpha2Code'] ?? '');
    const alpha3 = String(raw['alpha3Code'] ?? raw['cca3'] ?? '');

    const rawFlags = raw['flags'] as Record<string, unknown> | undefined;
    const rawFlag = raw['flag'];

    const flagUrl =
      typeof rawFlag === 'string' && rawFlag.startsWith('http')
        ? rawFlag
        : '';

    const flags = {
      svg: String(rawFlags?.['svg'] ?? flagUrl),
      png: String(rawFlags?.['png'] ?? flagUrl),
      alt: String(rawFlags?.['alt'] ?? `Flag of ${name.common}`)
    };

    if (!flags.svg && alpha2) {
      flags.svg = `https://flagcdn.com/${alpha2.toLowerCase()}.svg`;
    }

    if (!flags.png) {
      flags.png = flags.svg;
    }

    const rawCapital = raw['capital'];

    const capital = Array.isArray(rawCapital)
      ? rawCapital.map(String)
      : typeof rawCapital === 'string'
        ? [rawCapital]
        : [];

    const languages: Record<string, string> = {};

    const rawLanguages = raw['languages'];

    if (Array.isArray(rawLanguages)) {
      rawLanguages.forEach((language, index) => {
        if (typeof language === 'string') {
          languages[String(index)] = language;
        } else if (language && typeof language === 'object') {
          const item = language as Record<string, unknown>;
          languages[String(index)] = String(item['name'] ?? '');
        }
      });
    } else if (rawLanguages && typeof rawLanguages === 'object') {
      Object.assign(languages, rawLanguages);
    }

    const currencies: Record<string, Currency> = {};

    const rawCurrencies = raw['currencies'];

    if (Array.isArray(rawCurrencies)) {
      rawCurrencies.forEach((currency, index) => {
        if (currency && typeof currency === 'object') {
          const item = currency as Record<string, unknown>;

          const key = String(item['code'] ?? index);

          currencies[key] = {
            name: String(item['name'] ?? 'Unknown'),
            symbol: item['symbol'] ? String(item['symbol']) : undefined
          };
        }
      });
    } else if (rawCurrencies && typeof rawCurrencies === 'object') {
      Object.assign(currencies, rawCurrencies);
    }

    const rawTimezones = raw['timezones'];

    return {
      name,
      cca3: alpha3,
      capital,
      region: String(raw['region'] ?? 'Unknown'),
      subregion: String(raw['subregion'] ?? ''),
      population: Number(raw['population'] ?? 0),
      flags,
      languages,
      currencies,
      timezones: Array.isArray(rawTimezones)
        ? rawTimezones.map(String)
        : [],
      maps: undefined
    };
  }

  private handleError(error: unknown): Observable<never> {

    let message = 'Unable to load country information. Please try again.';

    if (error instanceof HttpErrorResponse) {

      if (error.status === 0) {
        message = 'Network connection failed. Please check your internet.';
      } else if (error.status === 404) {
        message = 'The requested country could not be found.';
      } else {
        message = `Country API error (${error.status}). Please try again later.`;
      }

    } else if (error instanceof Error) {
      message = error.message;
    }

    return throwError(() => new Error(message));
  }
}
