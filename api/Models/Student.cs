namespace KMTech.Api.Models;

public class Student
{
    public string Id       { get; set; } = Guid.NewGuid().ToString();
    public string UserId   { get; set; } = "";
    public string Phone    { get; set; } = "";
    public string College  { get; set; } = "";
    public string Branch   { get; set; } = "";
    public string Year     { get; set; } = "";
    public string Skills   { get; set; } = "[]";

    public User               User            { get; set; } = null!;
    public List<Enrollment>   Enrollments     { get; set; } = [];
    public List<TestAttempt>  TestAttempts    { get; set; } = [];
    public List<SolvedProblem> SolvedProblems { get; set; } = [];
    public Resume?            Resume          { get; set; }
}
