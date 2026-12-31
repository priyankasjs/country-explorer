import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FavoritesService } from './core/favorites.service';

@Component({
  selector: 'app-root', standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <header class="site-header">
      <a class="brand" routerLink="/" aria-label="Country Explorer home"><span class="brand-mark">◎</span> Country<span>Explorer</span></a>
      <nav aria-label="Main navigation">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Explore</a>
        <a routerLink="/favorites" routerLinkActive="active">Favourites <span class="nav-count">{{ favorites.favorites().length }}</span></a>
        <a routerLink="/about" routerLinkActive="active">About</a>
        <a routerLink="/contact" routerLinkActive="active">Contact</a>
      </nav>
    </header>
    <main><router-outlet /></main>
    <footer class="site-footer"><span>© {{ year }} Country Explorer</span><span>Country information provided by REST Countries API</span></footer>
  `
})
export class AppComponent {
  readonly favorites = inject(FavoritesService);
  readonly year = new Date().getFullYear();
}