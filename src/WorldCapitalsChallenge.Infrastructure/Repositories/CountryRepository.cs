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
        return await _context.Countries
            .Where(c => c.DifficultyLevel <= maxDifficulty)
            .OrderBy(c => Guid.NewGuid()) // Ordre aléatoire
            .Take(count)
            .ToListAsync();
    }
}
