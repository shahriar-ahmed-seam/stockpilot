// =============================================================================
// StockPilot — Shared domain types
// =============================================================================

export interface User {
  username: string;
  role: "Admin" | "Staff";
  name?: string;
}

export interface Category {
  id: number;
  name: string;
  description: string | null;
  productCount: number;
  createdAt: string;
}

export interface Product {
  id: number;
  name: string;
  description: string | null;
  sku: string;
  price: number;
  cost?: number;
  stockQuantity: number;
  reorderLevel?: number;
  isLowStock: boolean;
  categoryId: number;
  categoryName: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string | null;
}

export interface PaginatedResponse<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface CreateProductRequest {
  name: string;
  description?: string;
  sku: string;
  price: number;
  stockQuantity: number;
  categoryId: number;
}

export interface UpdateProductRequest {
  name?: string;
  description?: string;
  price?: number;
  stockQuantity?: number;
  categoryId?: number;
}

export interface StockAdjustmentRequest {
  adjustmentAmount: number;
  reason: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  username: string;
  role: "Admin" | "Staff";
  expiresAt: string;
}

export interface SalesPoint {
  label: string;
  revenue: number;
  orders: number;
}

export interface ActivityEntry {
  id: string;
  type: "restock" | "sale" | "create" | "update" | "alert";
  message: string;
  timestamp: string;
}
