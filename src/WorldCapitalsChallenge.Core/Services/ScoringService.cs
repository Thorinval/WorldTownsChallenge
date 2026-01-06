using WorldCapitalsChallenge.Core.Entities;

namespace WorldCapitalsChallenge.Core.Services;

/// <summary>
/// Configuration pour le calcul des scores
/// </summary>
public class ScoringConfig
{
    /// <summary>
    /// Points de base pour une bonne réponse
    /// </summary>
    public int BasePoints { get; set; } = 100;
    
    /// <summary>
    /// Bonus de temps maximum (en points)
    /// </summary>
    public int MaxTimeBonus { get; set; } = 50;
    
    /// <summary>
    /// Temps de référence pour le bonus maximum (en secondes)
    /// </summary>
    public int TimeBonusThreshold { get; set; } = 5;
    
    /// <summary>
    /// Multiplicateur par niveau de difficulté
    /// </summary>
    public Dictionary<DifficultyLevel, double> DifficultyMultipliers { get; set; } = new()
    {
        { DifficultyLevel.Beginner, 1.0 },
        { DifficultyLevel.Intermediate, 1.5 },
        { DifficultyLevel.Expert, 2.0 }
    };
}

/// <summary>
/// Service de calcul des scores
/// </summary>
public class ScoringService
{
    private readonly ScoringConfig _config;

    public ScoringService(ScoringConfig? config = null)
    {
        _config = config ?? new ScoringConfig();
    }

    /// <summary>
    /// Calcule le score pour une réponse
    /// </summary>
    /// <param name="isCorrect">Si la réponse est correcte</param>
    /// <param name="responseTimeMs">Temps de réponse en millisecondes</param>
    /// <param name="difficulty">Niveau de difficulté</param>
    /// <returns>Le score calculé</returns>
    public int CalculateScore(bool isCorrect, int responseTimeMs, DifficultyLevel difficulty)
    {
        if (!isCorrect)
            return 0;

        var baseScore = _config.BasePoints;
        
        // Bonus de temps : plus la réponse est rapide, plus le bonus est élevé
        var responseTimeSeconds = responseTimeMs / 1000.0;
        var timeBonus = 0;
        
        if (responseTimeSeconds <= _config.TimeBonusThreshold)
        {
            var timeFactor = 1 - (responseTimeSeconds / _config.TimeBonusThreshold);
            timeBonus = (int)(timeFactor * _config.MaxTimeBonus);
        }

        // Appliquer le multiplicateur de difficulté
        var multiplier = _config.DifficultyMultipliers.GetValueOrDefault(difficulty, 1.0);
        
        return (int)((baseScore + timeBonus) * multiplier);
    }

    /// <summary>
    /// Vérifie si une réponse est correcte (avec tolérance aux fautes)
    /// </summary>
    public bool CheckAnswer(string playerAnswer, string correctAnswer)
    {
        if (string.IsNullOrWhiteSpace(playerAnswer))
            return false;

        var normalizedPlayer = NormalizeString(playerAnswer);
        var normalizedCorrect = NormalizeString(correctAnswer);

        // Vérification exacte
        if (normalizedPlayer == normalizedCorrect)
            return true;

        // Vérification avec distance de Levenshtein (tolérance aux fautes de frappe)
        var distance = LevenshteinDistance(normalizedPlayer, normalizedCorrect);
        var maxDistance = Math.Max(1, normalizedCorrect.Length / 5); // 20% de tolérance
        
        return distance <= maxDistance;
    }

    private static string NormalizeString(string input)
    {
        return input
            .ToLowerInvariant()
            .Trim()
            .Replace("-", " ")
            .Replace("'", "")
            .Replace("é", "e")
            .Replace("è", "e")
            .Replace("ê", "e")
            .Replace("à", "a")
            .Replace("â", "a")
            .Replace("ô", "o")
            .Replace("î", "i")
            .Replace("ï", "i")
            .Replace("ù", "u")
            .Replace("û", "u")
            .Replace("ç", "c");
    }

    private static int LevenshteinDistance(string s1, string s2)
    {
        var n = s1.Length;
        var m = s2.Length;
        var d = new int[n + 1, m + 1];

        if (n == 0) return m;
        if (m == 0) return n;

        for (var i = 0; i <= n; i++) d[i, 0] = i;
        for (var j = 0; j <= m; j++) d[0, j] = j;

        for (var i = 1; i <= n; i++)
        {
            for (var j = 1; j <= m; j++)
            {
                var cost = s2[j - 1] == s1[i - 1] ? 0 : 1;
                d[i, j] = Math.Min(
                    Math.Min(d[i - 1, j] + 1, d[i, j - 1] + 1),
                    d[i - 1, j - 1] + cost);
            }
        }

        return d[n, m];
    }
}
