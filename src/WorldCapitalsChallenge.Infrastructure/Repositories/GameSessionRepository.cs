using Microsoft.EntityFrameworkCore;
using WorldCapitalsChallenge.Core.Entities;
using WorldCapitalsChallenge.Core.Interfaces;
using WorldCapitalsChallenge.Infrastructure.Data;

namespace WorldCapitalsChallenge.Infrastructure.Repositories;

/// <summary>
/// Implémentation du repository des sessions de jeu
/// </summary>
public class GameSessionRepository : IGameSessionRepository
{
    private readonly AppDbContext _context;

    public GameSessionRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<GameSession> CreateAsync(GameSession session)
    {
        session.Id = Guid.NewGuid();
        session.StartedAt = DateTime.UtcNow;
        session.Status = GameStatus.InProgress;
        
        _context.GameSessions.Add(session);
        await _context.SaveChangesAsync();
        
        return session;
    }

    public async Task<GameSession?> GetByIdAsync(Guid id)
    {
        return await _context.GameSessions
            .Include(s => s.Answers)
            .ThenInclude(a => a.Country)
            .FirstOrDefaultAsync(s => s.Id == id);
    }

    public async Task UpdateAsync(GameSession session)
    {
        _context.GameSessions.Update(session);
        await _context.SaveChangesAsync();
    }

    public async Task AddAnswerAsync(GameAnswer answer)
    {
        answer.AnsweredAt = DateTime.UtcNow;
        _context.GameAnswers.Add(answer);
        await _context.SaveChangesAsync();
    }

    public async Task<IEnumerable<GameSession>> GetHighScoresAsync(DifficultyLevel? difficulty = null, int count = 10)
    {
        var query = _context.GameSessions
            .Where(s => s.Status == GameStatus.Completed);

        if (difficulty.HasValue)
        {
            query = query.Where(s => s.Difficulty == difficulty.Value);
        }

        return await query
            .OrderByDescending(s => s.Score)
            .ThenBy(s => s.ElapsedTimeSeconds)
            .Take(count)
            .ToListAsync();
    }

    public async Task<IEnumerable<GameSession>> GetPlayerHistoryAsync(string playerId, int count = 10)
    {
        return await _context.GameSessions
            .Where(s => s.PlayerId == playerId)
            .OrderByDescending(s => s.StartedAt)
            .Take(count)
            .Include(s => s.Answers)
            .ToListAsync();
    }
}
