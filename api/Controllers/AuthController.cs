using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using KMTech.Api.Data;
using KMTech.Api.DTOs;
using KMTech.Api.Models;
using KMTech.Api.Services;

namespace KMTech.Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(AppDbContext db, TokenService tokens) : ControllerBase
{
    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterRequest req)
    {
        if (await db.Users.AnyAsync(u => u.Email == req.Email.ToLower()))
            return Conflict(new { message = "Email already registered." });

        var user = new User
        {
            Email    = req.Email.ToLower().Trim(),
            Password = BCrypt.Net.BCrypt.HashPassword(req.Password),
            Name     = req.Name.Trim(),
        };
        db.Users.Add(user);

        var student = new Student { UserId = user.Id };
        db.Students.Add(student);

        await db.SaveChangesAsync();
        return Ok(new AuthResponse(tokens.Generate(user), user.Id, user.Name, user.Email, user.Role.ToString()));
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest req)
    {
        var user = await db.Users.FirstOrDefaultAsync(u => u.Email == req.Email.ToLower());
        if (user is null || !BCrypt.Net.BCrypt.Verify(req.Password, user.Password))
            return Unauthorized(new { message = "Invalid email or password." });

        return Ok(new AuthResponse(tokens.Generate(user), user.Id, user.Name, user.Email, user.Role.ToString()));
    }

    [Authorize]
    [HttpGet("me")]
    public async Task<IActionResult> Me()
    {
        var userId  = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value
                   ?? User.FindFirst("sub")?.Value;
        var user    = await db.Users.Include(u => u.Student).FirstOrDefaultAsync(u => u.Id == userId);
        if (user is null) return NotFound();

        return Ok(new MeResponse(user.Id, user.Name, user.Email, user.Role.ToString(),
            user.Student?.Phone, user.Student?.College, user.Student?.Branch, user.Student?.Year));
    }
}
