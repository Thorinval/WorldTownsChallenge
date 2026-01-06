namespace WorldCapitalsChallenge.Core.Entities;

/// <summary>
/// Représente une réponse donnée par le joueur
/// </summary>
public class GameAnswer
{
    public int Id { get; set; }
    
    /// <summary>
    /// Identifiant de la session de jeu
    /// </summary>
    public Guid GameSessionId { get; set; }
    
    /// <summary>
    /// Session de jeu associée
    /// </summary>
    public GameSession? GameSession { get; set; }
    
    /// <summary>
    /// Identifiant du pays concerné
    /// </summary>
    public int CountryId { get; set; }
    
    /// <summary>
    /// Pays concerné
    /// </summary>
    public Country? Country { get; set; }
    
    /// <summary>
    /// Réponse donnée par le joueur
    /// </summary>
    public string PlayerAnswer { get; set; } = string.Empty;
    
    /// <summary>
    /// Indique si la réponse est correcte
    /// </summary>
    public bool IsCorrect { get; set; }
    
    /// <summary>
    /// Temps de réponse en millisecondes
    /// </summary>
    public int ResponseTimeMs { get; set; }
    
    /// <summary>
    /// Points gagnés pour cette réponse
    /// </summary>
    public int PointsEarned { get; set; }
    
    /// <summary>
    /// Date et heure de la réponse
    /// </summary>
    public DateTime AnsweredAt { get; set; }
}
