namespace KMTech.Api.Models;

public class Enrollment
{
    public string Id         { get; set; } = Guid.NewGuid().ToString();
    public string StudentId  { get; set; } = "";
    public string CourseId   { get; set; } = "";
    public DateTime EnrolledAt { get; set; } = DateTime.UtcNow;

    public Student             Student  { get; set; } = null!;
    public List<LessonProgress> Progress { get; set; } = [];
}
