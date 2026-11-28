import * as SecureStore from "expo-secure-store";

const API_URL = (process.env.EXPO_PUBLIC_API_URL || "https://chudwell-chi.vercel.app").replace(/\/+$/, "");

async function readResponse(response) {
  const text = await response.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    throw new Error("The API returned an invalid response.");
  }
}

async function apiRequest(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, options);
  } catch {
    throw new Error("Could not reach the Chudwell API. Check your internet connection.");
  }
  return { response, data: await readResponse(response) };
}

async function authenticatedRequest(path, options = {}) {
  const token = await SecureStore.getItemAsync("access_token");
  if (!token) throw new Error("Please log in.");

  const { response, data } = await apiRequest(path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });
  if (response.status === 401) {
    await SecureStore.deleteItemAsync("access_token");
    throw new Error("Session expired. Please log in again.");
  }
  if (!response.ok) throw new Error(data.error || "The request could not be completed.");
  return data;
}

export async function login(identifier, password) {
  const { response, data } = await apiRequest("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ identifier, password }),
  });
  if (!response.ok) throw new Error(data.error || "Login failed.");
  await SecureStore.setItemAsync("access_token", data.token);
  return data.user;
}

export async function register(username, email, password, name) {
  const { response, data } = await apiRequest("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password, name }),
  });
  if (!response.ok) throw new Error(data.error || "Registration failed.");
  await SecureStore.setItemAsync("access_token", data.token);
  return data.user;
}

export function getMe() {
  return authenticatedRequest("/api/me");
}

export function getBooks(query = "") {
  return apiRequest(`/api/books?q=${encodeURIComponent(query)}`).then(({ response, data }) => {
    if (!response.ok) throw new Error(data.error || "Could not load books.");
    return data;
  });
}

export function getNotifications() {
  return authenticatedRequest("/api/notifications");
}


export async function logout() {
  await SecureStore.deleteItemAsync("access_token");
}
