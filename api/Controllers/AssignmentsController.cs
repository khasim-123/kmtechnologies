using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using KMTech.Api.Data;
using KMTech.Api.Models;

namespace KMTech.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/assignments")]
public class AssignmentsController(AppDbContext db) : ControllerBase
{
    private string? UserId => User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? User.FindFirst("sub")?.Value;

    private async Task<Student?> GetStudent() =>
        await db.Students.FirstOrDefaultAsync(s => s.UserId == UserId);

    // ── Student endpoints ─────────────────────────────────────────

    [HttpGet("course/{courseId}")]
    public async Task<IActionResult> GetByCourse(string courseId)
    {
        var student = await GetStudent();
        var assignments = await db.CourseAssignments
            .Where(a => a.CourseId == courseId)
            .ToListAsync();

        var submissions = student is null ? [] : await db.AssignmentSubmissions
            .Where(s => s.StudentId == student.Id && assignments.Select(a => a.Id).Contains(s.AssignmentId))
            .ToListAsync();

        return Ok(assignments.Select(a => new {
            a.Id, a.Title, a.Description, a.Type, a.CreatedAt,
            Submission = submissions.FirstOrDefault(s => s.AssignmentId == a.Id) is {} sub
                ? new { sub.Id, sub.Content, sub.GitUrl, sub.Grade, sub.Feedback, sub.SubmittedAt }
                : null,
        }));
    }

    [HttpPost("{assignmentId}/submit")]
    public async Task<IActionResult> Submit(string assignmentId, SubmitAssignmentRequest req)
    {
        var student = await GetStudent();
        if (student is null) return Unauthorized();

        var existing = await db.AssignmentSubmissions
            .FirstOrDefaultAsync(s => s.AssignmentId == assignmentId && s.StudentId == student.Id);

        if (existing is null)
        {
            var sub = new AssignmentSubmission {
                AssignmentId = assignmentId,
                StudentId    = student.Id,
                Content      = req.Content,
                GitUrl       = req.GitUrl,
            };
            db.AssignmentSubmissions.Add(sub);
            await db.SaveChangesAsync();
            return Ok(new { sub.Id, sub.Content, sub.GitUrl, sub.SubmittedAt, Grade = (int?)null });
        }
        else
        {
            existing.Content      = req.Content;
            existing.GitUrl       = req.GitUrl;
            existing.SubmittedAt  = DateTime.UtcNow;
            await db.SaveChangesAsync();
            return Ok(new { existing.Id, existing.Content, existing.GitUrl, existing.SubmittedAt, existing.Grade });
        }
    }

    [HttpGet("my")]
    public async Task<IActionResult> MySubmissions()
    {
        var student = await GetStudent();
        if (student is null) return NotFound();

        var subs = await db.AssignmentSubmissions
            .Include(s => s.Assignment)
            .Where(s => s.StudentId == student.Id)
            .OrderByDescending(s => s.SubmittedAt)
            .Select(s => new { s.Id, s.AssignmentId, s.Assignment.CourseId, s.Assignment.Title,
                               s.Content, s.GitUrl, s.Grade, s.Feedback, s.SubmittedAt })
            .ToListAsync();

        return Ok(subs);
    }

    // ── Trainer endpoints (Faculty / Admin only) ──────────────────

    [Authorize(Roles = "Faculty,Admin,CollegeAdmin")]
    [HttpGet("trainer/course/{courseId}")]
    public async Task<IActionResult> TrainerGetByCourse(string courseId)
    {
        var subs = await db.AssignmentSubmissions
            .Include(s => s.Assignment)
            .Include(s => s.Student).ThenInclude(st => st.User)
            .Where(s => s.Assignment.CourseId == courseId)
            .OrderByDescending(s => s.SubmittedAt)
            .Select(s => new {
                s.Id, s.AssignmentId, s.Assignment.Title,
                s.Content, s.GitUrl, s.Grade, s.Feedback, s.SubmittedAt,
                StudentName  = s.Student.User.Name,
                StudentEmail = s.Student.User.Email,
            })
            .ToListAsync();

        return Ok(subs);
    }

    [Authorize(Roles = "Faculty,Admin,CollegeAdmin")]
    [HttpPut("grade/{submissionId}")]
    public async Task<IActionResult> Grade(string submissionId, GradeRequest req)
    {
        var sub = await db.AssignmentSubmissions.FindAsync(submissionId);
        if (sub is null) return NotFound();

        sub.Grade    = req.Grade;
        sub.Feedback = req.Feedback;
        await db.SaveChangesAsync();
        return Ok(new { sub.Id, sub.Grade, sub.Feedback });
    }

    [Authorize(Roles = "Faculty,Admin,CollegeAdmin")]
    [HttpPost("trainer/create")]
    public async Task<IActionResult> CreateAssignment(CreateAssignmentRequest req)
    {
        var assignment = new CourseAssignment {
            CourseId    = req.CourseId,
            Title       = req.Title,
            Description = req.Description,
            Type        = req.Type,
        };
        db.CourseAssignments.Add(assignment);
        await db.SaveChangesAsync();
        return Ok(new { assignment.Id, assignment.Title, assignment.CourseId });
    }
}

public record SubmitAssignmentRequest(string Content, string? GitUrl);
public record GradeRequest(int Grade, string Feedback);
public record CreateAssignmentRequest(string CourseId, string Title, string Description, string Type);
