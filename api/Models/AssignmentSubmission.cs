namespace KMTech.Api.Models;

public class AssignmentSubmission
{
    public string Id           { get; set; } = Guid.NewGuid().ToString();
    public string AssignmentId { get; set; } = "";
    public string StudentId    { get; set; } = "";
    public string Content      { get; set; } = "";
    public string? GitUrl      { get; set; }
    public int?   Grade        { get; set; }
    public string? Feedback    { get; set; }
    public DateTime SubmittedAt { get; set; } = DateTime.UtcNow;

    public CourseAssignment Assignment { get; set; } = null!;
    public Student          Student    { get; set; } = null!;
}
