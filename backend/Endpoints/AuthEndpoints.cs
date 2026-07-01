using SmartStore.InventoryAPI.DTOs;
using SmartStore.InventoryAPI.Services;

namespace SmartStore.InventoryAPI.Endpoints;

public static class AuthEndpoints
{
    public static RouteGroupBuilder MapAuthEndpoints(this RouteGroupBuilder group)
    {
        group.MapPost("/login", LoginAsync)
            .WithName("Login")
            .WithSummary("Authenticate user and get JWT token")
            .WithDescription("Authenticates a user with username and password and returns a JWT token for accessing protected endpoints.\n\n**Demo Credentials:**\n- Admin: username=`admin`, password=`Admin@123`\n- Staff: username=`staff`, password=`Staff@123`")
            .Produces<LoginResponse>(StatusCodes.Status200OK)
            .Produces<AuthErrorResponse>(StatusCodes.Status401Unauthorized)
            .Produces<ApiErrorResponse>(StatusCodes.Status400BadRequest)
            .AllowAnonymous();

        return group;
    }

    private static async Task<IResult> LoginAsync(
        LoginRequest request,
        IAuthService authService)
    {
        try
        {
            var response = await authService.LoginAsync(request);

            if (response == null)
            {
                return Results.Unauthorized();
            }

            return Results.Ok(response);
        }
        catch (Exception ex)
        {
            return Results.Problem(
                title: "Authentication Error",
                detail: ex.Message,
                statusCode: StatusCodes.Status500InternalServerError
            );
        }
    }
}
