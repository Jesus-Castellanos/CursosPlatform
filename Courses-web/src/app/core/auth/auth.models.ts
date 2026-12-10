export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  roles: string[];
}

export interface AuthUser {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  roles: string[];
}
