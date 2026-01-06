namespace WorldCapitalsChallenge.Core.Entities;

/// <summary>
/// Niveaux de difficulté du jeu
/// </summary>
public enum DifficultyLevel
{
    /// <summary>
    /// Débutant - Pays majeurs et capitales connues (environ 50 pays)
    /// </summary>
    Beginner = 1,
    
    /// <summary>
    /// Intermédiaire - Pays moins connus (environ 120 pays)
    /// </summary>
    Intermediate = 2,
    
    /// <summary>
    /// Expert - Tous les pays du monde (~195 pays)
    /// </summary>
    Expert = 3
}
