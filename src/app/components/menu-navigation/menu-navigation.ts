import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-menu-navigation',
  // RouterLink : naviguer sans recharger la page
  // RouterLinkActive : ajouter une classe CSS au lien de la page active
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './menu-navigation.html',
  styleUrl: './menu-navigation.css',
})
export class MenuNavigation {}
