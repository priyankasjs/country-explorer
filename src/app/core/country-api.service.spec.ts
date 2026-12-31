import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { CountryApiService } from './country-api.service';
import { Country } from '../models/country.model';

describe('CountryApiService', () => {
  let service: CountryApiService;
  let httpMock: HttpTestingController;

  const sample: Country = {
    name: {
      common: 'Trinidad and Tobago',
      official: 'Republic of Trinidad and Tobago'
    },
    cca3: 'TTO',
    capital: ['Port of Spain'],
    region: 'Americas',
    population: 1500000,
    flags: {
      png: 'flag.png',
      svg: 'flag.svg'
    }
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(CountryApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('requests the country list and returns the API data', () => {
    service.getAllCountries().subscribe((countries) => {
      expect(countries[0].name.common).toBe('Trinidad and Tobago');
    });

    const request = httpMock.expectOne(
      (req) => req.url.endsWith('/countries')
    );

    expect(request.request.method).toBe('GET');
    request.flush([sample]);
  });

  it('returns a readable message when the API request fails', () => {
    service.getAllCountries().subscribe({
      next: () => fail('Expected an error'),
      error: (error: Error) => {
        expect(error.message).toContain('Network connection failed');
      }
    });

    const request = httpMock.expectOne(
      (req) => req.url.endsWith('/countries')
    );

    request.error(new ProgressEvent('error'));
  });
});