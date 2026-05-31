namespace KMTech.Api.DTOs;

public record SubmitTestRequest(string TestId, Dictionary<string, int> Answers);
public record TestResultResponse(string TestId, int Score, int Total, int Percentage, DateTime Date, Dictionary<string, int> Answers);
