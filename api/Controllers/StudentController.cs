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
[Route("api/student")]
public class StudentController(AppDbContext db) : ControllerBase
{
    private string? UserId => User.FindFirst(ClaimTypes.NameIdentifier)?.Value
                           ?? User.FindFirst("sub")?.Value;

    private async Task<(User? user, Student? student)> GetUserAndStudent()
    {
        var user    = await db.Users.Include(u => u.Student).FirstOrDefaultAsync(u => u.Id == UserId);
        return (user, user?.Student);
    }

    [HttpGet("profile")]
    public async Task<IActionResult> GetProfile()
    {
        var (user, student) = await GetUserAndStudent();
        if (user is null || student is null) return NotFound();
        return Ok(new { user.Id, user.Name, user.Email, student.Phone, student.College, student.Branch, student.Year, student.Skills });
    }

    [HttpPut("profile")]
    public async Task<IActionResult> UpdateProfile(UpdateProfileRequest req)
    {
        var (user, student) = await GetUserAndStudent();
        if (user is null || student is null) return NotFound();

        user.Name       = req.Name.Trim();
        student.Phone   = req.Phone;
        student.College = req.College;
        student.Branch  = req.Branch;
        student.Year    = req.Year;
        await db.SaveChangesAsync();
        return Ok(new { user.Id, user.Name, user.Email, student.Phone, student.College, student.Branch, student.Year });
    }

    [HttpGet("resume")]
    public async Task<IActionResult> GetResume()
    {
        var (_, student) = await GetUserAndStudent();
        if (student is null) return NotFound();

        var resume = await db.Resumes.FirstOrDefaultAsync(r => r.StudentId == student.Id);
        return Ok(new { data = resume?.Data ?? "{}" });
    }

    [HttpPut("resume")]
    public async Task<IActionResult> SaveResume([FromBody] JsonElement body)
    {
        var (_, student) = await GetUserAndStudent();
        if (student is null) return NotFound();

        var resume = await db.Resumes.FirstOrDefaultAsync(r => r.StudentId == student.Id);
        var json   = body.GetRawText();

        if (resume is null)
        {
            resume = new Resume { StudentId = student.Id, Data = json };
            db.Resumes.Add(resume);
        }
        else
        {
            resume.Data      = json;
            resume.UpdatedAt = DateTime.UtcNow;
        }

        await db.SaveChangesAsync();
        return Ok(new { saved = true });
    }

    [HttpGet("solved")]
    public async Task<IActionResult> GetSolved()
    {
        var (_, student) = await GetUserAndStudent();
        if (student is null) return NotFound();

        var solved = await db.SolvedProblems
            .Where(s => s.StudentId == student.Id)
            .Select(s => new { s.ProblemId, s.Code, s.SolvedAt })
            .ToListAsync();

        return Ok(solved);
    }

    [HttpPost("solve/{problemId}")]
    public async Task<IActionResult> SolveProblem(string problemId, SolveProblemRequest req)
    {
        var (_, student) = await GetUserAndStudent();
        if (student is null) return NotFound();

        var existing = await db.SolvedProblems.FirstOrDefaultAsync(s => s.StudentId == student.Id && s.ProblemId == problemId);
        if (existing is null)
        {
            db.SolvedProblems.Add(new SolvedProblem { StudentId = student.Id, ProblemId = problemId, Code = req.Code });
            await db.SaveChangesAsync();
        }
        else
        {
            existing.Code = req.Code;
            await db.SaveChangesAsync();
        }

        return Ok(new { problemId, solved = true });
    }

    [HttpGet("stats")]
    public async Task<IActionResult> GetStats()
    {
        var (_, student) = await GetUserAndStudent();
        if (student is null) return NotFound();

        var enrolled  = await db.Enrollments.CountAsync(e => e.StudentId == student.Id);
        var tests     = await db.TestAttempts.CountAsync(a => a.StudentId == student.Id);
        var problems  = await db.SolvedProblems.CountAsync(s => s.StudentId == student.Id);

        // Count lessons via sub-select (avoids navigation property translation issue)
        var enrollmentIds = await db.Enrollments
            .Where(e => e.StudentId == student.Id)
            .Select(e => e.Id)
            .ToListAsync();
        var lessons = await db.LessonProgress.CountAsync(lp => enrollmentIds.Contains(lp.EnrollmentId));

        var attempts = await db.TestAttempts
            .Where(a => a.StudentId == student.Id && a.Total > 0)
            .Select(a => new { a.Score, a.Total })
            .ToListAsync();
        double avgRaw = attempts.Count > 0 ? attempts.Average(a => (double)a.Score / a.Total * 100) : 0.0;
        var avgScore  = (int)Math.Round(avgRaw, 0, MidpointRounding.AwayFromZero);

        return Ok(new { enrolled, lessonsCompleted = lessons, testsTaken = tests, problemsSolved = problems, avgScore });
    }
}
