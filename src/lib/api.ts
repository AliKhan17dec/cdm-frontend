// src/lib/api.ts
export const API_URL = process.env.NEXT_PUBLIC_API_URL as string;

// REGISTER (cookie not required, but credentials won't hurt)
export async function registerDealer(data: { name: string; email: string; password: string }) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// LOGIN -> server sets HTTP-only cookie
export async function loginDealer(data: { email: string; password: string }) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include', // <-- IMPORTANT
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json(); // { ok: true, user: {...} } (no token needed)
}

// GET DEALER PROFILE (cookie-based)
export async function getDealerProfile() {
  const res = await fetch(`${API_URL}/dealer/profile`, {
    method: 'GET',
    credentials: 'include', // <-- send cookie
  });
  if (!res.ok) throw new Error(await res.text());
  const data = await res.json();
  return { ...data, logo: data.profileImage || "" };
}

// UPDATE DEALER PROFILE (cookie-based)
export async function updateDealerProfile(data: any) {
  const res = await fetch(`${API_URL}/dealer/profile`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: 'include',
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// CREATE LISTING (cookie-based)
export async function submitListing(data: any) {
  const res = await fetch(`${API_URL}/listing`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: 'include',
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// PUBLIC: ALL LISTINGS
export async function fetchAllListings() {
  const res = await fetch(`${API_URL}/listing`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// PUBLIC: SINGLE LISTING
export async function fetchListingById(id: string) {
  const res = await fetch(`${API_URL}/listing/${id}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// MY LISTINGS (cookie-based)
export async function fetchMyListings() {
  const res = await fetch(`${API_URL}/listing/my-listings`, {
    method: 'GET',
    credentials: 'include',
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// DELETE LISTING (cookie-based)
export async function deleteListing(id: string) {
  const res = await fetch(`${API_URL}/listing/${id}`, {
    method: "DELETE",
    credentials: 'include',
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// UPDATE LISTING (cookie-based)
export async function updateListing(id: string, data: any) {
  const res = await fetch(`${API_URL}/listing/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: 'include',
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
