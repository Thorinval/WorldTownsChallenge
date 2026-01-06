using WorldCapitalsChallenge.Core.Entities;

namespace WorldCapitalsChallenge.Core.Interfaces;

/// <summary>
/// Interface pour l'accès aux données des pays
/// </summary>
public interface ICountryRepository
{
    /// <summary>
    /// Récupère tous les pays
    /// </summary>
    Task<IEnumerable<Country>> GetAllAsync();
    
    /// <summary>
    /// Récupère un pays par son identifiant
    /// </summary>
    Task<Country?> GetByIdAsync(int id);
    
    /// <summary>
    /// Récupère un pays par son code ISO
    /// </summary>
    Task<Country?> GetByIsoCodeAsync(string isoCode);
    
    /// <summary>
    /// Récupère les pays par niveau de difficulté
    /// </summary>
    Task<IEnumerable<Country>> GetByDifficultyAsync(DifficultyLevel difficulty);
    
    /// <summary>
    /// Récupère les pays par continent
    /// </summary>
    Task<IEnumerable<Country>> GetByContinentAsync(string continent);
    
    /// <summary>
    /// Récupère un nombre aléatoire de pays pour une session de jeu
    /// </summary>
    Task<IEnumerable<Country>> GetRandomCountriesAsync(DifficultyLevel maxDifficulty, int count);
}
