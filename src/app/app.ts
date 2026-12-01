import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './components/header/header';
import { MenuNavigation } from './components/menu-navigation/menu-navigation';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  // Les pages (profil, amis, notifications...) ne sont plus importées ici :
  // c'est le routeur (app.routes.ts) qui les affiche dans <router-outlet>.
  imports: [RouterOutlet, Header, MenuNavigation, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('TestAngular');
}
