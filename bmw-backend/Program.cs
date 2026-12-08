//gelöst mithilfe von wenig KI

using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.FileProviders;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
    });
});

var connectionString = Environment.GetEnvironmentVariable("DB_CONNECTION_STRING") 
                       ?? "Server=localhost;Port=3306;Database=bmw;Uid=root;Pwd=;";

builder.Services.AddDbContext<BmwDbContext>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString)));

var app = builder.Build();

app.UseCors("AllowAll");

var defaultFilesOptions = new DefaultFilesOptions();
defaultFilesOptions.DefaultFileNames.Clear();
defaultFilesOptions.DefaultFileNames.Add("hauptseite.html");
app.UseDefaultFiles(defaultFilesOptions);
app.UseStaticFiles();

app.MapGet("/api/meilensteine", async (BmwDbContext db) =>
{
    var meilensteine = await db.Meilensteine.ToListAsync();
    return Results.Ok(meilensteine);
});

app.Run();