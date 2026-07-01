using SmartStore.InventoryAPI.Models;

namespace SmartStore.InventoryAPI.Services;

public interface IJwtService
{
    string GenerateToken(User user);
    bool ValidateToken(string token);
}
