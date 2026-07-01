using SmartStore.InventoryAPI.DTOs;
using SmartStore.InventoryAPI.Services;

namespace SmartStore.InventoryAPI.Endpoints;

public static class CategoryEndpoints
{
    public static RouteGroupBuilder MapCategoryEndpoints(this RouteGroupBuilder group)
    {
        // Public endpoints
        group.MapGet("/", GetAllCategoriesAsync)
            .WithName("GetAllCategories")
            .WithSummary("Get all categories")
            .WithDescription("Retrieves a list of all product categories with their product counts.")
            .Produces<IEnumerable<CategoryResponse>>(StatusCodes.Status200OK)
            .AllowAnonymous();

        group.MapGet("/{id:int}", GetCategoryByIdAsync)
            .WithName("GetCategoryById")
            .WithSummary("Get category by ID")
            .WithDescription("Retrieves a single category by its ID.")
            .Produces<CategoryResponse>(StatusCodes.Status200OK)
            .Produces(StatusCodes.Status404NotFound)
            .AllowAnonymous();

        // Protected endpoints
        group.MapPost("/", CreateCategoryAsync)
            .WithName("CreateCategory")
            .WithSummary("Create a new category")
            .WithDescription("Creates a new product category. Requires Admin role.")
            .Produces<CategoryResponse>(StatusCodes.Status201Created)
            .Produces<ApiErrorResponse>(StatusCodes.Status400BadRequest)
            .Produces(StatusCodes.Status401Unauthorized)
            .RequireAuthorization("AdminOnly");

        group.MapPut("/{id:int}", UpdateCategoryAsync)
            .WithName("UpdateCategory")
            .WithSummary("Update a category")
            .WithDescription("Updates an existing category. Requires Admin role.")
            .Produces<CategoryResponse>(StatusCodes.Status200OK)
            .Produces<ApiErrorResponse>(StatusCodes.Status400BadRequest)
            .Produces(StatusCodes.Status404NotFound)
            .Produces(StatusCodes.Status401Unauthorized)
            .RequireAuthorization("AdminOnly");

        group.MapDelete("/{id:int}", DeleteCategoryAsync)
            .WithName("DeleteCategory")
            .WithSummary("Delete a category")
            .WithDescription("Deletes a category. Category must be empty (no products). Requires Admin role.")
            .Produces(StatusCodes.Status204NoContent)
            .Produces<ApiErrorResponse>(StatusCodes.Status400BadRequest)
            .Produces(StatusCodes.Status404NotFound)
            .Produces(StatusCodes.Status401Unauthorized)
            .RequireAuthorization("AdminOnly");

        return group;
    }

    private static async Task<IResult> GetAllCategoriesAsync(IInventoryService inventoryService)
    {
        var categories = await inventoryService.GetAllCategoriesAsync();
        return Results.Ok(categories);
    }

    private static async Task<IResult> GetCategoryByIdAsync(
        int id,
        IInventoryService inventoryService)
    {
        var category = await inventoryService.GetCategoryByIdAsync(id);
        
        if (category == null)
        {
            return Results.NotFound(new ApiErrorResponse($"Category with ID {id} not found"));
        }

        return Results.Ok(category);
    }

    private static async Task<IResult> CreateCategoryAsync(
        CreateCategoryRequest request,
        IInventoryService inventoryService)
    {
        try
        {
            var category = await inventoryService.CreateCategoryAsync(request);
            return Results.Created($"/categories/{category.Id}", category);
        }
        catch (InvalidOperationException ex)
        {
            return Results.BadRequest(new ApiErrorResponse(ex.Message));
        }
    }

    private static async Task<IResult> UpdateCategoryAsync(
        int id,
        UpdateCategoryRequest request,
        IInventoryService inventoryService)
    {
        try
        {
            var category = await inventoryService.UpdateCategoryAsync(id, request);
            
            if (category == null)
            {
                return Results.NotFound(new ApiErrorResponse($"Category with ID {id} not found"));
            }

            return Results.Ok(category);
        }
        catch (InvalidOperationException ex)
        {
            return Results.BadRequest(new ApiErrorResponse(ex.Message));
        }
    }

    private static async Task<IResult> DeleteCategoryAsync(
        int id,
        IInventoryService inventoryService)
    {
        try
        {
            var deleted = await inventoryService.DeleteCategoryAsync(id);
            
            if (!deleted)
            {
                return Results.NotFound(new ApiErrorResponse($"Category with ID {id} not found"));
            }

            return Results.NoContent();
        }
        catch (InvalidOperationException ex)
        {
            return Results.BadRequest(new ApiErrorResponse(ex.Message));
        }
    }
}
