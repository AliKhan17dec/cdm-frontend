// lib/api.ts
export const API_URL = process.env.NEXT_PUBLIC_API_URL;

// REGISTER
export async function registerDealer(data: { name: string; email: string; password: string }) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(error);
  }

  return res.json();
}

// LOGIN
export async function loginDealer(data: { email: string; password: string }) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(error);
  }

  return res.json(); // { access_token: string }
}

// GET DEALER PROFILE
export async function getDealerProfile(token: string) {
  const res = await fetch(`${API_URL}/dealer/profile`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(error);
  }

  const data = await res.json();
  console.log("Dealer profile response:", data); // ✅ Useful for debugging
  return data; // should be { id, name, email }
}

export async function submitListing(data: any, token: string) {
  const res = await fetch(`${API_URL}/listing`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(error);
  }

  return res.json();
}
