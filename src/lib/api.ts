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
export async function getDealerProfile(token) {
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
  // Map profileImage to logo for your frontend state
  return {
    ...data,
    logo: data.profileImage || "",
  };
}

export async function updateDealerProfile(data, token) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/dealer/profile`, {
    method: "PATCH",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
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

// GET ALL LISTINGS (Public - No Token Needed)
export async function fetchAllListings() {
  const res = await fetch(`${API_URL}/listing`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    cache: "no-store", // Always fetches fresh data, disables Next.js cache
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(error);
  }

  return res.json(); // Returns array of listings
}

// GET SINGLE LISTING BY ID (Public - No Token Needed)
export async function fetchListingById(id: string) {
  const res = await fetch(`${API_URL}/listing/${id}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
    cache: "no-store",
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(error);
  }

  return res.json(); // Returns one listing object
}

// Fetch dealer's own listings
export async function fetchMyListings(token: string) {
  const res = await fetch(`${API_URL}/listing/my-listings`, {
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    }
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Delete a listing
export async function deleteListing(id: string, token: string) {
  const res = await fetch(`${API_URL}/listing/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    }
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Update a listing
export async function updateListing(id: string, data: any, token: string) {
  const res = await fetch(`${API_URL}/listing/${id}`, {
    method: "PATCH",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
