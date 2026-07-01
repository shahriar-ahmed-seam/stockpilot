// =============================================================================
// StockPilot — Unified data client
// Switches between a rich mock layer (standalone / Vercel) and the live
// .NET API based on NEXT_PUBLIC_USE_MOCKS.
// =============================================================================

import {
  Category,
  CreateProductRequest,
  LoginRequest,
  LoginResponse,
  PaginatedResponse,
  Product,
  StockAdjustmentRequest,
  UpdateProductRequest,
  User,
} from "./types";
import { demoUsers, mockCategories, mockProducts } from "./mock-data";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5050";
export const USE_MOCKS =
  (process.env.NEXT_PUBLIC_USE_MOCKS ?? "true").toLowerCase() !== "false";

const REORDER_DEFAULT = 5;

// -----------------------------------------------------------------------------
// Token / session helpers
// -----------------------------------------------------------------------------
export const getToken = (): string | null =>
  typeof window === "undefined" ? null : localStorage.getItem("stockpilot_token");

export const setToken = (token: string): void => {
  if (typeof window !== "undefined") localStorage.setItem("stockpilot_token", token);
};

export const removeToken = (): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem("stockpilot_token");
  localStorage.removeItem("stockpilot_user");
};

export const getUser = (): User | null => {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("stockpilot_user");
  return raw ? (JSON.parse(raw) as User) : null;
};

export const setUser = (user: User): void => {
  if (typeof window !== "undefined")
    localStorage.setItem("stockpilot_user", JSON.stringify(user));
};

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

// -----------------------------------------------------------------------------
// Mock persistence
// -----------------------------------------------------------------------------
const MOCK_KEY = "stockpilot_products";

function loadMockProducts(): Product[] {
  if (typeof window === "undefined") return [...mockProducts];
  const raw = localStorage.getItem(MOCK_KEY);
  if (!raw) {
    localStorage.setItem(MOCK_KEY, JSON.stringify(mockProducts));
    return [...mockProducts];
  }
  try {
    return JSON.parse(raw) as Product[];
  } catch {
    return [...mockProducts];
  }
}

function saveMockProducts(items: Product[]): void {
  if (typeof window !== "undefined") localStorage.setItem(MOCK_KEY, JSON.stringify(items));
}

const wait = (ms = 220) => new Promise((r) => setTimeout(r, ms));

function withDerived(p: Product): Product {
  const reorder = p.reorderLevel ?? REORDER_DEFAULT;
  return { ...p, isLowStock: p.stockQuantity <= reorder };
}

// -----------------------------------------------------------------------------
// Real API fetch wrapper
// -----------------------------------------------------------------------------
async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = { "Content-Type": "application/json", ...(options.headers as Record<string, string>) };
  if (token && !endpoint.includes("/auth/login")) headers["Authorization"] = `Bearer ${token}`;

  const response = await fetch(`${API_BASE_URL}${endpoint}`, { ...options, headers });

  if (!response.ok) {
    if (response.status === 401) {
      removeToken();
      if (typeof window !== "undefined") window.location.href = "/login";
    }
    let message = `HTTP ${response.status}`;
    try {
      const data = await response.json();
      message = data.message || data.Message || message;
    } catch {
      message = response.statusText || message;
    }
    throw new ApiError(response.status, message);
  }
  if (response.status === 204) return {} as T;
  return response.json();
}

// -----------------------------------------------------------------------------
// Auth
// -----------------------------------------------------------------------------
export const authApi = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    if (USE_MOCKS) {
      await wait();
      const match = demoUsers.find(
        (u) => u.username === credentials.username && u.password === credentials.password
      );
      if (!match) throw new ApiError(401, "Invalid username or password");
      const res: LoginResponse = {
        token: `mock.${btoa(match.username)}.${Date.now()}`,
        username: match.username,
        role: match.role,
        expiresAt: new Date(Date.now() + 8 * 3600 * 1000).toISOString(),
      };
      setToken(res.token);
      setUser({ username: match.username, role: match.role, name: match.name });
      return res;
    }
    const res = await fetchApi<LoginResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
    setToken(res.token);
    setUser({ username: res.username, role: res.role });
    return res;
  },
  logout: (): void => removeToken(),
};

