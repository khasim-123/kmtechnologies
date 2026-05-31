namespace KMTech.Api.Models;

public enum UserRole { Student, Admin, Faculty, CollegeAdmin }

public class User
{
    public string Id       { get; set; } = Guid.NewGuid().ToString();
    public string Email    { get; set; } = "";
    public string Password { get; set; } = "";
    public string Name     { get; set; } = "";
    public UserRole Role   { get; set; } = UserRole.Student;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public Student? Student { get; set; }
}
