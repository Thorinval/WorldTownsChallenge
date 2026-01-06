using System.Text.Json;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using WorldCapitalsChallenge.Core.Entities;
using WorldCapitalsChallenge.Infrastructure.Data;

namespace WorldCapitalsChallenge.Infrastructure.Seed;

/// <summary>
/// DTO pour les données de seed JSON
/// </summary>
public class CountryJson
{
    public string IsoCode { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string NameEn { get; set; } = string.Empty;
    public string Capital { get; set; } = string.Empty;
    public string Continent { get; set; } = string.Empty;
    public double Latitude { get; set; }
    public double Longitude { get; set; }
    public long Population { get; set; }
    public int DifficultyLevel { get; set; }
    public string FlagUrl { get; set; } = string.Empty;
}

/// <summary>
/// Service de seed pour initialiser la base de données avec les données des pays
/// </summary>
public class DatabaseSeeder
{
    private readonly AppDbContext _context;
    private readonly ILogger<DatabaseSeeder> _logger;

    public DatabaseSeeder(AppDbContext context, ILogger<DatabaseSeeder> logger)
    {
        _context = context;
        _logger = logger;
    }

    /// <summary>
    /// Initialise la base de données avec les données de seed
    /// </summary>
    public async Task SeedAsync()
    {
        try
        {
            // Vérifier si la base de données contient déjà des pays
            if (_context.Countries.Any())
            {
                _logger.LogInformation("La base de données contient déjà des pays, seed ignoré");
                return;
            }

            _logger.LogInformation("Début du seed de la base de données");

            // Charger les données JSON
            var countries = await LoadCountriesFromJsonAsync();

            if (countries.Count == 0)
            {
                _logger.LogWarning("Aucun pays trouvé dans le fichier de seed");
                return;
            }

            // Convertir les données JSON en entités
            var countryEntities = countries
                .Select(c => new Country
                {
                    IsoCode = c.IsoCode,
                    Name = c.Name,
                    NameEn = c.NameEn,
                    Capital = c.Capital,
                    Continent = c.Continent,
                    Latitude = c.Latitude,
                    Longitude = c.Longitude,
                    Population = c.Population,
                    DifficultyLevel = (DifficultyLevel)c.DifficultyLevel,
                    FlagUrl = c.FlagUrl
                })
                .ToList();

            // Ajouter les pays à la base de données
            await _context.Countries.AddRangeAsync(countryEntities);
            await _context.SaveChangesAsync();

            _logger.LogInformation($"Seed complété: {countryEntities.Count} pays ajoutés");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erreur lors du seed de la base de données");
            throw;
        }
    }

    /// <summary>
    /// Charge les données des pays depuis le fichier JSON
    /// </summary>
    private async Task<List<CountryJson>> LoadCountriesFromJsonAsync()
    {
        try
        {
            // Chercher le fichier SeedData.json dans le répertoire courant et les répertoires parents
            var paths = new[]
            {
                "Data/SeedData.json",
                "../WorldCapitalsChallenge.Infrastructure/Data/SeedData.json",
                "SeedData.json"
            };

            string? jsonPath = null;
            foreach (var path in paths)
            {
                if (File.Exists(path))
                {
                    jsonPath = path;
                    break;
                }
            }

            if (jsonPath == null)
            {
                // Chercher dans le répertoire de l'assembly
                var assemblyPath = Path.GetDirectoryName(typeof(DatabaseSeeder).Assembly.Location);
                if (assemblyPath != null)
                {
                    var dataPath = Path.Combine(assemblyPath, "SeedData.json");
                    if (File.Exists(dataPath))
                    {
                        jsonPath = dataPath;
                    }
                }
            }

            if (jsonPath == null)
            {
                _logger.LogWarning("Fichier SeedData.json non trouvé");
                return new List<CountryJson>();
            }

            _logger.LogInformation($"Chargement des données depuis {jsonPath}");
            var json = await File.ReadAllTextAsync(jsonPath);
            var options = new JsonSerializerOptions { PropertyNameCaseInsensitive = true };
            var countries = JsonSerializer.Deserialize<List<CountryJson>>(json, options) ?? new List<CountryJson>();

            return countries;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erreur lors du chargement du fichier SeedData.json");
            return new List<CountryJson>();
        }
    }
}

/// <summary>
/// Extension pour enregistrer le service de seed dans l'injection de dépendance
/// </summary>
public static class SeederExtensions
{
    /// <summary>
    /// Ajoute le service de seed et l'exécute au démarrage
    /// </summary>
    public static async Task ApplySeedAsync(this IHost host)
    {
        using (var scope = host.Services.CreateScope())
        {
            var seeder = scope.ServiceProvider.GetRequiredService<DatabaseSeeder>();
            await seeder.SeedAsync();
        }
    }
}
