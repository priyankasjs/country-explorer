import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CountryDetailComponent } from './pages/country-detail/country-detail.component';
import { FavoritesComponent } from './pages/favorites/favorites.component';
import { ContactComponent } from './pages/contact/contact.component';
import { AboutComponent } from './pages/about/about.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Explore | Country Explorer' },
  { path: 'country/:code', component: CountryDetailComponent, title: 'Country details | Country Explorer' },
  { path: 'favorites', component: FavoritesComponent, title: 'Favourites | Country Explorer' },
  { path: 'contact', component: ContactComponent, title: 'Contact | Country Explorer' },
  { path: 'about', component: AboutComponent, title: 'About | Country Explorer' },
  { path: '**', redirectTo: '' }
];