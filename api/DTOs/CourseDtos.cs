namespace KMTech.Api.DTOs;

public record EnrollResponse(string CourseId, DateTime EnrolledAt);
public record ProgressResponse(string CourseId, List<string> CompletedLessons, int TotalLessons, int CompletedCount);
public record CompleteLessonRequest(string LessonId);
