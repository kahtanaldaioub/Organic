const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

export const API_BASE_URL = apiBaseUrl;
export const SOCKET_URL =
  import.meta.env.VITE_SOCKET_URL ||
  new URL(apiBaseUrl, window.location.origin).origin;
