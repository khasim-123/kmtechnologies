namespace KMTech.Api.Models;

public class LessonProgress
{
    public string Id           { get; set; } = Guid.NewGuid().ToString();
    public string EnrollmentId { get; set; } = "";
    public string LessonId     { get; set; } = "";
    public DateTime CompletedAt { get; set; } = DateTime.UtcNow;

    public Enrollment Enrollment { get; set; } = null!;
}
