import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'game',
    loadComponent: () => import('./features/game/game.component').then(m => m.GameComponent)
  },
  {
    path: 'highscores',
    loadComponent: () => import('./features/highscores/highscores.component').then(m => m.HighscoresComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
