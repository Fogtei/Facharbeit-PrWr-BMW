using Microsoft.EntityFrameworkCore;

public class BmwDbContext : DbContext
{
    public BmwDbContext(DbContextOptions<BmwDbContext> options) : base(options) { }

    public DbSet<Meilenstein> Meilensteine => Set<Meilenstein>();
}