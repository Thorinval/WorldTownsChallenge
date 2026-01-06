import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DifficultyLevel } from '../../core/models/game.models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  template: `
    <div class="home-container">
      <div class="hero-section">
        <mat-icon class="hero-icon">public</mat-icon>
        <h1>World Capitals Challenge</h1>
        <p class="subtitle">Testez vos connaissances sur les capitales du monde!</p>
      </div>
      
      <div class="difficulty-section">
        <h2>Choisissez votre niveau</h2>
        
        <div class="difficulty-cards">
          <mat-card class="difficulty-card beginner" (click)="startGame(DifficultyLevel.Beginner)">
            <mat-card-header>
              <mat-icon mat-card-avatar>sentiment_satisfied</mat-icon>
              <mat-card-title>Débutant</mat-card-title>
              <mat-card-subtitle>~50 pays</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <ul>
                <li>Capitales les plus connues</li>
                <li>Temps illimité</li>
                <li>Indices visuels</li>
                <li>10 questions</li>
              </ul>
            </mat-card-content>
            <mat-card-actions>
              <button mat-raised-button color="primary">
                <mat-icon>play_arrow</mat-icon>
                Jouer
              </button>
            </mat-card-actions>
          </mat-card>
          
          <mat-card class="difficulty-card intermediate" (click)="startGame(DifficultyLevel.Intermediate)">
            <mat-card-header>
              <mat-icon mat-card-avatar>sentiment_neutral</mat-icon>
              <mat-card-title>Intermédiaire</mat-card-title>
              <mat-card-subtitle>~120 pays</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <ul>
                <li>Capitales moins connues</li>
                <li>Temps limité (30s/question)</li>
                <li>Moins d'indices</li>
                <li>20 questions</li>
              </ul>
            </mat-card-content>
            <mat-card-actions>
              <button mat-raised-button color="accent">
                <mat-icon>play_arrow</mat-icon>
                Jouer
              </button>
            </mat-card-actions>
          </mat-card>
          
          <mat-card class="difficulty-card expert" (click)="startGame(DifficultyLevel.Expert)">
            <mat-card-header>
              <mat-icon mat-card-avatar>sentiment_very_dissatisfied</mat-icon>
              <mat-card-title>Expert</mat-card-title>
              <mat-card-subtitle>~195 pays</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <ul>
                <li>Tous les pays du monde</li>
                <li>Temps limité (15s/question)</li>
                <li>Aucun indice</li>
                <li>30 questions</li>
              </ul>
            </mat-card-content>
            <mat-card-actions>
              <button mat-raised-button color="warn">
                <mat-icon>play_arrow</mat-icon>
                Jouer
              </button>
            </mat-card-actions>
          </mat-card>
        </div>
      </div>
      
      <div class="info-section">
        <mat-card>
          <mat-card-header>
            <mat-icon mat-card-avatar>info</mat-icon>
            <mat-card-title>Comment jouer?</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <ol>
              <li>Choisissez un niveau de difficulté</li>
              <li>Une carte du monde s'affiche avec un pays en surbrillance</li>
              <li>Entrez le nom de la capitale de ce pays</li>
              <li>Plus vous répondez vite, plus vous gagnez de points!</li>
              <li>Comparez vos scores avec les autres joueurs</li>
            </ol>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }
    
    .hero-section {
      text-align: center;
      padding: 40px 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 16px;
      color: white;
      margin-bottom: 40px;
    }
    
    .hero-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
    }
    
    .hero-section h1 {
      font-size: 2.5rem;
      margin: 16px 0;
    }
    
    .subtitle {
      font-size: 1.2rem;
      opacity: 0.9;
    }
    
    .difficulty-section {
      margin-bottom: 40px;
    }
    
    .difficulty-section h2 {
      text-align: center;
      margin-bottom: 24px;
      color: #333;
    }
    
    .difficulty-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 24px;
    }
    
    .difficulty-card {
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    
    .difficulty-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    }
    
    .difficulty-card.beginner mat-card-header {
      background-color: #e8f5e9;
    }
    
    .difficulty-card.intermediate mat-card-header {
      background-color: #fff3e0;
    }
    
    .difficulty-card.expert mat-card-header {
      background-color: #ffebee;
    }
    
    .difficulty-card mat-card-content ul {
      padding-left: 20px;
      margin: 16px 0;
    }
    
    .difficulty-card mat-card-content li {
      margin-bottom: 8px;
      color: #666;
    }
    
    .difficulty-card mat-card-actions {
      display: flex;
      justify-content: center;
      padding: 16px;
    }
    
    .info-section mat-card {
      max-width: 600px;
      margin: 0 auto;
    }
    
    .info-section ol {
      padding-left: 20px;
    }
    
    .info-section li {
      margin-bottom: 12px;
      line-height: 1.6;
    }
  `]
})
export class HomeComponent {
  DifficultyLevel = DifficultyLevel;

  constructor(private router: Router) {}

  startGame(difficulty: DifficultyLevel): void {
    this.router.navigate(['/game'], { 
      queryParams: { difficulty } 
    });
  }
}
