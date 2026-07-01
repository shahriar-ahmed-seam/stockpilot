using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using SmartStore.InventoryAPI.Data;
using SmartStore.InventoryAPI.Endpoints;
using SmartStore.InventoryAPI.Services;

var builder = WebApplication.CreateBuilder(args);

// =============================================================================
// CONFIGURATION
// =============================================================================

// Bind to the port supplied by the host (Render/Railway/Fly set $PORT).
var port = Environment.GetEnvironmentVariable("PORT");
if (!string.IsNullOrWhiteSpace(port))
{
    builder.WebHost.UseUrls($"http://0.0.0.0:{port}");
}

// JWT Configuration
var jwtSecretKey = builder.Configuration["Jwt:SecretKey"] ?? "SmartStore-Super-Secret-Key-For-JWT-Authentication-2024!";
var jwtIssuer = builder.Configuration["Jwt:Issuer"] ?? "SmartStore.InventoryAPI";
var jwtAudience = builder.Configuration["Jwt:Audience"] ?? "SmartStore.Clients";

// =============================================================================
// SERVICES REGISTRATION
// =============================================================================

// Add SQLite Database
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection") ?? "Data Source=smartstore.db"));

// Add Authentication with JWT Bearer
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = jwtIssuer,
            ValidAudience = jwtAudience,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSecretKey)),
            ClockSkew = TimeSpan.Zero
        };

        options.Events = new JwtBearerEvents
        {
            OnAuthenticationFailed = context =>
            {
                if (context.Exception.GetType() == typeof(SecurityTokenExpiredException))
                {
                    context.Response.Headers.Append("Token-Expired", "true");
                }
                return Task.CompletedTask;
            }
        };
    });

// Add Authorization Policies
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("AdminOnly", policy => policy.RequireRole("Admin"));
    options.AddPolicy("StaffOrAdmin", policy => policy.RequireRole("Admin", "Staff"));
});

// Register Application Services
builder.Services.AddScoped<IJwtService, JwtService>();
builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<IInventoryService, InventoryService>();

// Add Swagger/OpenAPI with JWT Support
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "SmartStore Inventory API",
        Version = "v1",
        Description = @"
## SmartStore Inventory Management System API

A professional-grade REST API for managing retail store inventory with real-time stock tracking and intelligent alerts.

### Key Features:
- 📦 **Inventory Tracking**: Add, update, and manage product stock levels
- 🚨 **Low Stock Alerts**: Automatic detection of products running low (< 5 units)
- 🔐 **JWT Authentication**: Secure access control with Admin and Staff roles
- 📊 **Category Management**: Organize products by categories

### Authentication:
Use the `/auth/login` endpoint to obtain a JWT token, then click the **Authorize** button above and enter: `Bearer <your-token>`

### Demo Credentials:
| Role  | Username | Password   |
|-------|----------|------------|
| Admin | admin    | Admin@123  |
| Staff | staff    | Staff@123  |
",
        Contact = new OpenApiContact
        {
            Name = "SmartStore Support",
            Email = "support@smartstore.com"
        }
    });

    // Add JWT Security Definition
    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "Bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "Enter your JWT token in the format: **Bearer &lt;token&gt;**\n\nExample: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`"
    });

    options.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            Array.Empty<string>()
        }
    });
});

// Add CORS. Origins can be locked down via config/env:
//   Cors__AllowedOrigins="https://stockpilot.vercel.app;https://foo.com"
var allowedOrigins = builder.Configuration["Cors:AllowedOrigins"]
    ?.Split(';', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);

builder.Services.AddCors(options =>
{
    options.AddPolicy("Default", policy =>
    {
        if (allowedOrigins is { Length: > 0 })
        {
            policy.WithOrigins(allowedOrigins).AllowAnyMethod().AllowAnyHeader();
        }
        else
        {
            policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
        }
    });
});

var app = builder.Build();

// =============================================================================
// MIDDLEWARE PIPELINE
// =============================================================================

// Enable Swagger in all environments for this demo
app.UseSwagger();
app.UseSwaggerUI(options =>
{
    options.SwaggerEndpoint("/swagger/v1/swagger.json", "SmartStore Inventory API v1");
    options.RoutePrefix = string.Empty; // Serve Swagger at root
    options.DocumentTitle = "SmartStore API Documentation";
    options.DefaultModelsExpandDepth(-1); // Hide schemas section by default
});

// Behind a TLS-terminating proxy (Render), we serve plain HTTP internally.
if (app.Environment.IsDevelopment())
{
    app.UseHttpsRedirection();
}
app.UseCors("Default");
app.UseAuthentication();
app.UseAuthorization();

// =============================================================================
// ENDPOINT MAPPING
// =============================================================================

// Health Check Endpoint
app.MapGet("/health", () => Results.Ok(new 
{ 
    Status = "Healthy", 
    Timestamp = DateTime.UtcNow,
    Service = "SmartStore.InventoryAPI",
    Version = "1.0.0"
}))
.WithName("HealthCheck")
.WithTags("System")
.WithSummary("API Health Check")
.WithDescription("Returns the health status of the API.")
.AllowAnonymous();

// Map API Endpoint Groups
app.MapGroup("/auth")
    .WithTags("Authentication")
    .MapAuthEndpoints();

app.MapGroup("/inventory")
    .WithTags("Inventory")
    .MapInventoryEndpoints();

app.MapGroup("/categories")
    .WithTags("Categories")
    .MapCategoryEndpoints();

// =============================================================================
// DATABASE INITIALIZATION
// =============================================================================

// Ensure database is created and seeded
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    var logger = scope.ServiceProvider.GetRequiredService<ILogger<Program>>();
    
    try
    {
        logger.LogInformation("Ensuring database is created...");
        context.Database.EnsureCreated();
        logger.LogInformation("Database ready. SQLite file: smartstore.db");
    }
    catch (Exception ex)
    {
        logger.LogError(ex, "An error occurred while creating the database.");
        throw;
    }
}

// =============================================================================
// RUN APPLICATION
// =============================================================================

app.Run();
