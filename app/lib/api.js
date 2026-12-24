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

// ===================== PRODUCTS =====================
export const productApi = {
  getAll: () => request("/products"),
  getById: (id) => request(`/products/${id}`),

  create: (payload) =>
    request("/products", {
      method: "POST",
      body: JSON.stringify(payload),
      requireAuth: true,
    }),

  update: (id, payload) =>
    request(`/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
      requireAuth: true,
    }),

  remove: (id) =>
    request(`/products/${id}`, { method: "DELETE", requireAuth: true }),

  // Seller
  myListings: () => request("/products/seller/my", { requireAuth: true }),

  // Admin moderation
  adminAll: () => request("/products/admin/all", { requireAuth: true }),
  approve: (id) =>
    request(`/products/${id}/approve`, { method: "PATCH", requireAuth: true }),
  reject: (id) =>
    request(`/products/${id}/reject`, { method: "PATCH", requireAuth: true }),
  toggleFeature: (id) =>
    request(`/products/${id}/feature`, { method: "PATCH", requireAuth: true }),
};

// ===================== ORDERS =====================
export const orderApi = {
  // Buyer: Buy Now (with quantity, optional extra payload)
  create: (listingId, quantity = 1, extra = {}) =>
    request("/orders", {
      method: "POST",
      body: JSON.stringify({ listingId, quantity, ...extra }),
      requireAuth: true,
    }),

  // Buyer
  myOrders: () => request("/orders/my-orders", { requireAuth: true }),
  markDelivered: (id) =>
    request(`/orders/${id}/deliver`, { method: "PATCH", requireAuth: true }),

  // Seller
  mySales: () => request("/orders/my-sales", { requireAuth: true }),
  markShipped: (id) =>
    request(`/orders/${id}/ship`, { method: "PATCH", requireAuth: true }),

  // Common
  getById: (id) => request(`/orders/${id}`, { requireAuth: true }),

  // Admin
  adminAll: () => request("/orders/admin/all", { requireAuth: true }),
  refund: (id) =>
    request(`/orders/${id}/refund`, { method: "PATCH", requireAuth: true }),
};

// ===================== REVIEWS =====================
export const reviewApi = {
  // Buyer
  myReviews: () => request("/reviews/my-reviews", { requireAuth: true }),
  create: (payload) =>
    request("/reviews", {
      method: "POST",
      body: JSON.stringify(payload),
      requireAuth: true,
    }),

  // Public
  byListing: (listingId) => request(`/reviews/listing/${listingId}`),

  // Admin
  adminAll: () => request("/reviews/admin", { requireAuth: true }),
  remove: (id) =>
    request(`/reviews/${id}`, { method: "DELETE", requireAuth: true }),
};

// ===================== WISHLIST =====================
export const wishlistApi = {
  my: () => request("/wishlists/my", { requireAuth: true }),
};

// ===================== TRANSACTIONS =====================
export const transactionApi = {
  adminAll: () => request("/transactions/admin", { requireAuth: true }),
};

// ===================== USERS =====================
export const userApi = {
  becomeSeller: (payload) =>
    request("/users/become-seller", {
      method: "POST",
      body: JSON.stringify(payload),
      requireAuth: true,
    }),
};

// ===================== SELLER =====================
export const sellerApi = {
  stats: () => request("/stats/seller", { requireAuth: true }),
  updateProfile: (payload) =>
    request("/users/seller-profile", {
      method: "PATCH",
      body: JSON.stringify(payload),
      requireAuth: true,
    }),
};

// ===================== CATEGORIES =====================
export const categoryApi = {
  getAll: () => request("/categories"),
  create: (payload) =>
    request("/categories", {
      method: "POST",
      body: JSON.stringify(payload),
      requireAuth: true,
    }),
  update: (id, payload) =>
    request(`/categories/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
      requireAuth: true,
    }),
  remove: (id) =>
    request(`/categories/${id}`, { method: "DELETE", requireAuth: true }),
};

// ===================== ADMIN =====================
export const adminApi = {
  // Stats / Overview
  stats: () => request("/stats/admin", { requireAuth: true }),

  // 👇 Admin Profile Settings (নতুন যোগ করা)
  updateProfile: (payload) =>
    request("/users/admin-profile", {
      method: "PATCH",
      body: JSON.stringify(payload),
      requireAuth: true,
    }),

  // Users
  users: (search = "") =>
    request(
      `/users${search ? `?search=${encodeURIComponent(search)}` : ""}`,
      { requireAuth: true }
    ),
  banUser: (id) =>
    request(`/users/${id}/ban`, { method: "PATCH", requireAuth: true }),
  unbanUser: (id) =>
    request(`/users/${id}/unban`, { method: "PATCH", requireAuth: true }),
  promoteUser: (id) =>
    request(`/users/${id}/promote`, { method: "PATCH", requireAuth: true }),

  // Sellers
  pendingSellers: () =>
    request("/users/pending-sellers", { requireAuth: true }),
  sellers: (status = "all") =>
    request(`/users/sellers?status=${encodeURIComponent(status)}`, {
      requireAuth: true,
    }),
  approveSeller: (id) =>
    request(`/users/${id}/approve`, { method: "PATCH", requireAuth: true }),
  rejectSeller: (id) =>
    request(`/users/${id}/reject`, { method: "PATCH", requireAuth: true }),

  // Orders (Admin page-এর কম্প্যাটিবিলিটি)
  orders: () => request("/orders/admin/all", { requireAuth: true }),
  refundOrder: (id) =>
    request(`/orders/${id}/refund`, { method: "PATCH", requireAuth: true }),

  // Transactions (Admin page-এর কম্প্যাটিবিলিটি)
  transactions: () => request("/transactions/admin", { requireAuth: true }),

  // Reviews (Admin page-এর কম্প্যাটিবিলিটি)
  reviews: () => request("/reviews/admin", { requireAuth: true }),
  deleteReview: (id) =>
    request(`/reviews/${id}`, { method: "DELETE", requireAuth: true }),
};