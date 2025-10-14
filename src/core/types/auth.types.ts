export interface Person {
  $id: string;
  personId: number;
  userId: number;
  firstName: string;
  secondName: string;
  lastName: string;
  secondLastName: string;
  age: string;
  typeIdentificationId: number;
  identification: string;
  medicalRecordId: number;
  createdAt: string;
}

export interface LoginResponse {
  $id: string;
  userId: number;
  username: string;
  password: null | string;
  googleId: string;
  rolId: number;
  tokengenerate: string;
  person: Person;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthError {
  $id: string;
  type: string;
  title: string;
  status: number;
  traceId: string;
}

export interface AuthState {
  user: LoginResponse | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
