using System.ComponentModel.DataAnnotations;

namespace SmartStore.InventoryAPI.DTOs;

// Category Response DTO
public record CategoryResponse(
    int Id,
    string Name,
    string? Description,
    int ProductCount,
    DateTime CreatedAt
);

// Create Category Request
public record CreateCategoryRequest(
    [Required(ErrorMessage = "Category name is required")]
    [StringLength(100, MinimumLength = 2, ErrorMessage = "Category name must be between 2 and 100 characters")]
    string Name,
    
    [StringLength(500, ErrorMessage = "Description cannot exceed 500 characters")]
    string? Description
);

// Update Category Request
public record UpdateCategoryRequest(
    [StringLength(100, MinimumLength = 2, ErrorMessage = "Category name must be between 2 and 100 characters")]
    string? Name,
    
    [StringLength(500, ErrorMessage = "Description cannot exceed 500 characters")]
    string? Description
);
