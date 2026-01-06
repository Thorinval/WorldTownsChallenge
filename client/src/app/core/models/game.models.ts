/**
 * Niveau de difficulté du jeu
 */
export enum DifficultyLevel {
  Beginner = 1,
  Intermediate = 2,
  Expert = 3
}

/**
 * Représente un pays pour l'affichage
 */
export interface Country {
  id: number;
  isoCode: string;
  name: string;
  nameEn: string;
  continent: string;
  latitude: number;
  longitude: number;
  flagUrl: string;
  difficultyLevel: DifficultyLevel;
}

/**
 * Pays pour une session de jeu (sans la capitale)
 */
export interface GameCountry {
  id: number;
  name: string;
  nameEn: string;
  continent: string;
  latitude: number;
  longitude: number;
  flagUrl: string;
}

/**
 * Session de jeu
 */
export interface GameSession {
  sessionId: string;
  difficulty: DifficultyLevel;
  totalQuestions: number;
  countries: GameCountry[];
}

/**
 * Requête pour démarrer une partie
 */
export interface StartGameRequest {
  playerId?: string;
  playerName?: string;
  difficulty: DifficultyLevel;
  questionCount: number;
}

/**
 * Requête pour soumettre une réponse
 */
export interface SubmitAnswerRequest {
  countryId: number;
  answer: string;
  responseTimeMs: number;
}

/**
 * Résultat d'une réponse
 */
export interface AnswerResult {
  isCorrect: boolean;
  correctAnswer: string;
  pointsEarned: number;
  totalScore: number;
  correctAnswers: number;
}

/**
 * Résultat final d'une partie
 */
export interface GameResult {
  sessionId: string;
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  elapsedTimeSeconds: number;
  accuracy: number;
}

/**
 * Score pour le classement
 */
export interface HighScore {
  playerName: string;
  score: number;
  difficulty: DifficultyLevel;
  correctAnswers: number;
  totalQuestions: number;
  elapsedTimeSeconds: number;
  completedAt: Date;
}

/**
 * État actuel du jeu côté client
 */
export interface GameState {
  session: GameSession | null;
  currentQuestionIndex: number;
  score: number;
  correctAnswers: number;
  startTime: Date | null;
  answers: Map<number, AnswerResult>;
}
