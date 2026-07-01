// =============================================================================
// StockPilot — Mock data layer
// Lets the app run fully standalone (e.g. on Vercel) with zero backend.
// =============================================================================

import type { Category, Product, SalesPoint, ActivityEntry } from "./types";

export const mockCategories: Category[] = [
  { id: 1, name: "Processors", description: "CPUs and APUs", productCount: 0, createdAt: "2025-01-04T09:00:00Z" },
  { id: 2, name: "Graphics Cards", description: "Discrete GPUs", productCount: 0, createdAt: "2025-01-04T09:00:00Z" },
  { id: 3, name: "Storage", description: "SSDs, NVMe and HDDs", productCount: 0, createdAt: "2025-01-04T09:00:00Z" },
  { id: 4, name: "Memory", description: "DDR4 / DDR5 modules", productCount: 0, createdAt: "2025-01-04T09:00:00Z" },
  { id: 5, name: "Peripherals", description: "Keyboards, mice, monitors", productCount: 0, createdAt: "2025-01-04T09:00:00Z" },
  { id: 6, name: "Power & Cooling", description: "PSUs and cooling", productCount: 0, createdAt: "2025-01-04T09:00:00Z" },
];

const IMG = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=400&q=70`;

export const mockProducts: Product[] = [
  { id: 1, name: "AMD Ryzen 9 7950X", sku: "CPU-R9-7950X", description: "16-core 32-thread desktop processor", price: 549.99, cost: 470, stockQuantity: 24, reorderLevel: 6, categoryId: 1, categoryName: "Processors", imageUrl: IMG("photo-1555617981-dac3880eac6e"), isLowStock: false, createdAt: "2025-02-01T09:00:00Z", updatedAt: null },
  { id: 2, name: "Intel Core i9-14900K", sku: "CPU-I9-14900K", description: "24-core flagship desktop CPU", price: 589.0, cost: 505, stockQuantity: 4, reorderLevel: 6, categoryId: 1, categoryName: "Processors", imageUrl: IMG("photo-1591799264318-7e6ef8ddb7ea"), isLowStock: true, createdAt: "2025-02-01T09:00:00Z", updatedAt: null },
  { id: 3, name: "NVIDIA RTX 4090", sku: "GPU-RTX-4090", description: "24GB GDDR6X flagship GPU", price: 1799.99, cost: 1550, stockQuantity: 9, reorderLevel: 4, categoryId: 2, categoryName: "Graphics Cards", imageUrl: IMG("photo-1591488320449-011701bb6704"), isLowStock: false, createdAt: "2025-02-03T09:00:00Z", updatedAt: null },
  { id: 4, name: "NVIDIA RTX 4070 Super", sku: "GPU-RTX-4070S", description: "12GB GDDR6X mid-high GPU", price: 599.99, cost: 520, stockQuantity: 3, reorderLevel: 5, categoryId: 2, categoryName: "Graphics Cards", imageUrl: IMG("photo-1587202372775-e229f172b9d7"), isLowStock: true, createdAt: "2025-02-03T09:00:00Z", updatedAt: null },
  { id: 5, name: "Samsung 990 Pro 2TB", sku: "SSD-990PRO-2TB", description: "PCIe 4.0 NVMe M.2 SSD", price: 179.99, cost: 130, stockQuantity: 48, reorderLevel: 10, categoryId: 3, categoryName: "Storage", imageUrl: IMG("photo-1597872200969-2b65d56bd16b"), isLowStock: false, createdAt: "2025-02-05T09:00:00Z", updatedAt: null },
  { id: 6, name: "WD Black SN850X 1TB", sku: "SSD-SN850X-1TB", description: "PCIe 4.0 gaming NVMe SSD", price: 109.99, cost: 78, stockQuantity: 62, reorderLevel: 12, categoryId: 3, categoryName: "Storage", imageUrl: IMG("photo-1531492746076-161ca9bcad58"), isLowStock: false, createdAt: "2025-02-05T09:00:00Z", updatedAt: null },
  { id: 7, name: "Corsair Vengeance 32GB DDR5", sku: "RAM-DDR5-32-6000", description: "6000MHz CL30 dual kit", price: 129.99, cost: 95, stockQuantity: 2, reorderLevel: 8, categoryId: 4, categoryName: "Memory", imageUrl: IMG("photo-1562976540-1502c2145186"), isLowStock: true, createdAt: "2025-02-07T09:00:00Z", updatedAt: null },
  { id: 8, name: "G.Skill Trident Z5 64GB", sku: "RAM-DDR5-64-6400", description: "6400MHz CL32 dual kit", price: 249.99, cost: 190, stockQuantity: 18, reorderLevel: 6, categoryId: 4, categoryName: "Memory", imageUrl: IMG("photo-1541029071515-84cc54f84dc5"), isLowStock: false, createdAt: "2025-02-07T09:00:00Z", updatedAt: null },
  { id: 9, name: "Keychron Q1 Pro", sku: "KBD-Q1PRO", description: "Wireless mechanical keyboard", price: 199.0, cost: 150, stockQuantity: 31, reorderLevel: 8, categoryId: 5, categoryName: "Peripherals", imageUrl: IMG("photo-1618384887929-16ec33fab9ef"), isLowStock: false, createdAt: "2025-02-09T09:00:00Z", updatedAt: null },
  { id: 10, name: "Logitech MX Master 3S", sku: "MOU-MXM3S", description: "Ergonomic wireless mouse", price: 99.99, cost: 68, stockQuantity: 40, reorderLevel: 10, categoryId: 5, categoryName: "Peripherals", imageUrl: IMG("photo-1527814050087-3793815479db"), isLowStock: false, createdAt: "2025-02-09T09:00:00Z", updatedAt: null },
  { id: 11, name: "LG UltraGear 27\" 240Hz", sku: "MON-LG-27-240", description: "QHD Nano IPS gaming monitor", price: 449.99, cost: 360, stockQuantity: 12, reorderLevel: 5, categoryId: 5, categoryName: "Peripherals", imageUrl: IMG("photo-1527443154391-507e9dc6c5cc"), isLowStock: false, createdAt: "2025-02-11T09:00:00Z", updatedAt: null },
  { id: 12, name: "Corsair RM850x PSU", sku: "PSU-RM850X", description: "850W 80+ Gold modular", price: 139.99, cost: 100, stockQuantity: 5, reorderLevel: 6, categoryId: 6, categoryName: "Power & Cooling", imageUrl: IMG("photo-1587145820266-a5951ee6f620"), isLowStock: true, createdAt: "2025-02-13T09:00:00Z", updatedAt: null },
  { id: 13, name: "NZXT Kraken 360 RGB", sku: "COOL-KRAKEN-360", description: "360mm AIO liquid cooler", price: 259.99, cost: 200, stockQuantity: 14, reorderLevel: 5, categoryId: 6, categoryName: "Power & Cooling", imageUrl: IMG("photo-1587202372634-32705e3bf49c"), isLowStock: false, createdAt: "2025-02-13T09:00:00Z", updatedAt: null },
  { id: 14, name: "Seagate Barracuda 4TB", sku: "HDD-BAR-4TB", description: "3.5\" 5400RPM SATA HDD", price: 84.99, cost: 60, stockQuantity: 27, reorderLevel: 8, categoryId: 3, categoryName: "Storage", imageUrl: IMG("photo-1531492746076-161ca9bcad58"), isLowStock: false, createdAt: "2025-02-15T09:00:00Z", updatedAt: null },
  { id: 15, name: "AMD Ryzen 5 7600", sku: "CPU-R5-7600", description: "6-core mainstream CPU", price: 229.0, cost: 180, stockQuantity: 33, reorderLevel: 8, categoryId: 1, categoryName: "Processors", imageUrl: IMG("photo-1555617981-dac3880eac6e"), isLowStock: false, createdAt: "2025-02-16T09:00:00Z", updatedAt: null },
];

export const mockSales: SalesPoint[] = [
  { label: "Mon", revenue: 4820, orders: 18 },
  { label: "Tue", revenue: 6140, orders: 24 },
  { label: "Wed", revenue: 5380, orders: 21 },
  { label: "Thu", revenue: 7920, orders: 29 },
  { label: "Fri", revenue: 10240, orders: 38 },
  { label: "Sat", revenue: 12680, orders: 47 },
  { label: "Sun", revenue: 8360, orders: 31 },
];

export const mockActivity: ActivityEntry[] = [
  { id: "a1", type: "sale", message: "Order #10428 — RTX 4090 x1, 990 Pro 2TB x2", timestamp: "2025-06-30T14:22:00Z" },
  { id: "a2", type: "alert", message: "Corsair Vengeance 32GB DDR5 dropped below reorder level", timestamp: "2025-06-30T13:05:00Z" },
  { id: "a3", type: "restock", message: "Restocked Samsung 990 Pro 2TB (+30 units)", timestamp: "2025-06-30T11:40:00Z" },
  { id: "a4", type: "create", message: "New product added — AMD Ryzen 5 7600", timestamp: "2025-06-29T16:12:00Z" },
  { id: "a5", type: "update", message: "Price updated — NVIDIA RTX 4070 Super → $599.99", timestamp: "2025-06-29T10:03:00Z" },
];

export const demoUsers = [
  { username: "admin", password: "Admin@123", role: "Admin" as const, name: "Alex Morgan" },
  { username: "staff", password: "Staff@123", role: "Staff" as const, name: "Jordan Lee" },
];
