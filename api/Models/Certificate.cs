namespace KMTech.Api.Models;

public class Certificate
{
    public string Id                { get; set; } = Guid.NewGuid().ToString();
    public string StudentId         { get; set; } = "";
    public string CourseId          { get; set; } = "";
    public string CourseTitle       { get; set; } = "";
    public string CertificateNumber { get; set; } = "";
    public DateTime IssuedAt        { get; set; } = DateTime.UtcNow;

    public Student Student { get; set; } = null!;
}
