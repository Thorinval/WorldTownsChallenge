namespace WorldCapitalsChallenge.Core.Entities;

/// <summary>
/// Représente une session de jeu
/// </summary>
public class GameSession
{
    public Guid Id { get; set; }
    
    /// <summary>
    /// Identifiant du joueur (peut être anonyme)
    /// </summary>
    public string PlayerId { get; set; } = string.Empty;
    
    /// <summary>
    /// Nom du joueur
    /// </summary>
    public string PlayerName { get; set; } = string.Empty;
    
    /// <summary>
    /// Niveau de difficulté de la session
    /// </summary>
    public DifficultyLevel Difficulty { get; set; }
    
    /// <summary>
    /// Date et heure de début de la session
    /// </summary>
    public DateTime StartedAt { get; set; }
    
    /// <summary>
    /// Date et heure de fin de la session (null si en cours)
    /// </summary>
    public DateTime? CompletedAt { get; set; }
    
    /// <summary>
    /// Score actuel
    /// </summary>
    public int Score { get; set; }
    
    /// <summary>
    /// Nombre de bonnes réponses
    /// </summary>
    public int CorrectAnswers { get; set; }
    
    /// <summary>
    /// Nombre total de questions posées
    /// </summary>
    public int TotalQuestions { get; set; }
    
    /// <summary>
    /// Temps écoulé en secondes
    /// </summary>
    public int ElapsedTimeSeconds { get; set; }
    
    /// <summary>
    /// Statut de la session
    /// </summary>
    public GameStatus Status { get; set; }
    
    /// <summary>
    /// Liste des réponses données pendant la session
    /// </summary>
    public List<GameAnswer> Answers { get; set; } = new();
}

/// <summary>
/// Statut d'une session de jeu
/// </summary>
public enum GameStatus
{
    InProgress,
    Completed,
    Abandoned
}
