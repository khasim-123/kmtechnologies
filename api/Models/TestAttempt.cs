namespace KMTech.Api.Models;

public class TestAttempt
{
    public string Id        { get; set; } = Guid.NewGuid().ToString();
    public string StudentId { get; set; } = "";
    public string TestId    { get; set; } = "";
    public int Score        { get; set; }
    public int Total        { get; set; }
    public string Answers   { get; set; } = "{}";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public Student Student { get; set; } = null!;
}
