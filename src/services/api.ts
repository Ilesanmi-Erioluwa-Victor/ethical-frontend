import type {
  AuthResponse,
  ScanHistory,
  ScanResult,
  Tool,
  User,
  ApiError as ApiErrorType,
} from "../types";

const API_BASE_URL = "https://hacking-simulator-backend.onrender.com/api";

class ApiError extends Error {
  status: number;
  details: ApiErrorType;

  constructor(status: number, details: ApiErrorType) {
    super(details.error || `HTTP error! status: ${status}`);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

// Generic API call function
export const apiCall = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const token = localStorage.getItem("token");

  const defaultOptions: RequestInit = {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...defaultOptions,
      ...options,
    });

    const data = (await response.json()) as T | ApiErrorType;

    if (!response.ok) {
      throw new ApiError(response.status, data as ApiErrorType);
    }

    if (response.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    return data as T;
  } catch (error) {
    console.error("API call failed:", error);
    throw error;
  }
};

// Auth endpoints
export const authAPI = {
  login: (email: string, password: string): Promise<AuthResponse> =>
    apiCall<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  register: (
    name: string,
    email: string,
    password: string
  ): Promise<AuthResponse> =>
    apiCall<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    }),

  getProfile: (): Promise<{ user: User }> =>
    apiCall<{ user: User }>("/auth/profile"),
};

// Scan endpoints
export const scanAPI = {
  nmapScan: (target: string): Promise<ScanResult> =>
    apiCall<ScanResult>("/scan/nmap", {
      method: "POST",
      body: JSON.stringify({ target }),
    }),

  sqlmapScan: (target: string): Promise<ScanResult> =>
    apiCall<ScanResult>("/scan/sqlmap", {
      method: "POST",
      body: JSON.stringify({ target }),
    }),

  toolScan: (tool: string, target: string): Promise<ScanResult> =>
    apiCall<ScanResult>(`/scan/${tool}`, {
      method: "POST",
      body: JSON.stringify({ target }),
    }),

  getHistory: (): Promise<{ history: ScanHistory[]; note?: string }> =>
    apiCall<{ history: ScanHistory[]; note?: string }>("/scan/history"),

  getTools: (): Promise<{ tools: Tool[] }> =>
    apiCall<{ tools: Tool[] }>("/scan/tools"),
};

// Health check
export const healthCheck = (): Promise<{
  status: string;
  timestamp: string;
  uptime: number;
}> => apiCall<{ status: string; timestamp: string; uptime: number }>("/health");
