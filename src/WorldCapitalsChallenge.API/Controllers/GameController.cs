using Microsoft.AspNetCore.Mvc;
using WorldCapitalsChallenge.Core.Entities;
using WorldCapitalsChallenge.Core.Interfaces;
using WorldCapitalsChallenge.Core.Services;

namespace WorldCapitalsChallenge.API.Controllers;

/// <summary>
/// Contrôleur pour la gestion des sessions de jeu
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class GameController : ControllerBase
{
    private readonly IGameSessionRepository _gameSessionRepository;
    private readonly ICountryRepository _countryRepository;
    private readonly ScoringService _scoringService;

    public GameController(
        IGameSessionRepository gameSessionRepository,
        ICountryRepository countryRepository,
        ScoringService scoringService)
    {
        _gameSessionRepository = gameSessionRepository;
        _countryRepository = countryRepository;
        _scoringService = scoringService;
    }

    /// <summary>
    /// Démarre une nouvelle session de jeu
    /// </summary>
    [HttpPost("start")]
    public async Task<ActionResult<GameSessionDto>> StartGame([FromBody] StartGameRequest request)
    {
        // Récupérer les pays pour ce niveau de difficulté
        var countries = await _countryRepository.GetRandomCountriesAsync(request.Difficulty, request.QuestionCount);

        var session = new GameSession
        {
            PlayerId = request.PlayerId ?? Guid.NewGuid().ToString(),
            PlayerName = request.PlayerName ?? "Joueur anonyme",
            Difficulty = request.Difficulty,
            TotalQuestions = countries.Count()
        };

        var createdSession = await _gameSessionRepository.CreateAsync(session);

        return Ok(new GameSessionDto
        {
            SessionId = createdSession.Id,
            Difficulty = createdSession.Difficulty,
            TotalQuestions = createdSession.TotalQuestions,
            Countries = countries.Select(c => new GameCountryDto
            {
                Id = c.Id,
                Name = c.Name,
                NameEn = c.NameEn,
                Continent = c.Continent,
                Latitude = c.Latitude,
                Longitude = c.Longitude,
                FlagUrl = c.FlagUrl
                // Note: on ne renvoie PAS la capitale ici !
            }).ToList()
        });
    }

    /// <summary>
    /// Soumet une réponse
    /// </summary>
    [HttpPost("{sessionId}/answer")]
    public async Task<ActionResult<AnswerResultDto>> SubmitAnswer(Guid sessionId, [FromBody] SubmitAnswerRequest request)
    {
        var session = await _gameSessionRepository.GetByIdAsync(sessionId);
        if (session == null)
            return NotFound("Session non trouvée");

        if (session.Status != GameStatus.InProgress)
            return BadRequest("Cette session est déjà terminée");

        var country = await _countryRepository.GetByIdAsync(request.CountryId);
        if (country == null)
            return NotFound("Pays non trouvé");

        // Vérifier la réponse
        var isCorrect = _scoringService.CheckAnswer(request.Answer, country.Capital);
        var points = _scoringService.CalculateScore(isCorrect, request.ResponseTimeMs, session.Difficulty);

        // Enregistrer la réponse
        var answer = new GameAnswer
        {
            GameSessionId = sessionId,
            CountryId = request.CountryId,
            PlayerAnswer = request.Answer,
            IsCorrect = isCorrect,
            ResponseTimeMs = request.ResponseTimeMs,
            PointsEarned = points
        };

        await _gameSessionRepository.AddAnswerAsync(answer);

        // Mettre à jour la session
        session.Score += points;
        if (isCorrect) session.CorrectAnswers++;
        
        await _gameSessionRepository.UpdateAsync(session);

        return Ok(new AnswerResultDto
        {
            IsCorrect = isCorrect,
            CorrectAnswer = country.Capital,
            PointsEarned = points,
            TotalScore = session.Score,
            CorrectAnswers = session.CorrectAnswers
        });
    }

    /// <summary>
    /// Termine une session de jeu
    /// </summary>
    [HttpPost("{sessionId}/complete")]
    public async Task<ActionResult<GameResultDto>> CompleteGame(Guid sessionId, [FromBody] CompleteGameRequest request)
    {
        var session = await _gameSessionRepository.GetByIdAsync(sessionId);
        if (session == null)
            return NotFound("Session non trouvée");

        session.Status = GameStatus.Completed;
        session.CompletedAt = DateTime.UtcNow;
        session.ElapsedTimeSeconds = request.ElapsedTimeSeconds;

        await _gameSessionRepository.UpdateAsync(session);

        return Ok(new GameResultDto
        {
            SessionId = session.Id,
            Score = session.Score,
            CorrectAnswers = session.CorrectAnswers,
            TotalQuestions = session.TotalQuestions,
            ElapsedTimeSeconds = session.ElapsedTimeSeconds,
            Accuracy = session.TotalQuestions > 0 
                ? (double)session.CorrectAnswers / session.TotalQuestions * 100 
                : 0
        });
    }

    /// <summary>
    /// Récupère les meilleurs scores
    /// </summary>
    [HttpGet("highscores")]
    public async Task<ActionResult<IEnumerable<HighScoreDto>>> GetHighScores([FromQuery] DifficultyLevel? difficulty = null)
    {
        var scores = await _gameSessionRepository.GetHighScoresAsync(difficulty);
        return Ok(scores.Select(s => new HighScoreDto
        {
            PlayerName = s.PlayerName,
            Score = s.Score,
            Difficulty = s.Difficulty,
            CorrectAnswers = s.CorrectAnswers,
            TotalQuestions = s.TotalQuestions,
            ElapsedTimeSeconds = s.ElapsedTimeSeconds,
            CompletedAt = s.CompletedAt
        }));
    }
}

