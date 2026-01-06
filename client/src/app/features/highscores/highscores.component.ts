import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { GameService } from '../../core/services/game.service';
import { HighScore, DifficultyLevel } from '../../core/models/game.models';

@Component({
  selector: 'app-highscores',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    MatTabsModule
  ],
  template: `
    <div class="highscores-container">
      <!-- Résultat de la dernière partie (si disponible) -->
      <mat-card *ngIf="lastGameResult" class="result-card">
        <mat-card-header>
          <mat-icon mat-card-avatar>emoji_events</mat-icon>
          <mat-card-title>Partie terminée!</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="result-stats">
            <div class="result-stat">
              <span class="stat-value">{{ lastGameResult.score }}</span>
              <span class="stat-label">Points</span>
            </div>
            <div class="result-stat">
              <span class="stat-value">{{ lastGameResult.correct }}/{{ lastGameResult.total }}</span>
              <span class="stat-label">Bonnes réponses</span>
            </div>
            <div class="result-stat">
              <span class="stat-value">{{ lastGameResult.accuracy }}%</span>
              <span class="stat-label">Précision</span>
            </div>
            <div class="result-stat">
              <span class="stat-value">{{ formatTime(lastGameResult.time) }}</span>
              <span class="stat-label">Temps</span>
            </div>
          </div>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="primary" (click)="playAgain()">
            <mat-icon>replay</mat-icon>
            Rejouer
          </button>
        </mat-card-actions>
      </mat-card>
      
      <!-- Tableau des meilleurs scores -->
      <mat-card class="leaderboard-card">
        <mat-card-header>
          <mat-icon mat-card-avatar>leaderboard</mat-icon>
          <mat-card-title>Classement</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <mat-tab-group (selectedTabChange)="onTabChange($event.index)">
            <mat-tab label="Tous">
              <ng-container *ngTemplateOutlet="scoreTable"></ng-container>
            </mat-tab>
            <mat-tab label="Débutant">
              <ng-container *ngTemplateOutlet="scoreTable"></ng-container>
            </mat-tab>
            <mat-tab label="Intermédiaire">
              <ng-container *ngTemplateOutlet="scoreTable"></ng-container>
            </mat-tab>
            <mat-tab label="Expert">
              <ng-container *ngTemplateOutlet="scoreTable"></ng-container>
            </mat-tab>
          </mat-tab-group>
          
          <ng-template #scoreTable>
            <table mat-table [dataSource]="highScores" class="scores-table" *ngIf="highScores.length > 0">
              <ng-container matColumnDef="rank">
                <th mat-header-cell *matHeaderCellDef>#</th>
                <td mat-cell *matCellDef="let score; let i = index">
                  <span class="rank" [class.gold]="i === 0" [class.silver]="i === 1" [class.bronze]="i === 2">
                    {{ i + 1 }}
                  </span>
                </td>
              </ng-container>
              
              <ng-container matColumnDef="playerName">
                <th mat-header-cell *matHeaderCellDef>Joueur</th>
                <td mat-cell *matCellDef="let score">{{ score.playerName }}</td>
              </ng-container>
              
              <ng-container matColumnDef="score">
                <th mat-header-cell *matHeaderCellDef>Score</th>
                <td mat-cell *matCellDef="let score">
                  <strong>{{ score.score }}</strong>
                </td>
              </ng-container>
              
              <ng-container matColumnDef="accuracy">
                <th mat-header-cell *matHeaderCellDef>Précision</th>
                <td mat-cell *matCellDef="let score">
                  {{ (score.correctAnswers / score.totalQuestions * 100).toFixed(0) }}%
                </td>
              </ng-container>
              
              <ng-container matColumnDef="difficulty">
                <th mat-header-cell *matHeaderCellDef>Niveau</th>
                <td mat-cell *matCellDef="let score">
                  <span class="difficulty-badge" [class]="getDifficultyClass(score.difficulty)">
                    {{ getDifficultyName(score.difficulty) }}
                  </span>
                </td>
              </ng-container>
              
              <ng-container matColumnDef="time">
                <th mat-header-cell *matHeaderCellDef>Temps</th>
                <td mat-cell *matCellDef="let score">{{ formatTime(score.elapsedTimeSeconds) }}</td>
              </ng-container>
              
              <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
            </table>
            
            <div *ngIf="highScores.length === 0" class="no-scores">
              <mat-icon>sentiment_neutral</mat-icon>
              <p>Aucun score enregistré pour le moment</p>
            </div>
          </ng-template>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .highscores-container {
      max-width: 900px;
      margin: 0 auto;
    }
    
    .result-card {
      margin-bottom: 24px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
    
    .result-card mat-card-header {
      color: white;
    }
    
    .result-stats {
      display: flex;
      justify-content: space-around;
      flex-wrap: wrap;
      gap: 16px;
      padding: 16px 0;
    }
    
    .result-stat {
      text-align: center;
    }
    
    .result-stat .stat-value {
      display: block;
      font-size: 2rem;
      font-weight: 600;
    }
    
    .result-stat .stat-label {
      font-size: 0.875rem;
      opacity: 0.8;
    }
    
    .result-card mat-card-actions {
      display: flex;
      justify-content: center;
    }
    
    .scores-table {
      width: 100%;
      margin-top: 16px;
    }
    
    .rank {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      font-weight: 600;
    }
    
    .rank.gold {
      background-color: #ffd700;
      color: #333;
    }
    
    .rank.silver {
      background-color: #c0c0c0;
      color: #333;
    }
    
    .rank.bronze {
      background-color: #cd7f32;
      color: white;
    }
    
    .difficulty-badge {
      padding: 4px 8px;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 500;
    }
    
    .difficulty-badge.beginner {
      background-color: #e8f5e9;
      color: #2e7d32;
    }
    
    .difficulty-badge.intermediate {
      background-color: #fff3e0;
      color: #ef6c00;
    }
    
    .difficulty-badge.expert {
      background-color: #ffebee;
      color: #c62828;
    }
    
    .no-scores {
      text-align: center;
      padding: 40px;
      color: #666;
    }
    
    .no-scores mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
    }
  `]
})
export class HighscoresComponent implements OnInit {
  highScores: HighScore[] = [];
  displayedColumns = ['rank', 'playerName', 'score', 'accuracy', 'difficulty', 'time'];
  lastGameResult: { score: number; correct: number; total: number; time: number; accuracy: string } | null = null;
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private gameService: GameService
  ) {}
  
  ngOnInit(): void {
    // Récupérer les résultats de la dernière partie
    this.route.queryParams.subscribe(params => {
      if (params['score']) {
        this.lastGameResult = {
          score: parseInt(params['score']),
          correct: parseInt(params['correct']),
          total: parseInt(params['total']),
          time: parseInt(params['time']),
          accuracy: params['accuracy']
        };
      }
    });
    
    this.loadHighScores();
  }
  
  loadHighScores(difficulty?: DifficultyLevel): void {
    this.gameService.getHighScores(difficulty).subscribe({
      next: (scores) => {
        this.highScores = scores;
      },
      error: (err) => console.error(err)
    });
  }
  
  onTabChange(index: number): void {
    const difficulties: (DifficultyLevel | undefined)[] = [
      undefined,
      DifficultyLevel.Beginner,
      DifficultyLevel.Intermediate,
      DifficultyLevel.Expert
    ];
    this.loadHighScores(difficulties[index]);
  }
  
  playAgain(): void {
    this.router.navigate(['/']);
  }
  
  getDifficultyName(difficulty: DifficultyLevel): string {
    return this.gameService.getDifficultyName(difficulty);
  }
  
  getDifficultyClass(difficulty: DifficultyLevel): string {
    switch (difficulty) {
      case DifficultyLevel.Beginner:
        return 'beginner';
      case DifficultyLevel.Intermediate:
        return 'intermediate';
      case DifficultyLevel.Expert:
        return 'expert';
      default:
        return '';
    }
  }
  
  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
}
