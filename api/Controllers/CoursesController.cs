using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using KMTech.Api.Data;
using KMTech.Api.DTOs;
using KMTech.Api.Models;

namespace KMTech.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/courses")]
public class CoursesController(AppDbContext db) : ControllerBase
{
    private string? UserId => User.FindFirst(ClaimTypes.NameIdentifier)?.Value
                           ?? User.FindFirst("sub")?.Value;

    private async Task<Student?> GetStudent() =>
        await db.Students.FirstOrDefaultAsync(s => s.UserId == UserId);

    [HttpGet("enrolled")]
    public async Task<IActionResult> GetEnrolled()
    {
        var student = await GetStudent();
        if (student is null) return NotFound();

        var courseIds = await db.Enrollments
            .Where(e => e.StudentId == student.Id)
            .Select(e => e.CourseId)
            .ToListAsync();

        return Ok(courseIds);
    }

    [HttpPost("{courseId}/enroll")]
    public async Task<IActionResult> Enroll(string courseId)
    {
        var student = await GetStudent();
        if (student is null) return NotFound();

        if (await db.Enrollments.AnyAsync(e => e.StudentId == student.Id && e.CourseId == courseId))
            return Conflict(new { message = "Already enrolled." });

        var enrollment = new Enrollment { StudentId = student.Id, CourseId = courseId };
        db.Enrollments.Add(enrollment);
        await db.SaveChangesAsync();

        return Ok(new EnrollResponse(courseId, enrollment.EnrolledAt));
    }

    [HttpGet("{courseId}/progress")]
    public async Task<IActionResult> GetProgress(string courseId, [FromQuery] int totalLessons)
    {
        var student = await GetStudent();
        if (student is null) return NotFound();

        var enrollment = await db.Enrollments
            .Include(e => e.Progress)
            .FirstOrDefaultAsync(e => e.StudentId == student.Id && e.CourseId == courseId);

        if (enrollment is null) return Ok(new ProgressResponse(courseId, [], totalLessons, 0));

        var completed = enrollment.Progress.Select(p => p.LessonId).ToList();
        return Ok(new ProgressResponse(courseId, completed, totalLessons, completed.Count));
    }

    [HttpPost("{courseId}/lessons/{lessonId}/complete")]
    public async Task<IActionResult> CompleteLesson(string courseId, string lessonId)
    {
        var student = await GetStudent();
        if (student is null) return NotFound();

        var enrollment = await db.Enrollments
            .Include(e => e.Progress)
            .FirstOrDefaultAsync(e => e.StudentId == student.Id && e.CourseId == courseId);

        if (enrollment is null) return BadRequest(new { message = "Not enrolled in this course." });

        if (!enrollment.Progress.Any(p => p.LessonId == lessonId))
        {
            enrollment.Progress.Add(new LessonProgress { EnrollmentId = enrollment.Id, LessonId = lessonId });
            await db.SaveChangesAsync();
        }

        return Ok(new { lessonId, completed = true });
    }
}
