using WorldCapitalsChallenge.Core.Entities;

namespace WorldCapitalsChallenge.Core.Interfaces;

/// <summary>
/// Interface pour l'accès aux données des sessions de jeu
/// </summary>
public interface IGameSessionRepository
{
    /// <summary>
    /// Crée une nouvelle session de jeu
    /// </summary>
    Task<GameSession> CreateAsync(GameSession session);
    
    /// <summary>
    /// Récupère une session par son identifiant
    /// </summary>
    Task<GameSession?> GetByIdAsync(Guid id);
    
    /// <summary>
    /// Met à jour une session de jeu
    /// </summary>
    Task UpdateAsync(GameSession session);
    
    /// <summary>
    /// Ajoute une réponse à une session
    /// </summary>
    Task AddAnswerAsync(GameAnswer answer);
    
    /// <summary>
    /// Récupère les meilleurs scores
    /// </summary>
    Task<IEnumerable<GameSession>> GetHighScoresAsync(DifficultyLevel? difficulty = null, int count = 10);
    
    /// <summary>
    /// Récupère l'historique des sessions d'un joueur
    /// </summary>
    Task<IEnumerable<GameSession>> GetPlayerHistoryAsync(string playerId, int count = 10);
}
