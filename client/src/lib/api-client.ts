import { config } from "@/config";
import { authService } from "@/services/auth";

const API_BASE_URL = config.apiBaseUrl;

export class ApiError extends Error {
  status?: number;
  data?: unknown;

  constructor(message: string, status?: number, data?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

// should be added to all request headers
const addAuthHeaders = (
  headers: Record<string, string> = {},
): Record<string, string> => {
  const token = authService.getStoredToken();

  if (token) {
    return {
      ...headers,
      Authorization: `Bearer ${token}`,
    };
  }

  return headers;
};

const handleAuthResponse = async (response: Response) => {
  if (!response.ok) {
    let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
    let errorData;

    try {
      errorData = await response.json();
      if (errorData.message) {
        errorMessage = errorData.message;
      }
    } catch {
      // USE STATUS TEXT
    }

    if (response.status === 401 || response.status === 403) {
      authService.removeStoredToken();

      if (typeof window !== "undefined") {
        // implement failsafe if we encounter an unauthorized event
        window.dispatchEvent(new CustomEvent("auth:unauthorized"));
      }
    }

    throw new ApiError(errorMessage, response.status, errorData);
  }

  return response.json();
};

// Used for all requests in api services
export const apiClient = {
  get: async <T>(url: string, options: RequestInit = {}): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...addAuthHeaders(options.headers as Record<string, string>),
      },
    });

    return handleAuthResponse(response);
  },

  post: async <T>(
    url: string,
    data?: unknown,
    options: RequestInit = {},
  ): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...addAuthHeaders(options.headers as Record<string, string>),
      },
      body: data ? JSON.stringify(data) : undefined,
    });

    return handleAuthResponse(response);
  },

  put: async <T>(
    url: string,
    data?: unknown,
    options: RequestInit = {},
  ): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...addAuthHeaders(options.headers as Record<string, string>),
      },
      body: data ? JSON.stringify(data) : undefined,
    });

    return handleAuthResponse(response);
  },

  delete: async <T>(url: string, options: RequestInit = {}): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        ...addAuthHeaders(options.headers as Record<string, string>),
      },
    });

    return handleAuthResponse(response);
  },

  // raw fetch with interceptors if any custom requests are needed
  fetch: async (url: string, options: RequestInit = {}): Promise<Response> => {
    return fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...addAuthHeaders(options.headers as Record<string, string>),
      },
    });
  },
};
