
const API_PREFIX = "/api";

export async function apiRequest(
  endpoint: string,
  options: RequestInit = {}
) {
  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  const url = normalizedEndpoint.startsWith("/api/")
    ? normalizedEndpoint
    : `${API_PREFIX}${normalizedEndpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  let result: any;

  try {
    result = await response.json();
  } catch {
    throw new Error("Server mengembalikan response yang tidak valid.");
  }

  if (!response.ok) {
    throw new Error(
      result.message || `Request gagal (${response.status}).`
    );
  }

  return result;
}
