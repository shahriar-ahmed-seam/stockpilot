# StockPilot · API

The .NET 10 Minimal API powering StockPilot — JWT auth, EF Core + SQLite, and
Swagger docs served at the root. See the [root README](../README.md) for the full picture.

```bash
dotnet run          # API + Swagger at http://localhost:5050
```

Demo accounts: `admin / Admin@123` · `staff / Staff@123`.

## Configuration

| Key                    | Purpose                                             |
| ---------------------- | --------------------------------------------------- |
| `Jwt__SecretKey`       | Signing key (set via env in production)             |
| `Jwt__Issuer`          | Token issuer                                         |
| `Jwt__Audience`        | Token audience                                       |
| `Cors__AllowedOrigins` | Semicolon-separated origins; unset = allow all (dev) |
| `PORT`                 | Host-provided listen port (Render sets this)         |

## Deploy

The [`../render.yaml`](../render.yaml) blueprint builds [`Dockerfile`](Dockerfile)
and runs `StockPilot.Api.dll`.
