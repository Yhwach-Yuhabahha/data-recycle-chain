const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

export async function saveRecord(payload) {
  const res = await fetch(`${API_BASE}/api/records`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function getRecord(id) {
  const res = await fetch(`${API_BASE}/api/records/${id}`);
  return res.json();
}
