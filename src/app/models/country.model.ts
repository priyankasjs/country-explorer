export interface CountryName { common: string; official: string; }
export interface CountryFlag { png: string; svg: string; alt?: string; }
export interface Currency { name: string; symbol?: string; }
export interface Country {
  name: CountryName;
  cca3: string;
  capital?: string[];
  region: string;
  subregion?: string;
  population: number;
  flags: CountryFlag;
  languages?: Record<string, string>;
  currencies?: Record<string, Currency>;
  timezones?: string[];
  maps?: { googleMaps?: string; openStreetMaps?: string };
}
export const COUNTRY_FIELDS = 'name,cca3,capital,region,subregion,population,flags,languages,currencies,timezones,maps';