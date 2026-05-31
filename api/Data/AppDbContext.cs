using Microsoft.EntityFrameworkCore;
using KMTech.Api.Models;

namespace KMTech.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<User>                 Users               => Set<User>();
    public DbSet<Student>              Students            => Set<Student>();
    public DbSet<Enrollment>           Enrollments         => Set<Enrollment>();
    public DbSet<LessonProgress>       LessonProgress      => Set<LessonProgress>();
    public DbSet<TestAttempt>          TestAttempts        => Set<TestAttempt>();
    public DbSet<SolvedProblem>        SolvedProblems      => Set<SolvedProblem>();
    public DbSet<Resume>               Resumes             => Set<Resume>();
    public DbSet<Certificate>          Certificates        => Set<Certificate>();
    public DbSet<CourseAssignment>     CourseAssignments   => Set<CourseAssignment>();
    public DbSet<AssignmentSubmission> AssignmentSubmissions => Set<AssignmentSubmission>();

    protected override void OnModelCreating(ModelBuilder b)
    {
        b.Entity<User>().HasIndex(u => u.Email).IsUnique();
        b.Entity<Enrollment>().HasIndex(e => new { e.StudentId, e.CourseId }).IsUnique();
        b.Entity<LessonProgress>().HasIndex(lp => new { lp.EnrollmentId, lp.LessonId }).IsUnique();
        b.Entity<SolvedProblem>().HasIndex(sp => new { sp.StudentId, sp.ProblemId }).IsUnique();
        b.Entity<Resume>().HasIndex(r => r.StudentId).IsUnique();
        b.Entity<Certificate>().HasIndex(c => c.CertificateNumber).IsUnique();
        b.Entity<Certificate>().HasIndex(c => new { c.StudentId, c.CourseId }).IsUnique();
    }
}
