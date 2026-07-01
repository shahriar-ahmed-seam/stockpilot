using SmartStore.InventoryAPI.DTOs;

namespace SmartStore.InventoryAPI.Services;

public interface IAuthService
{
    Task<LoginResponse?> LoginAsync(LoginRequest request);
    Task<bool> ValidateUserAsync(string username, string password);
}
