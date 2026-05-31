namespace KMTech.Api.Models;

public class Resume
{
    public string Id        { get; set; } = Guid.NewGuid().ToString();
    public string StudentId { get; set; } = "";
    public string Data      { get; set; } = "{}";
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    public Student Student { get; set; } = null!;
}
