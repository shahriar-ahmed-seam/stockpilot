using Microsoft.AspNetCore.Mvc;
using SmartStore.InventoryAPI.DTOs;
using SmartStore.InventoryAPI.Services;

namespace SmartStore.InventoryAPI.Endpoints;

public static class InventoryEndpoints
{
    public static RouteGroupBuilder MapInventoryEndpoints(this RouteGroupBuilder group)
    {
        // Public endpoints (read-only)
        group.MapGet("/", GetAllProductsAsync)
            .WithName("GetAllProducts")
            .WithSummary("Get all products (paginated)")
            .WithDescription("Retrieves a paginated list of all products. Supports filtering by search term and category.")
            .Produces<PaginatedResponse<ProductResponse>>(StatusCodes.Status200OK)
            .AllowAnonymous();

        group.MapGet("/{id:int}", GetProductByIdAsync)
            .WithName("GetProductById")
            .WithSummary("Get product by ID")
            .WithDescription("Retrieves a single product by its ID.")
            .Produces<ProductResponse>(StatusCodes.Status200OK)
            .Produces(StatusCodes.Status404NotFound)
            .AllowAnonymous();

        group.MapGet("/low-stock", GetLowStockProductsAsync)
            .WithName("GetLowStockProducts")
            .WithSummary("Get low stock products")
            .WithDescription("Retrieves all products with stock quantity below the specified threshold (default: 5). Useful for inventory alerts.")
            .Produces<IEnumerable<ProductResponse>>(StatusCodes.Status200OK)
            .AllowAnonymous();

        // Protected endpoints (require authentication)
        group.MapPost("/", CreateProductAsync)
            .WithName("CreateProduct")
            .WithSummary("Create a new product")
            .WithDescription("Creates a new product in the inventory. Requires Admin or Staff role.")
            .Produces<ProductResponse>(StatusCodes.Status201Created)
            .Produces<ApiErrorResponse>(StatusCodes.Status400BadRequest)
            .Produces(StatusCodes.Status401Unauthorized)
            .RequireAuthorization();

        group.MapPut("/{id:int}", UpdateProductAsync)
            .WithName("UpdateProduct")
            .WithSummary("Update an existing product")
            .WithDescription("Updates an existing product's details. Only provided fields will be updated. Requires Admin or Staff role.")
            .Produces<ProductResponse>(StatusCodes.Status200OK)
            .Produces<ApiErrorResponse>(StatusCodes.Status400BadRequest)
            .Produces(StatusCodes.Status404NotFound)
            .Produces(StatusCodes.Status401Unauthorized)
            .RequireAuthorization();

        group.MapDelete("/{id:int}", DeleteProductAsync)
            .WithName("DeleteProduct")
            .WithSummary("Delete a product")
            .WithDescription("Permanently removes a product from the inventory. Requires Admin role.")
            .Produces(StatusCodes.Status204NoContent)
            .Produces(StatusCodes.Status404NotFound)
            .Produces(StatusCodes.Status401Unauthorized)
            .Produces(StatusCodes.Status403Forbidden)
            .RequireAuthorization("AdminOnly");

        group.MapPost("/{id:int}/adjust-stock", AdjustStockAsync)
            .WithName("AdjustStock")
            .WithSummary("Adjust product stock")
            .WithDescription("Adjusts the stock quantity of a product. Use positive values to add stock, negative to remove. Requires Admin or Staff role.")
            .Produces<ProductResponse>(StatusCodes.Status200OK)
            .Produces<ApiErrorResponse>(StatusCodes.Status400BadRequest)
            .Produces(StatusCodes.Status404NotFound)
            .Produces(StatusCodes.Status401Unauthorized)
            .RequireAuthorization();

        return group;
    }

    private static async Task<IResult> GetAllProductsAsync(
        IInventoryService inventoryService,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 10,
        [FromQuery] string? search = null,
        [FromQuery] int? categoryId = null)
    {
        if (page < 1) page = 1;
        if (pageSize < 1) pageSize = 10;
        if (pageSize > 100) pageSize = 100;

        var result = await inventoryService.GetAllProductsAsync(page, pageSize, search, categoryId);
        return Results.Ok(result);
    }

    private static async Task<IResult> GetProductByIdAsync(
        int id,
        IInventoryService inventoryService)
    {
        var product = await inventoryService.GetProductByIdAsync(id);
        
        if (product == null)
        {
            return Results.NotFound(new ApiErrorResponse($"Product with ID {id} not found"));
        }

        return Results.Ok(product);
    }

    private static async Task<IResult> GetLowStockProductsAsync(
        IInventoryService inventoryService,
        [FromQuery] int threshold = 5)
    {
        if (threshold < 0) threshold = 5;

        var products = await inventoryService.GetLowStockProductsAsync(threshold);
        return Results.Ok(products);
    }

    private static async Task<IResult> CreateProductAsync(
        CreateProductRequest request,
        IInventoryService inventoryService)
    {
        try
        {
            var product = await inventoryService.CreateProductAsync(request);
            return Results.Created($"/inventory/{product.Id}", product);
        }
        catch (InvalidOperationException ex)
        {
            return Results.BadRequest(new ApiErrorResponse(ex.Message));
        }
    }

    private static async Task<IResult> UpdateProductAsync(
        int id,
        UpdateProductRequest request,
        IInventoryService inventoryService)
    {
        try
        {
            var product = await inventoryService.UpdateProductAsync(id, request);
            
            if (product == null)
            {
                return Results.NotFound(new ApiErrorResponse($"Product with ID {id} not found"));
            }

            return Results.Ok(product);
        }
        catch (InvalidOperationException ex)
        {
            return Results.BadRequest(new ApiErrorResponse(ex.Message));
        }
    }

    private static async Task<IResult> DeleteProductAsync(
        int id,
        IInventoryService inventoryService)
    {
        var deleted = await inventoryService.DeleteProductAsync(id);
        
        if (!deleted)
        {
            return Results.NotFound(new ApiErrorResponse($"Product with ID {id} not found"));
        }

        return Results.NoContent();
    }

    private static async Task<IResult> AdjustStockAsync(
        int id,
        StockAdjustmentRequest request,
        IInventoryService inventoryService)
    {
        try
        {
            var product = await inventoryService.AdjustStockAsync(id, request);
            
            if (product == null)
            {
                return Results.NotFound(new ApiErrorResponse($"Product with ID {id} not found"));
            }

            return Results.Ok(product);
        }
        catch (InvalidOperationException ex)
        {
            return Results.BadRequest(new ApiErrorResponse(ex.Message));
        }
    }
}
