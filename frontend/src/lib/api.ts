const API_URL = process.env.NEXT_PUBLIC_API_URL;

// ------------------------
// GET
// ------------------------
export async function apiGet(path: string) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}${path}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) throw new Error(`GET error ${res.status}`);
  return res.json();
}

// ------------------------
// POST
// ------------------------
export async function apiPost(path: string, body: any) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(`POST error ${res.status}`);
  return res.json();
}

// ------------------------
// PATCH
// ------------------------
export async function apiPatch(path: string, body: any) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}${path}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(`PATCH error ${res.status}`);
  return res.json();
}

// ------------------------
// DELETE
// ------------------------
export async function apiDelete(path: string) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}${path}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error(`DELETE error ${res.status}`);
  return res.json();
}
