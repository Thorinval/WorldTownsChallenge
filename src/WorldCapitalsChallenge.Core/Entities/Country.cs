namespace WorldCapitalsChallenge.Core.Entities;

/// <summary>
/// Représente un pays avec sa capitale et ses coordonnées géographiques
/// </summary>
public class Country
{
    public int Id { get; set; }
    
    /// <summary>
    /// Code ISO 3166-1 alpha-2 du pays (ex: FR, US, JP)
    /// </summary>
    public string IsoCode { get; set; } = string.Empty;
    
    /// <summary>
    /// Nom du pays en français
    /// </summary>
    public string Name { get; set; } = string.Empty;
    
    /// <summary>
    /// Nom du pays en anglais
    /// </summary>
    public string NameEn { get; set; } = string.Empty;
    
    /// <summary>
    /// Nom de la capitale
    /// </summary>
    public string Capital { get; set; } = string.Empty;
    
    /// <summary>
    /// Continent du pays
    /// </summary>
    public string Continent { get; set; } = string.Empty;
    
    /// <summary>
    /// Latitude de la capitale
    /// </summary>
    public double Latitude { get; set; }
    
    /// <summary>
    /// Longitude de la capitale
    /// </summary>
    public double Longitude { get; set; }
    
    /// <summary>
    /// Population du pays (pour filtrer par importance)
    /// </summary>
    public long Population { get; set; }
    
    /// <summary>
    /// Niveau de difficulté associé au pays (1=Débutant, 2=Intermédiaire, 3=Expert)
    /// </summary>
    public DifficultyLevel DifficultyLevel { get; set; }
    
    /// <summary>
    /// URL du drapeau du pays
    /// </summary>
    public string FlagUrl { get; set; } = string.Empty;
}
