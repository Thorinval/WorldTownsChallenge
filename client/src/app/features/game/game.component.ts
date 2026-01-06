import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import * as L from 'leaflet';
import { GameService } from '../../core/services/game.service';
import { 
  DifficultyLevel, 
  GameSession, 
  GameCountry, 
  AnswerResult 
} from '../../core/models/game.models';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatProgressBarModule,
    MatSnackBarModule
  ],
  template: `
    <div class="game-container">
      <!-- Carte (toujours visible) -->
      <mat-card class="map-card">
        <div #mapContainer class="map-container"></div>
      </mat-card>
      
      <div *ngIf="session; else loading">
        <!-- Header avec score et progression -->
        <div class="game-header">
          <mat-card class="stats-card">
            <div class="stat">
              <mat-icon>star</mat-icon>
              <span class="stat-value">{{ score }}</span>
              <span class="stat-label">Points</span>
            </div>
            <div class="stat">
              <mat-icon>check_circle</mat-icon>
              <span class="stat-value">{{ correctAnswers }}/{{ session.totalQuestions }}</span>
              <span class="stat-label">Bonnes réponses</span>
            </div>
            <div class="stat">
              <mat-icon>timer</mat-icon>
              <span class="stat-value">{{ formatTime(elapsedTime) }}</span>
              <span class="stat-label">Temps</span>
            </div>
          </mat-card>
          
          <mat-progress-bar 
            mode="determinate" 
            [value]="(currentQuestionIndex / session.totalQuestions) * 100">
          </mat-progress-bar>
        </div>
        
        <!-- Zone de jeu principale -->
        <div class="game-area">
        
        <!-- Zone de question -->
        <mat-card class="question-card" *ngIf="currentCountry">
          <mat-card-header>
            <mat-card-title>
              Question {{ currentQuestionIndex + 1 }} / {{ session.totalQuestions }}
            </mat-card-title>
          </mat-card-header>
          
          <mat-card-content>
            <div class="country-info">
              <img *ngIf="currentCountry.flagUrl" [src]="currentCountry.flagUrl" [alt]="currentCountry.name" class="flag">
              <h2>{{ currentCountry.name }}</h2>
              <p class="continent">{{ currentCountry.continent }}</p>
            </div>
            
            <p class="question-text">Quelle est la capitale de ce pays?</p>
            
            <mat-form-field appearance="outline" class="answer-field">
              <mat-label>Votre réponse</mat-label>
              <input 
                matInput 
                [(ngModel)]="currentAnswer" 
                (keyup.enter)="submitAnswer()"
                [disabled]="isAnswered"
                #answerInput>
            </mat-form-field>
            
            <!-- Résultat de la réponse -->
            <div *ngIf="lastResult" class="result-feedback" [class.correct]="lastResult.isCorrect" [class.incorrect]="!lastResult.isCorrect">
              <mat-icon>{{ lastResult.isCorrect ? 'check_circle' : 'cancel' }}</mat-icon>
              <div class="result-text">
                <span *ngIf="lastResult.isCorrect">Correct! +{{ lastResult.pointsEarned }} points</span>
                <span *ngIf="!lastResult.isCorrect">
                  Incorrect. La réponse était: <strong>{{ lastResult.correctAnswer }}</strong>
                </span>
              </div>
            </div>
          </mat-card-content>
          
          <mat-card-actions>
            <button 
              mat-raised-button 
              color="primary" 
              (click)="submitAnswer()"
              [disabled]="!currentAnswer || isAnswered">
              <mat-icon>send</mat-icon>
              Valider
            </button>
            <button 
              mat-raised-button 
              color="accent" 
              (click)="nextQuestion()"
              *ngIf="isAnswered && !isGameOver">
              <mat-icon>arrow_forward</mat-icon>
              Question suivante
            </button>
            <button 
              mat-raised-button 
              color="warn" 
              (click)="finishGame()"
              *ngIf="isGameOver">
              <mat-icon>flag</mat-icon>
              Voir les résultats
            </button>
          </mat-card-actions>
        </mat-card>
      </div>
      </div>
    </div>
    
    <ng-template #loading>
      <div class="loading-container">
        <mat-icon class="loading-icon">hourglass_empty</mat-icon>
        <p>Chargement de la partie...</p>
      </div>
    </ng-template>
  `,
  styles: [`
    .game-container {
      max-width: 1400px;
      margin: 0 auto;
    }
    
    .game-header {
      margin-bottom: 20px;
    }
    
    .stats-card {
      display: flex;
      flex-direction: row;
      justify-content: space-around;
      align-items: center;
      padding: 12px 24px;
      margin-bottom: 16px;
      gap: 32px;
    }
    
    .stat {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 8px;
      white-space: nowrap;
    }
    
    .stat mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
      display: inline-flex;
    }
    
    .stat-value {
      font-size: 1.25rem;
      font-weight: 600;
      color: #3f51b5;
      margin-right: 4px;
      display: inline-block;
    }
    
    .stat-label {
      font-size: 0.875rem;
      color: #666;
      display: inline-block;
    }
    
    .game-area {
      display: grid;
      grid-template-columns: 1fr 400px;
      gap: 20px;
    }
    
    @media (max-width: 1024px) {
      .game-area {
        grid-template-columns: 1fr;
      }
    }
    
    .map-card {
      min-height: 500px;
    }
    
    .map-container {
      height: 500px;
      border-radius: 4px;
    }
    
    .question-card {
      height: fit-content;
    }
    
    .country-info {
      text-align: center;
      margin-bottom: 20px;
    }
    
    .flag {
      width: 80px;
      height: auto;
      border-radius: 4px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      margin-bottom: 12px;
    }
    
    .country-info h2 {
      margin: 0;
      color: #333;
    }
    
    .continent {
      color: #666;
      margin: 4px 0 0;
    }
    
    .question-text {
      font-size: 1.1rem;
      color: #444;
      margin: 16px 0;
    }
    
    .answer-field {
      width: 100%;
    }
    
    .result-feedback {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      border-radius: 8px;
      margin-top: 16px;
    }
    
    .result-feedback.correct {
      background-color: #e8f5e9;
      color: #2e7d32;
    }
    
    .result-feedback.incorrect {
      background-color: #ffebee;
      color: #c62828;
    }
    
    .result-feedback mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
    }
    
    mat-card-actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }
    
    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 400px;
      color: #666;
    }
    
    .loading-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
      100% { transform: rotate(360deg); }
    }
  `]
})
export class GameComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('mapContainer') mapContainer!: ElementRef;
  @ViewChild('answerInput') answerInput!: ElementRef;
  
  private map!: L.Map;
  private currentMarker?: L.Marker;
  private timerInterval?: number;
  
  session: GameSession | null = null;
  currentQuestionIndex = 0;
  currentAnswer = '';
  score = 0;
  correctAnswers = 0;
  elapsedTime = 0;
  questionStartTime = 0;
  isAnswered = false;
  lastResult: AnswerResult | null = null;
  
  get currentCountry(): GameCountry | null {
    return this.session?.countries[this.currentQuestionIndex] ?? null;
  }
  
  get isGameOver(): boolean {
    return this.currentQuestionIndex >= (this.session?.totalQuestions ?? 0) - 1 && this.isAnswered;
  }
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private gameService: GameService,
    private snackBar: MatSnackBar
  ) {}
  
  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const difficulty = parseInt(params['difficulty']) || DifficultyLevel.Beginner;
      this.startNewGame(difficulty);
    });
  }
  
  ngAfterViewInit(): void {
    this.initMap();
  }
  
  ngOnDestroy(): void {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
    if (this.map) {
      this.map.remove();
    }
  }
  
  private initMap(): void {
    if (!this.mapContainer) {
      console.warn('Map container not found');
      return;
    }
    this.map = L.map(this.mapContainer.nativeElement).setView([20, 0], 2);
    
    // Utiliser CartoDB Voyager NoLabels pour masquer les noms de villes
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap contributors © CARTO',
      subdomains: 'abcd',
      maxZoom: 20
    }).addTo(this.map);
  }
  
  private startNewGame(difficulty: DifficultyLevel): void {
    const questionCount = this.gameService.getDefaultQuestionCount(difficulty);
    
    this.gameService.startGame({
      difficulty,
      questionCount
    }).subscribe({
      next: (session) => {
        this.session = session;
        this.startTimer();
        this.showCurrentCountry();
      },
      error: (err) => {
        this.snackBar.open('Erreur lors du chargement de la partie', 'OK', { duration: 3000 });
        console.error(err);
      }
    });
  }
  
  private startTimer(): void {
    this.questionStartTime = Date.now();
    this.timerInterval = window.setInterval(() => {
      this.elapsedTime++;
    }, 1000);
  }
  
  private showCurrentCountry(): void {
    if (!this.currentCountry || !this.map) return;
    
    // Supprimer l'ancien marqueur
    if (this.currentMarker) {
      this.map.removeLayer(this.currentMarker);
    }
    
    // Centrer sur le pays
    this.map.flyTo([this.currentCountry.latitude, this.currentCountry.longitude], 5, {
      duration: 1
    });
    
    // En mode débutant, afficher un point pour l'emplacement de la capitale (indice visuel)
    if (this.session?.difficulty === DifficultyLevel.Beginner) {
      const icon = L.divIcon({
        className: 'capital-hint-marker',
        iconSize: [12, 12],
        html: '<div style="width: 12px; height: 12px; background-color: #ff9800; border: 2px solid white; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>'
      });
      
      this.currentMarker = L.marker([this.currentCountry.latitude, this.currentCountry.longitude], { icon })
        .addTo(this.map);
    }
    
    this.questionStartTime = Date.now();
  }
  
  submitAnswer(): void {
    if (!this.currentAnswer || !this.session || this.isAnswered) return;
    
    const responseTimeMs = Date.now() - this.questionStartTime;
    
    this.gameService.submitAnswer(this.session.sessionId, {
      countryId: this.currentCountry!.id,
      answer: this.currentAnswer,
      responseTimeMs
    }).subscribe({
      next: (result) => {
        this.lastResult = result;
        this.score = result.totalScore;
        this.correctAnswers = result.correctAnswers;
        this.isAnswered = true;
        
        // Mettre à jour le marqueur
        if (this.currentMarker) {
          const icon = L.divIcon({
            className: `country-marker ${result.isCorrect ? 'correct' : 'incorrect'}`,
            iconSize: [20, 20]
          });
          this.currentMarker.setIcon(icon);
        }
      },
      error: (err) => {
        this.snackBar.open('Erreur lors de la validation', 'OK', { duration: 3000 });
        console.error(err);
      }
    });
  }
  
  nextQuestion(): void {
    this.currentQuestionIndex++;
    this.currentAnswer = '';
    this.isAnswered = false;
    this.lastResult = null;
    this.showCurrentCountry();
    
    // Focus sur l'input
    setTimeout(() => {
      this.answerInput?.nativeElement?.focus();
    }, 100);
  }
  
  finishGame(): void {
    if (!this.session) return;
    
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
    
    this.gameService.completeGame(this.session.sessionId, this.elapsedTime).subscribe({
      next: (result) => {
        this.router.navigate(['/highscores'], {
          queryParams: {
            score: result.score,
            correct: result.correctAnswers,
            total: result.totalQuestions,
            time: result.elapsedTimeSeconds,
            accuracy: result.accuracy.toFixed(1)
          }
        });
      },
      error: (err) => {
        this.snackBar.open('Erreur lors de la sauvegarde', 'OK', { duration: 3000 });
        console.error(err);
      }
    });
  }
  
  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
}
