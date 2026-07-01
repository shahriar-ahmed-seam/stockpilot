using Microsoft.EntityFrameworkCore;
using SmartStore.InventoryAPI.Data;
using SmartStore.InventoryAPI.DTOs;

namespace SmartStore.InventoryAPI.Services;

public class AuthService : IAuthService
{
    private readonly AppDbContext _context;
    private readonly IJwtService _jwtService;
    private readonly ILogger<AuthService> _logger;
    private readonly IConfiguration _configuration;

    public AuthService(
        AppDbContext context, 
        IJwtService jwtService, 
        ILogger<AuthService> logger,
        IConfiguration configuration)
    {
        _context = context;
        _jwtService = jwtService;
        _logger = logger;
        _configuration = configuration;
    }

    public async Task<LoginResponse?> LoginAsync(LoginRequest request)
    {
        var user = await _context.Users
            .FirstOrDefaultAsync(u => u.Username == request.Username && u.IsActive);

        if (user == null)
        {
            _logger.LogWarning("Login attempt failed: User '{Username}' not found or inactive", request.Username);
            return null;
        }

        // Simple password comparison for demo
        // In production, use BCrypt or similar: BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash)
        if (user.PasswordHash != request.Password)
        {
            _logger.LogWarning("Login attempt failed: Invalid password for user '{Username}'", request.Username);
            return null;
        }

        var token = _jwtService.GenerateToken(user);
        var expirationMinutes = int.Parse(_configuration["Jwt:ExpirationMinutes"] ?? "60");

        _logger.LogInformation("User '{Username}' logged in successfully", request.Username);

        return new LoginResponse(
            token,
            user.Username,
            user.Role,
            DateTime.UtcNow.AddMinutes(expirationMinutes)
        );
    }

    public async Task<bool> ValidateUserAsync(string username, string password)
    {
        var user = await _context.Users
            .FirstOrDefaultAsync(u => u.Username == username && u.IsActive);

        if (user == null)
        {
            return false;
        }

        // Simple comparison for demo - use BCrypt in production
        return user.PasswordHash == password;
    }
}
