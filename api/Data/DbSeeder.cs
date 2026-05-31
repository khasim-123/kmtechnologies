using Microsoft.EntityFrameworkCore;
using KMTech.Api.Models;

namespace KMTech.Api.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(IServiceProvider services)
    {
        var db = services.GetRequiredService<AppDbContext>();

        // Seed default Admin account if none exists
        if (!await db.Users.AnyAsync(u => u.Role == UserRole.Admin))
        {
            var admin = new User
            {
                Email    = "admin@kmtech.com",
                Password = BCrypt.Net.BCrypt.HashPassword("Admin@KMTech2026"),
                Name     = "KM Admin",
                Role     = UserRole.Admin,
            };
            db.Users.Add(admin);
            db.Students.Add(new Student { UserId = admin.Id });
        }

        // Seed default Trainer (Faculty) account if none exists
        if (!await db.Users.AnyAsync(u => u.Role == UserRole.Faculty))
        {
            var trainer = new User
            {
                Email    = "trainer@kmtech.com",
                Password = BCrypt.Net.BCrypt.HashPassword("Trainer@KMTech2026"),
                Name     = "Khasim Meeravali",
                Role     = UserRole.Faculty,
            };
            db.Users.Add(trainer);
            db.Students.Add(new Student { UserId = trainer.Id });
        }

        await db.SaveChangesAsync();
    }
}
