import * as SecureStore from "expo-secure-store";

<<<<<<< HEAD
const API_URL = (process.env.EXPO_PUBLIC_API_URL || "https://chudwell-chi.vercel.app").replace(/\/+$/, "");
=======
const API_URL = (process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000").replace(/\/+$/, "");
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08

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

<<<<<<< HEAD
=======
export function createBook(book) {
  return authenticatedRequest("/api/books", {
    method: "POST",
    body: JSON.stringify(book),
  });
}

export function updateBook(id, book) {
  return authenticatedRequest(`/api/books/${id}`, {
    method: "PUT",
    body: JSON.stringify(book),
  });
}

export function uploadCover(asset) {
  return SecureStore.getItemAsync("access_token").then(async (token) => {
    if (!token) throw new Error("Please log in.");
    const form = new FormData();
    form.append("cover", {
      uri: asset.uri,
      name: asset.fileName || "cover.jpg",
      type: asset.mimeType || "image/jpeg",
    });
    let response;
    try {
      response = await fetch(`${API_URL}/api/upload/cover`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      });
    } catch {
      throw new Error("Could not reach the Chudwell API. Check your internet connection.");
    }
    const data = await readResponse(response);
    if (!response.ok) throw new Error(data.error || "Cover upload failed.");
    return data.url;
  });
}

export function getWriterRequests() {
  return authenticatedRequest("/api/writer/reader-requests");
}

export function updateReaderRequest(id, status) {
  return authenticatedRequest(`/api/writer/reader-requests/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export function createReaderRequest(bookTitle, requestText) {
  return authenticatedRequest("/api/reader-requests", {
    method: "POST",
    body: JSON.stringify({ bookTitle, requestText }),
  });
}

export function getMyReaderRequests() {
  return authenticatedRequest("/api/reader-requests/mine");
}
>>>>>>> 02a431ea52af0cc216061492119b837157d07a08

export async function logout() {
  await SecureStore.deleteItemAsync("access_token");
}
