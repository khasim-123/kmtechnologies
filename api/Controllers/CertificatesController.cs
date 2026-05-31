using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using KMTech.Api.Data;
using KMTech.Api.Models;

namespace KMTech.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/certificates")]
public class CertificatesController(AppDbContext db) : ControllerBase
{
    private string? UserId => User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? User.FindFirst("sub")?.Value;

    private async Task<Student?> GetStudent() =>
        await db.Students.FirstOrDefaultAsync(s => s.UserId == UserId);

    [HttpPost("generate/{courseId}")]
    public async Task<IActionResult> Generate(string courseId, [FromBody] GenerateCertRequest req)
    {
        var student = await GetStudent();
        if (student is null) return NotFound();

        // Check if already issued
        if (await db.Certificates.AnyAsync(c => c.StudentId == student.Id && c.CourseId == courseId))
        {
            var existing = await db.Certificates.FirstAsync(c => c.StudentId == student.Id && c.CourseId == courseId);
            return Ok(MapCert(existing));
        }

        // Generate a unique certificate number: KMT-YYYY-XXXXXX
        var count  = await db.Certificates.CountAsync() + 1;
        var certNo = $"KMT-{DateTime.UtcNow.Year}-{count:D6}";

        var cert = new Certificate
        {
            StudentId         = student.Id,
            CourseId          = courseId,
            CourseTitle       = req.CourseTitle,
            CertificateNumber = certNo,
        };
        db.Certificates.Add(cert);
        await db.SaveChangesAsync();

        return Ok(MapCert(cert));
    }

    [HttpGet("my")]
    public async Task<IActionResult> MyCertificates()
    {
        var student = await GetStudent();
        if (student is null) return NotFound();

        var certs = await db.Certificates
            .Where(c => c.StudentId == student.Id)
            .OrderByDescending(c => c.IssuedAt)
            .ToListAsync();

        return Ok(certs.Select(MapCert));
    }

    [HttpGet("{certNo}")]
    public async Task<IActionResult> Get(string certNo)
    {
        var cert = await db.Certificates
            .Include(c => c.Student)
            .ThenInclude(s => s.User)
            .FirstOrDefaultAsync(c => c.CertificateNumber == certNo);

        if (cert is null) return NotFound();
        return Ok(new {
            cert.CertificateNumber,
            cert.CourseId,
            cert.CourseTitle,
            cert.IssuedAt,
            StudentName = cert.Student.User.Name,
        });
    }

    private static object MapCert(Certificate c) => new {
        c.Id, c.CourseId, c.CourseTitle, c.CertificateNumber, c.IssuedAt
    };
}

public record GenerateCertRequest(string CourseTitle);
