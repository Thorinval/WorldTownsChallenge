import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { 
  GameSession, 
  StartGameRequest, 
  SubmitAnswerRequest, 
  AnswerResult,
  GameResult,
  HighScore,
  DifficultyLevel
} from '../models/game.models';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private readonly apiUrl = `${environment.apiUrl}/game`;

  constructor(private http: HttpClient) {}

  /**
   * Démarre une nouvelle partie
   */
  startGame(request: StartGameRequest): Observable<GameSession> {
    return this.http.post<GameSession>(`${this.apiUrl}/start`, request);
  }

  /**
   * Soumet une réponse
   */
  submitAnswer(sessionId: string, request: SubmitAnswerRequest): Observable<AnswerResult> {
    return this.http.post<AnswerResult>(`${this.apiUrl}/${sessionId}/answer`, request);
  }

  /**
   * Termine la partie
   */
  completeGame(sessionId: string, elapsedTimeSeconds: number): Observable<GameResult> {
    return this.http.post<GameResult>(`${this.apiUrl}/${sessionId}/complete`, { 
      elapsedTimeSeconds 
    });
  }

  /**
   * Récupère les meilleurs scores
   */
  getHighScores(difficulty?: DifficultyLevel): Observable<HighScore[]> {
    let params: any = {};
    if (difficulty) {
      params = { difficulty: difficulty.toString() };
    }
    return this.http.get<HighScore[]>(`${this.apiUrl}/highscores`, { params });
  }

  /**
   * Obtient le nom du niveau de difficulté
   */
  getDifficultyName(difficulty: DifficultyLevel): string {
    switch (difficulty) {
      case DifficultyLevel.Beginner:
        return 'Débutant';
      case DifficultyLevel.Intermediate:
        return 'Intermédiaire';
      case DifficultyLevel.Expert:
        return 'Expert';
      default:
        return 'Inconnu';
    }
  }

  /**
   * Obtient le nombre de questions par défaut selon la difficulté
   */
  getDefaultQuestionCount(difficulty: DifficultyLevel): number {
    switch (difficulty) {
      case DifficultyLevel.Beginner:
        return 10;
      case DifficultyLevel.Intermediate:
        return 20;
      case DifficultyLevel.Expert:
        return 30;
      default:
        return 10;
    }
  }
}
