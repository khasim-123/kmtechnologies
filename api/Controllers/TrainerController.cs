using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using KMTech.Api.Data;

namespace KMTech.Api.Controllers;

[Authorize(Roles = "Faculty,Admin,CollegeAdmin")]
[ApiController]
[Route("api/trainer")]
public class TrainerController(AppDbContext db) : ControllerBase
{
    [HttpGet("dashboard")]
    public async Task<IActionResult> Dashboard()
    {
        var totalStudents   = await db.Students.CountAsync();
        var totalEnrollments = await db.Enrollments.CountAsync();
        var totalLessons    = await db.LessonProgress.CountAsync();
        var totalTests      = await db.TestAttempts.CountAsync();
        var totalCerts      = await db.Certificates.CountAsync();
        var pendingGrades   = await db.AssignmentSubmissions.CountAsync(s => s.Grade == null);

        var avgScore = await db.TestAttempts
            .Where(a => a.Total > 0)
            .Select(a => new { a.Score, a.Total })
            .ToListAsync();

        double avg = avgScore.Count > 0
            ? Math.Round(avgScore.Average(a => (double)a.Score / a.Total * 100), 1)
            : 0;

        // Enrollments per course
        var perCourse = await db.Enrollments
            .GroupBy(e => e.CourseId)
            .Select(g => new { CourseId = g.Key, Count = g.Count() })
            .OrderByDescending(x => x.Count)
            .Take(10)
            .ToListAsync();

        // Recent test attempts
        var recentTests = await db.TestAttempts
            .Include(a => a.Student).ThenInclude(s => s.User)
            .OrderByDescending(a => a.CreatedAt)
            .Take(10)
            .Select(a => new {
                a.TestId, a.Score, a.Total, a.CreatedAt,
                StudentName = a.Student.User.Name,
            })
            .ToListAsync();

        return Ok(new {
            totalStudents, totalEnrollments, totalLessons, totalTests, totalCerts,
            pendingGrades, avgScore = avg, perCourse, recentTests,
        });
    }

    [HttpGet("students")]
    public async Task<IActionResult> Students()
    {
        var students = await db.Students
            .Include(s => s.User)
            .Include(s => s.Enrollments)
            .Include(s => s.TestAttempts)
            .Include(s => s.SolvedProblems)
            .Select(s => new {
                s.Id, Name = s.User.Name, Email = s.User.Email,
                s.College, s.Branch, s.Year,
                JoinedAt  = s.User.CreatedAt,
                Enrolled  = s.Enrollments.Count,
                Tests     = s.TestAttempts.Count,
                Solved    = s.SolvedProblems.Count,
            })
            .OrderByDescending(s => s.JoinedAt)
            .ToListAsync();

        return Ok(students);
    }

    [HttpGet("students/{studentId}/progress")]
    public async Task<IActionResult> StudentProgress(string studentId)
    {
        var student = await db.Students
            .Include(s => s.User)
            .Include(s => s.Enrollments).ThenInclude(e => e.Progress)
            .Include(s => s.TestAttempts)
            .Include(s => s.SolvedProblems)
            .Include(s => s.Resume)
            .FirstOrDefaultAsync(s => s.Id == studentId);

        if (student is null) return NotFound();

        var certs = await db.Certificates.Where(c => c.StudentId == studentId).ToListAsync();

        return Ok(new {
            Name     = student.User.Name,
            Email    = student.User.Email,
            student.College, student.Branch, student.Year,
            Enrollments = student.Enrollments.Select(e => new {
                e.CourseId, e.EnrolledAt,
                LessonsCompleted = e.Progress.Count,
            }),
            Tests = student.TestAttempts.Select(a => new {
                a.TestId, a.Score, a.Total, a.CreatedAt,
                Pct = a.Total > 0 ? (int)Math.Round((double)a.Score / a.Total * 100) : 0,
            }),
            SolvedProblems = student.SolvedProblems.Count,
            Certificates = certs.Select(c => new { c.CourseTitle, c.CertificateNumber, c.IssuedAt }),
        });
    }

    [HttpGet("certificates")]
    public async Task<IActionResult> AllCertificates()
    {
        var certs = await db.Certificates
            .Include(c => c.Student).ThenInclude(s => s.User)
            .OrderByDescending(c => c.IssuedAt)
            .Select(c => new {
                c.CertificateNumber, c.CourseTitle, c.IssuedAt,
                StudentName = c.Student.User.Name,
                StudentEmail = c.Student.User.Email,
            })
            .ToListAsync();

        return Ok(certs);
    }
}
