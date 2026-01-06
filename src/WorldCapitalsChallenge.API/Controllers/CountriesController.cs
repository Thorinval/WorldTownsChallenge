using Microsoft.AspNetCore.Mvc;
using WorldCapitalsChallenge.Core.Entities;
using WorldCapitalsChallenge.Core.Interfaces;

namespace WorldCapitalsChallenge.API.Controllers;

/// <summary>
/// Contrôleur pour la gestion des pays
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class CountriesController : ControllerBase
{
    private readonly ICountryRepository _countryRepository;

    public CountriesController(ICountryRepository countryRepository)
    {
        _countryRepository = countryRepository;
    }

    /// <summary>
    /// Récupère tous les pays
    /// </summary>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<CountryDto>>> GetAll()
    {
        var countries = await _countryRepository.GetAllAsync();
        return Ok(countries.Select(c => new CountryDto(c)));
    }

    /// <summary>
    /// Récupère un pays par son identifiant
    /// </summary>
    [HttpGet("{id}")]
    public async Task<ActionResult<CountryDto>> GetById(int id)
    {
        var country = await _countryRepository.GetByIdAsync(id);
        if (country == null)
            return NotFound();
        
        return Ok(new CountryDto(country));
    }

    /// <summary>
    /// Récupère les pays par niveau de difficulté
    /// </summary>
    [HttpGet("difficulty/{difficulty}")]
    public async Task<ActionResult<IEnumerable<CountryDto>>> GetByDifficulty(DifficultyLevel difficulty)
    {
        var countries = await _countryRepository.GetByDifficultyAsync(difficulty);
        return Ok(countries.Select(c => new CountryDto(c)));
    }

    /// <summary>
    /// Récupère les pays par continent
    /// </summary>
    [HttpGet("continent/{continent}")]
    public async Task<ActionResult<IEnumerable<CountryDto>>> GetByContinent(string continent)
    {
        var countries = await _countryRepository.GetByContinentAsync(continent);
        return Ok(countries.Select(c => new CountryDto(c)));
    }
}

/// <summary>
/// DTO pour les pays (sans révéler la capitale dans certains contextes)
/// </summary>
public class CountryDto
{
    public int Id { get; set; }
    public string IsoCode { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string NameEn { get; set; } = string.Empty;
    public string Continent { get; set; } = string.Empty;
    public double Latitude { get; set; }
    public double Longitude { get; set; }
    public string FlagUrl { get; set; } = string.Empty;
    public DifficultyLevel DifficultyLevel { get; set; }

    public CountryDto() { }

    public CountryDto(Country country)
    {
        Id = country.Id;
        IsoCode = country.IsoCode;
        Name = country.Name;
        NameEn = country.NameEn;
        Continent = country.Continent;
        Latitude = country.Latitude;
        Longitude = country.Longitude;
        FlagUrl = country.FlagUrl;
        DifficultyLevel = country.DifficultyLevel;
    }
}
