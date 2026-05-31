namespace KMTech.Api.Models;

public class CourseAssignment
{
    public string Id          { get; set; } = Guid.NewGuid().ToString();
    public string CourseId    { get; set; } = "";
    public string Title       { get; set; } = "";
    public string Description { get; set; } = "";
    public string Type        { get; set; } = "project"; // project | practical | research
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public List<AssignmentSubmission> Submissions { get; set; } = [];
}
