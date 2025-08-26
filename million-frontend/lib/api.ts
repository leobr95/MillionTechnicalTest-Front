import type { Paged, PropertyDto } from './types';

const base = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:5172';

export async function fetchProperties(params: {
  name?: string; address?: string; minPrice?: number; maxPrice?: number;
  page?: number; pageSize?: number;
}): Promise<Paged<PropertyDto>> {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
  });
  const res = await fetch(`${base}/api/Properties?${qs.toString()}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch properties');
  return res.json();
}

export async function fetchProperty(id: string): Promise<PropertyDto> {
  const res = await fetch(`${base}/api/Properties/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Property not found');
  return res.json();
}
