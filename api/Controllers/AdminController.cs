using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using KMTech.Api.Data;
using KMTech.Api.Models;

namespace KMTech.Api.Controllers;

[Authorize(Roles = "Admin")]
[ApiController]
[Route("api/admin")]
public class AdminController(AppDbContext db) : ControllerBase
{
    [HttpGet("users")]
    public async Task<IActionResult> ListUsers()
    {
        var users = await db.Users
            .Include(u => u.Student)
            .OrderBy(u => u.Role)
            .ThenBy(u => u.Name)
            .Select(u => new {
                u.Id, u.Name, u.Email, Role = u.Role.ToString(), u.CreatedAt,
                u.Student!.College, u.Student.Branch,
            })
            .ToListAsync();

        return Ok(users);
    }

    [HttpPut("users/{userId}/role")]
    public async Task<IActionResult> UpdateRole(string userId, UpdateRoleRequest req)
    {
        var user = await db.Users.FindAsync(userId);
        if (user is null) return NotFound(new { message = "User not found." });

        if (!Enum.TryParse<UserRole>(req.Role, true, out var newRole))
            return BadRequest(new { message = "Invalid role. Use: Student, Faculty, CollegeAdmin, Admin" });

        user.Role = newRole;
        await db.SaveChangesAsync();
        return Ok(new { user.Id, user.Name, user.Email, Role = user.Role.ToString() });
    }

    [HttpDelete("users/{userId}")]
    public async Task<IActionResult> DeleteUser(string userId)
    {
        var user = await db.Users.FindAsync(userId);
        if (user is null) return NotFound();
        db.Users.Remove(user);
        await db.SaveChangesAsync();
        return Ok(new { deleted = true });
    }

    [HttpGet("stats")]
    public async Task<IActionResult> Stats()
    {
        var byRole = await db.Users
            .GroupBy(u => u.Role)
            .Select(g => new { Role = g.Key.ToString(), Count = g.Count() })
            .ToListAsync();

        return Ok(new {
            totalUsers       = await db.Users.CountAsync(),
            totalStudents    = await db.Users.CountAsync(u => u.Role == UserRole.Student),
            totalFaculty     = await db.Users.CountAsync(u => u.Role == UserRole.Faculty),
            totalAdmins      = await db.Users.CountAsync(u => u.Role == UserRole.Admin),
            totalEnrollments = await db.Enrollments.CountAsync(),
            totalCerts       = await db.Certificates.CountAsync(),
            byRole,
        });
    }
}

public record UpdateRoleRequest(string Role);
