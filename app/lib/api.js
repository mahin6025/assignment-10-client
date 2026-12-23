import { getTokenFromClient } from "./getTokenFromClient";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function request(path, options = {}) {
  const { requireAuth = false, ...fetchOptions } = options;

  const headers = {
    "Content-Type": "application/json",
    ...(fetchOptions.headers || {}),
  };

  if (requireAuth) {
    const token = await getTokenFromClient();
    if (!token) {
      throw new Error("Please log in to continue.");
    }
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...fetchOptions,
    headers,
    cache: "no-store",
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(data?.message || data?.error || "Something went wrong");
  }

  return data;
}

// Response থেকে array/data বের করার হেল্পার
export function unwrapList(res) {
  if (Array.isArray(res)) return res;
  if (res && Array.isArray(res.data)) return res.data;
  return [];
}

export function unwrapData(res) {
  if (res && res.data !== undefined) return res.data;
  return res;
}

export const productApi = {
  getAll: () => request("/products"),
  getById: (id) => request(`/products/${id}`),
  create: (payload) =>
    request("/products", { method: "POST", body: JSON.stringify(payload), requireAuth: true }),
  update: (id, payload) =>
    request(`/products/${id}`, { method: "PUT", body: JSON.stringify(payload), requireAuth: true }),
  remove: (id) => request(`/products/${id}`, { method: "DELETE", requireAuth: true }),
};

export const orderApi = {
  myOrders: () => request("/orders/my-orders", { requireAuth: true }),
  getById: (id) => request(`/orders/${id}`, { requireAuth: true }),
  markDelivered: (id) =>
    request(`/orders/${id}/deliver`, { method: "PATCH", requireAuth: true }),
};

export const reviewApi = {
  myReviews: () => request("/reviews/my-reviews", { requireAuth: true }),
  create: (payload) =>
    request("/reviews", { method: "POST", body: JSON.stringify(payload), requireAuth: true }),
};

export const wishlistApi = {
  my: () => request("/wishlists/my", { requireAuth: true }),
};

export const userApi = {
  becomeSeller: (payload) =>
    request("/users/become-seller", {
      method: "POST",
      body: JSON.stringify(payload),
      requireAuth: true,
    }),
};