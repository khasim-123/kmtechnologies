namespace KMTech.Api.DTOs;

public record UpdateProfileRequest(string Name, string Phone, string College, string Branch, string Year);
public record SolveProblemRequest(string Code);