#region DTOs

public class StartGameRequest
{
    public string? PlayerId { get; set; }
    public string? PlayerName { get; set; }
    public DifficultyLevel Difficulty { get; set; } = DifficultyLevel.Beginner;
    public int QuestionCount { get; set; } = 10;
}

public class SubmitAnswerRequest
{
    public int CountryId { get; set; }
    public string Answer { get; set; } = string.Empty;
    public int ResponseTimeMs { get; set; }
}

public class CompleteGameRequest
{
    public int ElapsedTimeSeconds { get; set; }
}

public class GameSessionDto
{
    public Guid SessionId { get; set; }
    public DifficultyLevel Difficulty { get; set; }
    public int TotalQuestions { get; set; }
    public List<GameCountryDto> Countries { get; set; } = new();
}

public class GameCountryDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string NameEn { get; set; } = string.Empty;
    public string Continent { get; set; } = string.Empty;
    public double Latitude { get; set; }
    public double Longitude { get; set; }
    public string FlagUrl { get; set; } = string.Empty;
}

public class AnswerResultDto
{
    public bool IsCorrect { get; set; }
    public string CorrectAnswer { get; set; } = string.Empty;
    public int PointsEarned { get; set; }
    public int TotalScore { get; set; }
    public int CorrectAnswers { get; set; }
}

public class GameResultDto
{
    public Guid SessionId { get; set; }
    public int Score { get; set; }
    public int CorrectAnswers { get; set; }
    public int TotalQuestions { get; set; }
    public int ElapsedTimeSeconds { get; set; }
    public double Accuracy { get; set; }
}

public class HighScoreDto
{
    public string PlayerName { get; set; } = string.Empty;
    public int Score { get; set; }
    public DifficultyLevel Difficulty { get; set; }
    public int CorrectAnswers { get; set; }
    public int TotalQuestions { get; set; }
    public int ElapsedTimeSeconds { get; set; }
    public DateTime? CompletedAt { get; set; }
}

#endregion
