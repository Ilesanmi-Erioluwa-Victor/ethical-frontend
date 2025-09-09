export interface ApiError {
  error: string;
  message?: string;
  details?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export interface ScanResult {
  output: string;
  target: string;
  timestamp: string;
  simulated: boolean;
  userId?: string;
  tool?: string;
  toolName?: string;
  note?: string;
}

export interface ScanHistory {
  id: number;
  tool: string;
  toolName: string;
  target: string;
  timestamp: string;
  status: string;
  simulated: boolean;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
}

export interface ApiError {
  error: string;
  message?: string;
  details?: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  loading: boolean;
}
