import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { Country, DifficultyLevel } from '../models/game.models';

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private readonly apiUrl = `${environment.apiUrl}/countries`;

  constructor(private http: HttpClient) {}

  /**
   * Récupère tous les pays
   */
  getAll(): Observable<Country[]> {
    return this.http.get<Country[]>(this.apiUrl);
  }

  /**
   * Récupère un pays par son ID
   */
  getById(id: number): Observable<Country> {
    return this.http.get<Country>(`${this.apiUrl}/${id}`);
  }

  /**
   * Récupère les pays par difficulté
   */
  getByDifficulty(difficulty: DifficultyLevel): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.apiUrl}/difficulty/${difficulty}`);
  }

  /**
   * Récupère les pays par continent
   */
  getByContinent(continent: string): Observable<Country[]> {
    return this.http.get<Country[]>(`${this.apiUrl}/continent/${continent}`);
  }
}
