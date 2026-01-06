import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    RouterOutlet, 
    RouterLink,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="app-container">
      <mat-toolbar color="primary">
        <span class="logo" routerLink="/">
          <mat-icon>public</mat-icon>
          World Capitals Challenge
        </span>
        <span class="spacer"></span>
        <button mat-button routerLink="/">
          <mat-icon>home</mat-icon>
          Accueil
        </button>
        <button mat-button routerLink="/game">
          <mat-icon>play_arrow</mat-icon>
          Jouer
        </button>
        <button mat-button routerLink="/highscores">
          <mat-icon>leaderboard</mat-icon>
          Classement
        </button>
      </mat-toolbar>
      
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
      
      <footer class="app-footer">
        <p>© 2026 World Capitals Challenge - Testez vos connaissances géographiques!</p>
      </footer>
    </div>
  `,
  styles: [`
    .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      font-weight: 500;
    }
    
    .spacer {
      flex: 1 1 auto;
    }
    
    .app-footer {
      background-color: #f5f5f5;
      padding: 16px;
      text-align: center;
      color: #666;
      font-size: 0.875rem;
    }
  `]
})
export class AppComponent {
  title = 'World Capitals Challenge';
}
