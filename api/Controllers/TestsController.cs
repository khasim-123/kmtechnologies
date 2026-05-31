using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using System.Text.Json;
using KMTech.Api.Data;
using KMTech.Api.DTOs;
using KMTech.Api.Models;

namespace KMTech.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/tests")]
public class TestsController(AppDbContext db) : ControllerBase
{
    private string? UserId => User.FindFirst(ClaimTypes.NameIdentifier)?.Value
                           ?? User.FindFirst("sub")?.Value;

    private async Task<Student?> GetStudent() =>
        await db.Students.FirstOrDefaultAsync(s => s.UserId == UserId);

    [HttpPost("submit")]
    public async Task<IActionResult> Submit(SubmitTestRequest req)
    {
        var student = await GetStudent();
        if (student is null) return NotFound();

        // Score is computed by the frontend (it has the questions) and sent; we trust and store it.
        // In production, move question/answer data to DB and compute server-side.
        var attempt = new TestAttempt
        {
            StudentId = student.Id,
            TestId    = req.TestId,
            Score     = req.Answers.GetValueOrDefault("_score"),
            Total     = req.Answers.GetValueOrDefault("_total"),
            Answers   = JsonSerializer.Serialize(req.Answers),
        };
        db.TestAttempts.Add(attempt);
        await db.SaveChangesAsync();

        var pct = attempt.Total > 0 ? (int)Math.Round((double)attempt.Score / attempt.Total * 100) : 0;
        return Ok(new TestResultResponse(attempt.TestId, attempt.Score, attempt.Total, pct, attempt.CreatedAt, req.Answers));
    }

    [HttpGet("history")]
    public async Task<IActionResult> History()
    {
        var student = await GetStudent();
        if (student is null) return NotFound();

        var history = await db.TestAttempts
            .Where(a => a.StudentId == student.Id)
            .OrderByDescending(a => a.CreatedAt)
            .Select(a => new { a.TestId, a.Score, a.Total, a.CreatedAt })
            .ToListAsync();

        return Ok(history);
    }
}
