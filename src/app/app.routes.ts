import { Routes } from '@angular/router';

import { ProfilUtilisateur } from './components/profil-utilisateur/profil-utilisateur';
import { ConferenceList } from './components/conference-list/conference-list';
import { ListeAmis } from './components/liste-amis/liste-amis';
import { Notifications } from './components/notifications/notifications';
import { PageIntrouvable } from './components/page-introuvable/page-introuvable';

// Chaque route associe un chemin (path) de l'URL à un composant.
// Le composant s'affiche à la place de <router-outlet> dans app.html.
export const routes: Routes = [
  // URL vide (http://localhost:4200/) : on redirige directement vers /conferences
  { path: '', redirectTo: 'conferences', pathMatch: 'full' },

  { path: 'profil', component: ProfilUtilisateur, title: 'Profil' },
  { path: 'conferences', component: ConferenceList, title: 'Conférences' },
  { path: 'amis', component: ListeAmis, title: 'Amis' },
  { path: 'notifications', component: Notifications, title: 'Notifications' },

  // '**' = n'importe quel autre chemin : page 404 (toujours en DERNIER)
  { path: '**', component: PageIntrouvable, title: 'Page introuvable' },
];
