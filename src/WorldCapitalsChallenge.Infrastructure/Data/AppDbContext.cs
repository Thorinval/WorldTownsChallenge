using Microsoft.EntityFrameworkCore;
using WorldCapitalsChallenge.Core.Entities;

namespace WorldCapitalsChallenge.Infrastructure.Data;

/// <summary>
/// Contexte de base de données pour l'application
/// </summary>
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Country> Countries => Set<Country>();
    public DbSet<GameSession> GameSessions => Set<GameSession>();
    public DbSet<GameAnswer> GameAnswers => Set<GameAnswer>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Configuration de Country
        modelBuilder.Entity<Country>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.IsoCode).HasMaxLength(2).IsRequired();
            entity.Property(e => e.Name).HasMaxLength(100).IsRequired();
            entity.Property(e => e.NameEn).HasMaxLength(100).IsRequired();
            entity.Property(e => e.Capital).HasMaxLength(100).IsRequired();
            entity.Property(e => e.Continent).HasMaxLength(50).IsRequired();
            entity.HasIndex(e => e.IsoCode).IsUnique();
        });

        // Configuration de GameSession
        modelBuilder.Entity<GameSession>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.PlayerId).HasMaxLength(100);
            entity.Property(e => e.PlayerName).HasMaxLength(50);
            entity.HasMany(e => e.Answers)
                  .WithOne(a => a.GameSession)
                  .HasForeignKey(a => a.GameSessionId)
                  .OnDelete(DeleteBehavior.Cascade);
        });

        // Configuration de GameAnswer
        modelBuilder.Entity<GameAnswer>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.PlayerAnswer).HasMaxLength(100);
            entity.HasOne(e => e.Country)
                  .WithMany()
                  .HasForeignKey(e => e.CountryId)
                  .OnDelete(DeleteBehavior.Restrict);
        });
    }
}
