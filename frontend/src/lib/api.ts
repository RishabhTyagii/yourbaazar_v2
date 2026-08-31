const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://15.252.173.228:8000/api/v1';

export async function fetchApi<T = any>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = endpoint.startsWith("http") ? endpoint : `${BASE_URL}${endpoint.startsWith("/") ? "" : "/"}${endpoint}`;
  const token = typeof window !== "undefined" ? localStorage.getItem("ybz_token") : null;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> || {}),
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const res = await fetch(url, { ...options, headers });
  if (!res.ok) {
    throw new Error(`API error: ${res.statusText}`);
  }
  return res.json();
}

// Auth helpers
export const authApi = {
  async login(email: string, password: string): Promise<{access_token: string, user: {id: number, name: string, email: string}}> {
    const res = await fetch(`${BASE_URL}/accounts/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) throw new Error('Login failed');
    return res.json();
  },
  async register(name: string, email: string, password: string, phone?: string): Promise<any> {
    const res = await fetch(`${BASE_URL}/accounts/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, phone })
    });
    if (!res.ok) throw new Error('Register failed');
    return res.json();
  },
  async getMe(token: string): Promise<any> {
    const res = await fetch(`${BASE_URL}/accounts/me`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Get me failed');
    return res.json();
  }
};

// Products
export const productsApi = {
  async list(params?: {category?: string, subcategory?: string, type?: string, q?: string, sort?: string}): Promise<any[]> {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined) query.append(k, v);
      });
    }
    const res = await fetch(`${BASE_URL}/products/?${query.toString()}`);
    if (!res.ok) throw new Error('Failed to list products');
    const data = await res.json();
    return data.items || data;
  },
  async getBySlug(slug: string): Promise<any> {
    const res = await fetch(`${BASE_URL}/products/${slug}`);
    if (!res.ok) throw new Error('Failed to get product');
    return res.json();
  },
  async getCategories(): Promise<any[]> {
    const res = await fetch(`${BASE_URL}/products/categories`);
    if (!res.ok) throw new Error('Failed to get categories');
    return res.json();
  }
};

// Cart
export const cartApi = {
  async get(token: string): Promise<any[]> {
    const res = await fetch(`${BASE_URL}/cart/`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Failed to get cart');
    return res.json();
  },
  async add(token: string, productId: number, colorId: number, variantId: number, quantity: number): Promise<any> {
    const res = await fetch(`${BASE_URL}/cart/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ product_id: productId, color_id: colorId, variant_id: variantId, quantity })
    });
    if (!res.ok) throw new Error('Failed to add to cart');
    return res.json();
  },
  async update(token: string, itemId: number, quantity: number): Promise<any> {
    const res = await fetch(`${BASE_URL}/cart/update/${itemId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ quantity })
    });
    if (!res.ok) throw new Error('Failed to update cart');
    return res.json();
  },
  async remove(token: string, itemId: number): Promise<any> {
    const res = await fetch(`${BASE_URL}/cart/remove/${itemId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Failed to remove from cart');
    return res.json();
  },
  async clear(token: string): Promise<any> {
    const res = await fetch(`${BASE_URL}/cart/clear`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Failed to clear cart');
    return res.json();
  }
};

// Orders
export const ordersApi = {
  async list(token: string): Promise<any[]> {
    const res = await fetch(`${BASE_URL}/orders/`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Failed to list orders');
    return res.json();
  },
  async create(token: string, data: any): Promise<any> {
    const res = await fetch(`${BASE_URL}/orders/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to create order');
    return res.json();
  },
  async track(token: string, orderId: number): Promise<any> {
    const res = await fetch(`${BASE_URL}/orders/${orderId}/track`);
    if (!res.ok) throw new Error('Failed to track order');
    return res.json();
  }
};
