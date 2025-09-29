export interface LoginResponse {
  token(arg0: string, token: any): unknown;
  user: any;
  message: string;
  access_token: string;
  role: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LogoutResponse {
  message: string;
}
