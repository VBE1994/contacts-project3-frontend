
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const CONTACTS_PATH = import.meta.env.VITE_CONTACTS_PATH;


const CONTACTS_URL = `${API_BASE_URL}${CONTACTS_PATH}`;


export function getId(contact) {
  return contact?._id || contact?.id;
}

async function handleResponse(res) {

  const contentType = res.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");

  if (!res.ok) {
    const errBody = isJson ? await res.json().catch(() => null) : await res.text().catch(() => "");
    const msg =
      (errBody && (errBody.message || errBody.error)) ||
      (typeof errBody === "string" && errBody.slice(0, 200)) ||
      `Request failed (${res.status})`;
    throw new Error(msg);
  }

  return isJson ? res.json() : res.text();
}

// GET (list)
export async function fetchContacts() {
  const res = await fetch(CONTACTS_URL);
  return handleResponse(res);
}

// POST (create)
export async function createContact(newContact) {
  const res = await fetch(CONTACTS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newContact),
  });
  return handleResponse(res);
}

// PUT (update)
export async function updateContact(id, updatedContact) {
  const res = await fetch(`${CONTACTS_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedContact),
  });
  return handleResponse(res);
}

// DELETE
export async function deleteContact(id) {
  const res = await fetch(`${CONTACTS_URL}/${id}`, { method: "DELETE" });
  return handleResponse(res);
}
