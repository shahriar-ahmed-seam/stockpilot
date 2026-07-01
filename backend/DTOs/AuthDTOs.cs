using System.ComponentModel.DataAnnotations;

namespace SmartStore.InventoryAPI.DTOs;

// Login Request
public record LoginRequest(
    [Required(ErrorMessage = "Username is required")]
    [StringLength(50, MinimumLength = 3, ErrorMessage = "Username must be between 3 and 50 characters")]
    string Username,
    
    [Required(ErrorMessage = "Password is required")]
    [StringLength(100, MinimumLength = 6, ErrorMessage = "Password must be at least 6 characters")]
    string Password
);

// Login Response
public record LoginResponse(
    string Token,
    string Username,
    string Role,
    DateTime ExpiresAt
);

// Auth Error Response
public record AuthErrorResponse(
    string Message,
    string? Details = null
);
