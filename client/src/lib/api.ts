import { queryClient } from "./queryClient";

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.statusText}`);
  return res.json();
}

async function mutate<T>(method: string, url: string, body?: any): Promise<T> {
  const res = await fetch(url, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message);
  }
  if (res.status === 204) return undefined as any;
  return res.json();
}

export const api = {
  getCategories: () => fetchJson<any[]>("/api/categories"),
  getCategoryDetail: (slug: string) => fetchJson<any>(`/api/categories/${slug}/detail`),
  getDashboard: () => fetchJson<any>("/api/dashboard"),

  createCategory: (data: any) => mutate<any>("POST", "/api/categories", data),
  updateCategory: (id: number, data: any) => mutate<any>("PATCH", `/api/categories/${id}`, data),
  deleteCategory: (id: number) => mutate<void>("DELETE", `/api/categories/${id}`),

  createVendor: (data: any) => mutate<any>("POST", "/api/vendors", data),
  updateVendor: (id: number, data: any) => mutate<any>("PATCH", `/api/vendors/${id}`, data),
  deleteVendor: (id: number) => mutate<void>("DELETE", `/api/vendors/${id}`),

  createNewsItem: (data: any) => mutate<any>("POST", "/api/news", data),
  updateNewsItem: (id: number, data: any) => mutate<any>("PATCH", `/api/news/${id}`, data),
  deleteNewsItem: (id: number) => mutate<void>("DELETE", `/api/news/${id}`),

  createGap: (data: any) => mutate<any>("POST", "/api/gaps", data),
  updateGap: (id: number, data: any) => mutate<any>("PATCH", `/api/gaps/${id}`, data),
  deleteGap: (id: number) => mutate<void>("DELETE", `/api/gaps/${id}`),

  createCompetitive: (data: any) => mutate<any>("POST", "/api/competitive", data),
  updateCompetitive: (id: number, data: any) => mutate<any>("PATCH", `/api/competitive/${id}`, data),
  deleteCompetitive: (id: number) => mutate<void>("DELETE", `/api/competitive/${id}`),

  createGtm: (data: any) => mutate<any>("POST", "/api/gtm", data),
  updateGtm: (id: number, data: any) => mutate<any>("PATCH", `/api/gtm/${id}`, data),
  deleteGtm: (id: number) => mutate<void>("DELETE", `/api/gtm/${id}`),
};
