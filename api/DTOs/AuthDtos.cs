namespace KMTech.Api.DTOs;

public record RegisterRequest(string Name, string Email, string Password);
public record LoginRequest(string Email, string Password);
public record AuthResponse(string Token, string Id, string Name, string Email, string Role);
public record MeResponse(string Id, string Name, string Email, string Role,
    string? Phone, string? College, string? Branch, string? Year);
