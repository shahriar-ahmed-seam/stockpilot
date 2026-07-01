using SmartStore.InventoryAPI.DTOs;

namespace SmartStore.InventoryAPI.Services;

public interface IInventoryService
{
    Task<PaginatedResponse<ProductResponse>> GetAllProductsAsync(int page = 1, int pageSize = 10, string? searchTerm = null, int? categoryId = null);
    Task<ProductResponse?> GetProductByIdAsync(int id);
    Task<IEnumerable<ProductResponse>> GetLowStockProductsAsync(int threshold = 5);
    Task<ProductResponse> CreateProductAsync(CreateProductRequest request);
    Task<ProductResponse?> UpdateProductAsync(int id, UpdateProductRequest request);
    Task<bool> DeleteProductAsync(int id);
    Task<ProductResponse?> AdjustStockAsync(int id, StockAdjustmentRequest request);
    
    // Category operations
    Task<IEnumerable<CategoryResponse>> GetAllCategoriesAsync();
    Task<CategoryResponse?> GetCategoryByIdAsync(int id);
    Task<CategoryResponse> CreateCategoryAsync(CreateCategoryRequest request);
    Task<CategoryResponse?> UpdateCategoryAsync(int id, UpdateCategoryRequest request);
    Task<bool> DeleteCategoryAsync(int id);
}
