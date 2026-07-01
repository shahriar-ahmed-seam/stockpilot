using System.ComponentModel.DataAnnotations;

namespace SmartStore.InventoryAPI.DTOs;

// Product Response DTO
public record ProductResponse(
    int Id,
    string Name,
    string? Description,
    string SKU,
    decimal Price,
    int StockQuantity,
    bool IsLowStock,
    int CategoryId,
    string CategoryName,
    DateTime CreatedAt,
    DateTime? UpdatedAt
);

// Create Product Request
public record CreateProductRequest(
    [Required(ErrorMessage = "Product name is required")]
    [StringLength(200, MinimumLength = 2, ErrorMessage = "Product name must be between 2 and 200 characters")]
    string Name,
    
    string? Description,
    
    [Required(ErrorMessage = "SKU is required")]
    [StringLength(50, MinimumLength = 3, ErrorMessage = "SKU must be between 3 and 50 characters")]
    string SKU,
    
    [Required(ErrorMessage = "Price is required")]
    [Range(0.01, double.MaxValue, ErrorMessage = "Price must be greater than 0")]
    decimal Price,
    
    [Required(ErrorMessage = "Stock quantity is required")]
    [Range(0, int.MaxValue, ErrorMessage = "Stock quantity cannot be negative")]
    int StockQuantity,
    
    [Required(ErrorMessage = "Category ID is required")]
    [Range(1, int.MaxValue, ErrorMessage = "Valid Category ID is required")]
    int CategoryId
);

// Update Product Request
public record UpdateProductRequest(
    [StringLength(200, MinimumLength = 2, ErrorMessage = "Product name must be between 2 and 200 characters")]
    string? Name,
    
    string? Description,
    
    [Range(0.01, double.MaxValue, ErrorMessage = "Price must be greater than 0")]
    decimal? Price,
    
    [Range(0, int.MaxValue, ErrorMessage = "Stock quantity cannot be negative")]
    int? StockQuantity,
    
    [Range(1, int.MaxValue, ErrorMessage = "Valid Category ID is required")]
    int? CategoryId
);

// Stock Adjustment Request
public record StockAdjustmentRequest(
    [Required(ErrorMessage = "Adjustment amount is required")]
    int AdjustmentAmount,
    
    [Required(ErrorMessage = "Reason is required")]
    [StringLength(500, ErrorMessage = "Reason cannot exceed 500 characters")]
    string Reason
);

// Paginated Response
public record PaginatedResponse<T>(
    IEnumerable<T> Items,
    int TotalCount,
    int Page,
    int PageSize,
    int TotalPages
);

// API Error Response
public record ApiErrorResponse(
    string Message,
    IDictionary<string, string[]>? Errors = null
);
