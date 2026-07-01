using Microsoft.EntityFrameworkCore;
using SmartStore.InventoryAPI.Data;
using SmartStore.InventoryAPI.DTOs;
using SmartStore.InventoryAPI.Models;

namespace SmartStore.InventoryAPI.Services;

public class InventoryService : IInventoryService
{
    private readonly AppDbContext _context;
    private readonly ILogger<InventoryService> _logger;

    public InventoryService(AppDbContext context, ILogger<InventoryService> logger)
    {
        _context = context;
        _logger = logger;
    }

    #region Product Operations

    public async Task<PaginatedResponse<ProductResponse>> GetAllProductsAsync(
        int page = 1, 
        int pageSize = 10, 
        string? searchTerm = null, 
        int? categoryId = null)
    {
        var query = _context.Products
            .Include(p => p.Category)
            .AsQueryable();

        // Apply search filter
        if (!string.IsNullOrWhiteSpace(searchTerm))
        {
            searchTerm = searchTerm.ToLower();
            query = query.Where(p => 
                p.Name.ToLower().Contains(searchTerm) || 
                p.SKU.ToLower().Contains(searchTerm) ||
                (p.Description != null && p.Description.ToLower().Contains(searchTerm)));
        }

        // Apply category filter
        if (categoryId.HasValue)
        {
            query = query.Where(p => p.CategoryId == categoryId.Value);
        }

        var totalCount = await query.CountAsync();
        var totalPages = (int)Math.Ceiling((double)totalCount / pageSize);

        var products = await query
            .OrderBy(p => p.Name)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(p => MapToProductResponse(p))
            .ToListAsync();

        return new PaginatedResponse<ProductResponse>(
            products, 
            totalCount, 
            page, 
            pageSize, 
            totalPages
        );
    }

    public async Task<ProductResponse?> GetProductByIdAsync(int id)
    {
        var product = await _context.Products
            .Include(p => p.Category)
            .FirstOrDefaultAsync(p => p.Id == id);

        return product == null ? null : MapToProductResponse(product);
    }

    public async Task<IEnumerable<ProductResponse>> GetLowStockProductsAsync(int threshold = 5)
    {
        _logger.LogInformation("Fetching low stock products with threshold: {Threshold}", threshold);

        var lowStockProducts = await _context.Products
            .Include(p => p.Category)
            .Where(p => p.StockQuantity < threshold)
            .OrderBy(p => p.StockQuantity)
            .Select(p => MapToProductResponse(p))
            .ToListAsync();

        _logger.LogInformation("Found {Count} low stock products", lowStockProducts.Count);

        return lowStockProducts;
    }

    public async Task<ProductResponse> CreateProductAsync(CreateProductRequest request)
    {
        // Check if SKU already exists
        var existingSku = await _context.Products.AnyAsync(p => p.SKU == request.SKU);
        if (existingSku)
        {
            throw new InvalidOperationException($"A product with SKU '{request.SKU}' already exists.");
        }

        // Verify category exists
        var categoryExists = await _context.Categories.AnyAsync(c => c.Id == request.CategoryId);
        if (!categoryExists)
        {
            throw new InvalidOperationException($"Category with ID {request.CategoryId} does not exist.");
        }

        var product = new Product
        {
            Name = request.Name,
            Description = request.Description,
            SKU = request.SKU,
            Price = request.Price,
            StockQuantity = request.StockQuantity,
            CategoryId = request.CategoryId,
            CreatedAt = DateTime.UtcNow
        };

        _context.Products.Add(product);
        await _context.SaveChangesAsync();

        _logger.LogInformation("Created new product: {ProductName} (ID: {ProductId})", product.Name, product.Id);

        // Reload with category
        await _context.Entry(product).Reference(p => p.Category).LoadAsync();

        return MapToProductResponse(product);
    }

    public async Task<ProductResponse?> UpdateProductAsync(int id, UpdateProductRequest request)
    {
        var product = await _context.Products
            .Include(p => p.Category)
            .FirstOrDefaultAsync(p => p.Id == id);

        if (product == null)
        {
            return null;
        }

        // Update only provided fields
        if (!string.IsNullOrWhiteSpace(request.Name))
            product.Name = request.Name;

        if (request.Description != null)
            product.Description = request.Description;

        if (request.Price.HasValue)
            product.Price = request.Price.Value;

        if (request.StockQuantity.HasValue)
        {
            if (request.StockQuantity.Value < 0)
                throw new InvalidOperationException("Stock quantity cannot be negative.");
            product.StockQuantity = request.StockQuantity.Value;
        }

        if (request.CategoryId.HasValue)
        {
            var categoryExists = await _context.Categories.AnyAsync(c => c.Id == request.CategoryId.Value);
            if (!categoryExists)
                throw new InvalidOperationException($"Category with ID {request.CategoryId} does not exist.");
            product.CategoryId = request.CategoryId.Value;
        }

        product.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        _logger.LogInformation("Updated product: {ProductName} (ID: {ProductId})", product.Name, product.Id);

        // Reload category if changed
        await _context.Entry(product).Reference(p => p.Category).LoadAsync();

        return MapToProductResponse(product);
    }

