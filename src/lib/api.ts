export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface VolunteerPayload {
  name: string;
  email: string;
  area: string;
  motivation: string;
}

export interface DonationPayload {
  name: string;
  email: string;
  amount: number;
  method: string;
  message?: string;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const safeParse = <T>(value: string | null, fallback: T): T => {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
};

const saveToLocalStorage = <T>(key: string, item: T) => {
  const list = safeParse<T[]>(localStorage.getItem(key), []);
  localStorage.setItem(key, JSON.stringify([...list, item]));
};

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

const callApi = async (path: string, body: object, token?: string) => {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["x-admin-token"] = token;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data?.error || "API request failed");
  }

  return response.json();
};

const fetchJson = async (path: string, token?: string) => {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["x-admin-token"] = token;

  const response = await fetch(`${API_BASE_URL}${path}`, { headers });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data?.error || "API request failed");
  }

  return response.json();
};

export const sendContactMessage = async (payload: ContactPayload) => {
  try {
    const result = await callApi("/api/contact", payload);
    return result;
  } catch (err) {
    // fallback local for ambientes offline
    await delay(500);
    const record = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...payload };
    saveToLocalStorage<ContactPayload & { id: string; createdAt: string }>("hevel_contact_messages", record);
    return record;
  }
};

export const submitVolunteerRequest = async (payload: VolunteerPayload) => {
  try {
    const result = await callApi("/api/volunteer", payload);
    return result;
  } catch (err) {
    // fallback local
    await delay(500);
    const record = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: "pending", ...payload };
    saveToLocalStorage<VolunteerPayload & { id: string; createdAt: string; status: string }>("hevel_volunteer_requests", record);
    return record;
  }
};

export const submitDonation = async (payload: DonationPayload) => {
  try {
    const result = await callApi("/api/donate", payload);
    return result;
  } catch (err) {
    await delay(500);
    const record = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: "pending", ...payload };
    saveToLocalStorage<DonationPayload & { id: string; createdAt: string; status: string }>("hevel_donations", record);
    return record;
  }
};

export const adminLogin = async (token: string) => callApi("/admin/login", { token });
export const getAdminDonations = async (token: string) => fetchJson("/admin/donations", token);
export const getAdminMessages = async (token: string) => fetchJson("/admin/messages", token);
export const getAdminVolunteers = async (token: string) => fetchJson("/admin/volunteers", token);

