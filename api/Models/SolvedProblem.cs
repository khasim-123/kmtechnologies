namespace KMTech.Api.Models;

public class SolvedProblem
{
    public string Id        { get; set; } = Guid.NewGuid().ToString();
    public string StudentId { get; set; } = "";
    public string ProblemId { get; set; } = "";
    public string Code      { get; set; } = "";
    public DateTime SolvedAt { get; set; } = DateTime.UtcNow;

    public Student Student { get; set; } = null!;
}