// -----------------------------------------------------------------------------
// Inventory
// -----------------------------------------------------------------------------
export const inventoryApi = {
  getAll: async (
    page = 1,
    pageSize = 100,
    search?: string,
    categoryId?: number
  ): Promise<PaginatedResponse<Product>> => {
    if (USE_MOCKS) {
      await wait();
      let items = loadMockProducts().map(withDerived);
      if (search) {
        const q = search.toLowerCase();
        items = items.filter(
          (p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
        );
      }
      if (categoryId) items = items.filter((p) => p.categoryId === categoryId);
      return { items, totalCount: items.length, page, pageSize, totalPages: 1 };
    }
    const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
    if (search) params.append("search", search);
    if (categoryId) params.append("categoryId", String(categoryId));
    return fetchApi<PaginatedResponse<Product>>(`/inventory?${params}`);
  },

  getLowStock: async (): Promise<Product[]> => {
    if (USE_MOCKS) {
      await wait();
      return loadMockProducts().map(withDerived).filter((p) => p.isLowStock);
    }
    return fetchApi<Product[]>(`/inventory/low-stock`);
  },

  create: async (product: CreateProductRequest): Promise<Product> => {
    if (USE_MOCKS) {
      await wait();
      const items = loadMockProducts();
      const category = mockCategories.find((c) => c.id === product.categoryId);
      const created = withDerived({
        id: Math.max(0, ...items.map((p) => p.id)) + 1,
        name: product.name,
        description: product.description ?? null,
        sku: product.sku,
        price: product.price,
        stockQuantity: product.stockQuantity,
        reorderLevel: REORDER_DEFAULT,
        categoryId: product.categoryId,
        categoryName: category?.name ?? "Uncategorized",
        isLowStock: false,
        createdAt: new Date().toISOString(),
        updatedAt: null,
      });
      saveMockProducts([created, ...items]);
      return created;
    }
    return fetchApi<Product>("/inventory", { method: "POST", body: JSON.stringify(product) });
  },

  update: async (id: number, product: UpdateProductRequest): Promise<Product> => {
    if (USE_MOCKS) {
      await wait();
      const items = loadMockProducts();
      const idx = items.findIndex((p) => p.id === id);
      if (idx < 0) throw new ApiError(404, "Product not found");
      const category = product.categoryId
        ? mockCategories.find((c) => c.id === product.categoryId)
        : undefined;
      const updated = withDerived({
        ...items[idx],
        ...product,
        categoryName: category?.name ?? items[idx].categoryName,
        updatedAt: new Date().toISOString(),
      });
      items[idx] = updated;
      saveMockProducts(items);
      return updated;
    }
    return fetchApi<Product>(`/inventory/${id}`, { method: "PUT", body: JSON.stringify(product) });
  },

  delete: async (id: number): Promise<void> => {
    if (USE_MOCKS) {
      await wait();
      saveMockProducts(loadMockProducts().filter((p) => p.id !== id));
      return;
    }
    return fetchApi<void>(`/inventory/${id}`, { method: "DELETE" });
  },

  adjustStock: async (id: number, adjustment: StockAdjustmentRequest): Promise<Product> => {
    if (USE_MOCKS) {
      await wait();
      const items = loadMockProducts();
      const idx = items.findIndex((p) => p.id === id);
      if (idx < 0) throw new ApiError(404, "Product not found");
      const updated = withDerived({
        ...items[idx],
        stockQuantity: Math.max(0, items[idx].stockQuantity + adjustment.adjustmentAmount),
        updatedAt: new Date().toISOString(),
      });
      items[idx] = updated;
      saveMockProducts(items);
      return updated;
    }
    return fetchApi<Product>(`/inventory/${id}/adjust-stock`, {
      method: "POST",
      body: JSON.stringify(adjustment),
    });
  },
};

// -----------------------------------------------------------------------------
// Categories
// -----------------------------------------------------------------------------
export const categoryApi = {
  getAll: async (): Promise<Category[]> => {
    if (USE_MOCKS) {
      await wait();
      const items = loadMockProducts();
      return mockCategories.map((c) => ({
        ...c,
        productCount: items.filter((p) => p.categoryId === c.id).length,
      }));
    }
    return fetchApi<Category[]>("/categories");
  },
};

export type {
  Category,
  Product,
  CreateProductRequest,
  UpdateProductRequest,
  StockAdjustmentRequest,
  LoginRequest,
  LoginResponse,
  PaginatedResponse,
  User,
};
