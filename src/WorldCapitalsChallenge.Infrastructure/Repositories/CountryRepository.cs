using Microsoft.EntityFrameworkCore;
using WorldCapitalsChallenge.Core.Entities;
using WorldCapitalsChallenge.Core.Interfaces;
using WorldCapitalsChallenge.Infrastructure.Data;

namespace WorldCapitalsChallenge.Infrastructure.Repositories;

/// <summary>
/// Implémentation du repository des pays
/// </summary>
public class CountryRepository : ICountryRepository
{
    private readonly AppDbContext _context;

    public CountryRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Country>> GetAllAsync()
    {
        return await _context.Countries.ToListAsync();
    }

    public async Task<Country?> GetByIdAsync(int id)
    {
        return await _context.Countries.FindAsync(id);
    }

    public async Task<Country?> GetByIsoCodeAsync(string isoCode)
    {
        return await _context.Countries
            .FirstOrDefaultAsync(c => c.IsoCode.ToUpper() == isoCode.ToUpper());
    }

    public async Task<IEnumerable<Country>> GetByDifficultyAsync(DifficultyLevel difficulty)
    {
        return await _context.Countries
            .Where(c => c.DifficultyLevel <= difficulty)
            .ToListAsync();
    }

    public async Task<IEnumerable<Country>> GetByContinentAsync(string continent)
    {
        return await _context.Countries
            .Where(c => c.Continent.ToLower() == continent.ToLower())
            .ToListAsync();
    }

    public async Task<IEnumerable<Country>> GetRandomCountriesAsync(DifficultyLevel maxDifficulty, int count)
    {
        // Récupère tous les pays éligibles puis les mélange en mémoire
        var countries = await _context.Countries
            .Where(c => c.DifficultyLevel <= maxDifficulty)
            .ToListAsync();
        
        // Mélange aléatoire en mémoire (Fisher-Yates shuffle)
        var random = new Random();
        return countries
            .OrderBy(c => random.Next())
            .Take(count)
            .ToList();
    }
}
