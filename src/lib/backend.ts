export type Product = {
  id: string; name: string; slug: string; size: string; description: string;
  price: number; stock: number; image_url: string | null; is_active: boolean; sort_order: number;
};

export type Order = {
  id: string; order_number: string; customer_name: string; customer_phone: string;
  customer_email: string | null; shipping_address: string; note: string | null;
  status: string; total: number; created_at: string;
};

export type SiteContent = {
  id: string; section: string; content_key: string; value: string;
  content_type: 'text' | 'textarea' | 'image' | 'url'; label: string; sort_order: number;
};

const url = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, '');
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const tokenKey = 'aqua_admin_session';

export const backendReady = Boolean(url && key);

function authToken() {
  if (typeof window === 'undefined') return null;
  try { return JSON.parse(localStorage.getItem(tokenKey) || 'null')?.access_token as string | undefined; }
  catch { return null; }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!url || !key) throw new Error('ยังไม่ได้เชื่อม Lovable Cloud / Supabase');
  const response = await fetch(`${url}${path}`, {
    ...init,
    headers: { apikey: key, Authorization: `Bearer ${authToken() || key}`, 'Content-Type': 'application/json', ...init.headers },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || body.error_description || body.hint || 'ไม่สามารถดำเนินการได้');
  }
  if (response.status === 204) return undefined as T;
  return response.json();
}

export async function signIn(email: string, password: string) {
  const session = await request<{ access_token: string; refresh_token: string }>('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email, password }) });
  localStorage.setItem(tokenKey, JSON.stringify(session));
  return session;
}

export async function signUp(email: string, password: string, fullName: string) {
  return request('/auth/v1/signup', { method: 'POST', body: JSON.stringify({ email, password, data: { full_name: fullName } }) });
}

export function signOut() { localStorage.removeItem(tokenKey); }
export function hasSession() { return Boolean(authToken()); }
export async function isAdmin() {
  const profiles = await request<{ is_admin: boolean }[]>('/rest/v1/profiles?select=is_admin');
  return profiles.some((profile) => profile.is_admin);
}

export const api = {
  products: () => request<Product[]>('/rest/v1/products?select=*&order=sort_order.asc'),
  orders: () => request<Order[]>('/rest/v1/orders?select=*&order=created_at.desc'),
  content: () => request<SiteContent[]>('/rest/v1/site_content?select=*&order=section.asc,sort_order.asc'),
  insert: <T>(table: string, data: unknown) => request<T[]>(`/rest/v1/${table}`, { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify(data) }),
  update: <T>(table: string, id: string, data: unknown) => request<T[]>(`/rest/v1/${table}?id=eq.${id}`, { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify(data) }),
  remove: (table: string, id: string) => request<void>(`/rest/v1/${table}?id=eq.${id}`, { method: 'DELETE' }),
  placeOrder: (data: { customer_name: string; customer_phone: string; customer_email: string; shipping_address: string; note: string; items: { product_id: string; quantity: number }[] }) =>
    request<string>('/rest/v1/rpc/place_order', { method: 'POST', body: JSON.stringify(data) }),
};

export async function uploadImage(file: File) {
  if (!url || !key) throw new Error('ยังไม่ได้เชื่อม Storage');
  const name = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`;
  const response = await fetch(`${url}/storage/v1/object/website-images/${name}`, {
    method: 'POST', body: file,
    headers: { apikey: key, Authorization: `Bearer ${authToken() || key}`, 'Content-Type': file.type, 'x-upsert': 'true' },
  });
  if (!response.ok) throw new Error('อัปโหลดรูปภาพไม่สำเร็จ');
  return `${url}/storage/v1/object/public/website-images/${name}`;
}