    public async Task<bool> DeleteProductAsync(int id)
    {
        var product = await _context.Products.FindAsync(id);
        
        if (product == null)
        {
            return false;
        }

        _context.Products.Remove(product);
        await _context.SaveChangesAsync();

        _logger.LogInformation("Deleted product: {ProductName} (ID: {ProductId})", product.Name, product.Id);

        return true;
    }

    public async Task<ProductResponse?> AdjustStockAsync(int id, StockAdjustmentRequest request)
    {
        var product = await _context.Products
            .Include(p => p.Category)
            .FirstOrDefaultAsync(p => p.Id == id);

        if (product == null)
        {
            return null;
        }

        var newQuantity = product.StockQuantity + request.AdjustmentAmount;
        
        if (newQuantity < 0)
        {
            throw new InvalidOperationException(
                $"Cannot adjust stock. Current: {product.StockQuantity}, Adjustment: {request.AdjustmentAmount}. Result would be negative.");
        }

        product.StockQuantity = newQuantity;
        product.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        _logger.LogInformation(
            "Stock adjusted for product {ProductName} (ID: {ProductId}). Adjustment: {Adjustment}, New Quantity: {NewQuantity}, Reason: {Reason}",
            product.Name, product.Id, request.AdjustmentAmount, newQuantity, request.Reason);

        return MapToProductResponse(product);
    }

    #endregion

    #region Category Operations

    public async Task<IEnumerable<CategoryResponse>> GetAllCategoriesAsync()
    {
        return await _context.Categories
            .Include(c => c.Products)
            .OrderBy(c => c.Name)
            .Select(c => new CategoryResponse(
                c.Id,
                c.Name,
                c.Description,
                c.Products.Count,
                c.CreatedAt
            ))
            .ToListAsync();
    }

    public async Task<CategoryResponse?> GetCategoryByIdAsync(int id)
    {
        var category = await _context.Categories
            .Include(c => c.Products)
            .FirstOrDefaultAsync(c => c.Id == id);

        if (category == null)
        {
            return null;
        }

        return new CategoryResponse(
            category.Id,
            category.Name,
            category.Description,
            category.Products.Count,
            category.CreatedAt
        );
    }

    public async Task<CategoryResponse> CreateCategoryAsync(CreateCategoryRequest request)
    {
        var existingName = await _context.Categories.AnyAsync(c => c.Name == request.Name);
        if (existingName)
        {
            throw new InvalidOperationException($"A category with name '{request.Name}' already exists.");
        }

        var category = new Category
        {
            Name = request.Name,
            Description = request.Description,
            CreatedAt = DateTime.UtcNow
        };

        _context.Categories.Add(category);
        await _context.SaveChangesAsync();

        _logger.LogInformation("Created new category: {CategoryName} (ID: {CategoryId})", category.Name, category.Id);

        return new CategoryResponse(category.Id, category.Name, category.Description, 0, category.CreatedAt);
    }

    public async Task<CategoryResponse?> UpdateCategoryAsync(int id, UpdateCategoryRequest request)
    {
        var category = await _context.Categories
            .Include(c => c.Products)
            .FirstOrDefaultAsync(c => c.Id == id);

        if (category == null)
        {
            return null;
        }

        if (!string.IsNullOrWhiteSpace(request.Name))
        {
            var nameExists = await _context.Categories.AnyAsync(c => c.Name == request.Name && c.Id != id);
            if (nameExists)
            {
                throw new InvalidOperationException($"A category with name '{request.Name}' already exists.");
            }
            category.Name = request.Name;
        }

        if (request.Description != null)
        {
            category.Description = request.Description;
        }

        await _context.SaveChangesAsync();

        _logger.LogInformation("Updated category: {CategoryName} (ID: {CategoryId})", category.Name, category.Id);

        return new CategoryResponse(category.Id, category.Name, category.Description, category.Products.Count, category.CreatedAt);
    }

    public async Task<bool> DeleteCategoryAsync(int id)
    {
        var category = await _context.Categories
            .Include(c => c.Products)
            .FirstOrDefaultAsync(c => c.Id == id);

        if (category == null)
        {
            return false;
        }

        if (category.Products.Any())
        {
            throw new InvalidOperationException(
                $"Cannot delete category '{category.Name}'. It contains {category.Products.Count} product(s). Remove or reassign products first.");
        }

        _context.Categories.Remove(category);
        await _context.SaveChangesAsync();

        _logger.LogInformation("Deleted category: {CategoryName} (ID: {CategoryId})", category.Name, category.Id);

        return true;
    }

    #endregion

    #region Helper Methods

    private static ProductResponse MapToProductResponse(Product product)
    {
        return new ProductResponse(
            product.Id,
            product.Name,
            product.Description,
            product.SKU,
            product.Price,
            product.StockQuantity,
            product.IsLowStock,
            product.CategoryId,
            product.Category?.Name ?? "Unknown",
            product.CreatedAt,
            product.UpdatedAt
        );
    }

    #endregion
}
