// src/lib/api.ts
export const API_URL = process.env.NEXT_PUBLIC_API_URL as string;

// REGISTER — show the server's exact message (no merging)
export async function registerDealer(data: { name: string; email: string; password: string }) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(data),
  });

  const contentType = res.headers.get('content-type') || '';
  const bodyText = await res.text();
  let bodyJson: any = null;
  if (bodyText && contentType.includes('application/json')) {
    try { bodyJson = JSON.parse(bodyText); } catch {/* ignore parse errors */}
  }

  if (!res.ok) {
    // If the backend sends an error with a message, pass it directly to the frontend
    let msg =
      (bodyJson && (Array.isArray(bodyJson.message) ? bodyJson.message[0] : bodyJson.message)) ||
      (bodyJson && bodyJson.error) ||
      bodyText ||
      '';

    // Handle conflict errors more precisely if no message is present
    if (res.status === 409 && !msg) msg = 'Email or dealer name is already taken';
    if (!msg) msg = `Registration failed (${res.status})`;

    const err: any = new Error(msg);
    err.status = res.status;
    err.data = bodyJson ?? bodyText;
    throw err;
  }

  return bodyJson ?? { ok: true };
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
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(data),
  });

  // Read response once
  const contentType = res.headers.get('content-type') || '';
  const bodyText = await res.text();

  if (res.ok) {
    return bodyText ? JSON.parse(bodyText) : { ok: true };
  }

  // Parse error message
  let message = bodyText;
  if (contentType.includes('application/json')) {
    try {
      const json = JSON.parse(bodyText);
      message = json.message || json.error || bodyText;
    } catch (e) {
      /* fallback */
    }
  }

  const err = new Error(message);
  err.status = res.status;
  err.response = bodyText;
  throw err;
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

// PUBLIC: SINGLE DEALER PROFILE (public, no auth)
export async function fetchDealerPublicProfile(id: string) {
  const res = await fetch(`${API_URL}/dealer/public/${id}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store', // always fetch fresh data
  });

  if (!res.ok) {
    const text = await res.text();
    let message = text;
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      try {
        const json = JSON.parse(text);
        message = json.message || json.error || text;
      } catch { /* ignore parse errors */ }
    }
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }

  return res.json();
}

// Lead Submit
export async function createLead(data: { email: string; phone?: string; name?: string; listingId: string; dealerId: string }) {
  const res = await fetch(`${API_URL}/leads/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    // If the request failed, throw an error with the message returned from the response
    const bodyText = await res.text(); // Read response as text
    throw new Error(bodyText); // Throw the error message
  }

  // If the response is successful, parse and return JSON
  return await res.json();
}

// GET DEALER LEADS (cookie-based, protected route)
export async function fetchDealerLeads() {
  const res = await fetch(`${API_URL}/leads/my-leads`, {
    method: 'GET',
    credentials: 'include', // Include the cookies for authentication
  });

  if (!res.ok) {
    const bodyText = await res.text();
    throw new Error(bodyText); // Throw error if request fails
  }

  // Return the leads for the authenticated dealer
  return await res.json();
}
