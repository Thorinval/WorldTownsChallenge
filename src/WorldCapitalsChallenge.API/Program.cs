using Microsoft.EntityFrameworkCore;
using WorldCapitalsChallenge.Core.Interfaces;
using WorldCapitalsChallenge.Core.Services;
using WorldCapitalsChallenge.Infrastructure.Data;
using WorldCapitalsChallenge.Infrastructure.Repositories;
using WorldCapitalsChallenge.Infrastructure.Seed;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new() 
    { 
        Title = "World Capitals Challenge API", 
        Version = "v1",
        Description = "API pour le jeu des capitales du monde"
    });
});

// Configuration de la base de données SQLite
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection") 
                      ?? "Data Source=worldcapitals.db"));

// Injection des repositories
builder.Services.AddScoped<ICountryRepository, CountryRepository>();
builder.Services.AddScoped<IGameSessionRepository, GameSessionRepository>();

// Injection du service de seed
builder.Services.AddScoped<DatabaseSeeder>();

// Injection des services
builder.Services.AddSingleton<ScoringService>();
builder.Services.AddSingleton(new ScoringConfig());

// Configuration CORS pour Angular
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.WithOrigins("http://localhost:4200", "http://localhost:4300")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
else
{
    app.UseHttpsRedirection();
}
app.UseCors("AllowAngular");
app.UseAuthorization();
app.MapControllers();

// Redirection de la racine vers Swagger
app.MapGet("/", () => Results.Redirect("/swagger/index.html"));

// Créer la base de données et appliquer le seed au démarrage
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
    
    var seeder = scope.ServiceProvider.GetRequiredService<DatabaseSeeder>();
    await seeder.SeedAsync();
}

app.Run();
