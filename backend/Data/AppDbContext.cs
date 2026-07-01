using Microsoft.EntityFrameworkCore;
using SmartStore.InventoryAPI.Models;

namespace SmartStore.InventoryAPI.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }
    
    public DbSet<Product> Products => Set<Product>();
    public DbSet<Category> Categories => Set<Category>();
    public DbSet<User> Users => Set<User>();
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        
        // Configure Product entity
        modelBuilder.Entity<Product>(entity =>
        {
            entity.HasKey(p => p.Id);
            entity.Property(p => p.Name).IsRequired().HasMaxLength(200);
            entity.Property(p => p.SKU).IsRequired().HasMaxLength(50);
            entity.Property(p => p.Price).HasPrecision(18, 2);
            entity.HasIndex(p => p.SKU).IsUnique();
            
            entity.HasOne(p => p.Category)
                  .WithMany(c => c.Products)
                  .HasForeignKey(p => p.CategoryId)
                  .OnDelete(DeleteBehavior.Restrict);
        });
        
        // Configure Category entity
        modelBuilder.Entity<Category>(entity =>
        {
            entity.HasKey(c => c.Id);
            entity.Property(c => c.Name).IsRequired().HasMaxLength(100);
            entity.HasIndex(c => c.Name).IsUnique();
        });
        
        // Configure User entity
        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(u => u.Id);
            entity.Property(u => u.Username).IsRequired().HasMaxLength(50);
            entity.Property(u => u.Email).IsRequired().HasMaxLength(100);
            entity.HasIndex(u => u.Username).IsUnique();
            entity.HasIndex(u => u.Email).IsUnique();
        });
        
        // Seed initial data
        SeedData(modelBuilder);
    }
    
    private static void SeedData(ModelBuilder modelBuilder)
    {
        // Seed Categories
        modelBuilder.Entity<Category>().HasData(
            new Category { Id = 1, Name = "Electronics", Description = "Electronic devices and gadgets", CreatedAt = DateTime.UtcNow },
            new Category { Id = 2, Name = "Clothing", Description = "Apparel and accessories", CreatedAt = DateTime.UtcNow },
            new Category { Id = 3, Name = "Food & Beverages", Description = "Consumable items", CreatedAt = DateTime.UtcNow },
            new Category { Id = 4, Name = "Home & Garden", Description = "Home improvement and garden supplies", CreatedAt = DateTime.UtcNow }
        );
        
        // Seed Products (some with low stock to test alerts)
        modelBuilder.Entity<Product>().HasData(
            new Product { Id = 1, Name = "Wireless Bluetooth Headphones", SKU = "ELEC-001", Price = 79.99m, StockQuantity = 25, CategoryId = 1, CreatedAt = DateTime.UtcNow },
            new Product { Id = 2, Name = "USB-C Charging Cable", SKU = "ELEC-002", Price = 12.99m, StockQuantity = 3, CategoryId = 1, CreatedAt = DateTime.UtcNow }, // Low stock!
            new Product { Id = 3, Name = "Smart Watch Pro", SKU = "ELEC-003", Price = 199.99m, StockQuantity = 15, CategoryId = 1, CreatedAt = DateTime.UtcNow },
            new Product { Id = 4, Name = "Cotton T-Shirt (Blue)", SKU = "CLTH-001", Price = 24.99m, StockQuantity = 2, CategoryId = 2, CreatedAt = DateTime.UtcNow }, // Low stock!
            new Product { Id = 5, Name = "Denim Jeans Classic", SKU = "CLTH-002", Price = 49.99m, StockQuantity = 30, CategoryId = 2, CreatedAt = DateTime.UtcNow },
            new Product { Id = 6, Name = "Organic Coffee Beans 1kg", SKU = "FOOD-001", Price = 18.50m, StockQuantity = 4, CategoryId = 3, CreatedAt = DateTime.UtcNow }, // Low stock!
            new Product { Id = 7, Name = "Green Tea Box (50 bags)", SKU = "FOOD-002", Price = 8.99m, StockQuantity = 50, CategoryId = 3, CreatedAt = DateTime.UtcNow },
            new Product { Id = 8, Name = "Garden Hose 25m", SKU = "HOME-001", Price = 34.99m, StockQuantity = 0, CategoryId = 4, CreatedAt = DateTime.UtcNow }, // Out of stock!
            new Product { Id = 9, Name = "LED Desk Lamp", SKU = "HOME-002", Price = 45.00m, StockQuantity = 12, CategoryId = 4, CreatedAt = DateTime.UtcNow }
        );
        
        // Seed Admin User (password: "Admin@123" - hashed with BCrypt-style for demo)
        // In production, use proper password hashing
        modelBuilder.Entity<User>().HasData(
            new User 
            { 
                Id = 1, 
                Username = "admin", 
                PasswordHash = "Admin@123", // Simplified for demo - in production use BCrypt
                Email = "admin@smartstore.com", 
                Role = "Admin",
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            },
            new User 
            { 
                Id = 2, 
                Username = "staff", 
                PasswordHash = "Staff@123",
                Email = "staff@smartstore.com", 
                Role = "Staff",
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            }
        );
    }
}
