import { apiClient } from '../../../core/config/axios.config';
import { API_CONFIG } from '../../../core/config/api.config';
import type { LoginRequest, LoginResponse } from '../../../core/types/auth.types';

export class AuthService {
  static async login(credentials: LoginRequest): Promise<LoginResponse> {
    try {
      // Convertir a PascalCase para la API .NET
      const payload = {
        Username: credentials.username,
        Password: credentials.password,
        GoogleId: '', // Campo opcional pero requerido por la validación
      };

      console.log('Intentando login con:', payload);
      console.log('URL:', API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.LOGIN);

      const response = await apiClient.post<LoginResponse>(
        API_CONFIG.ENDPOINTS.LOGIN,
        payload
      );

      console.log('Respuesta exitosa:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('Error completo:', error);
      console.error('Response:', error.response);
      console.error('Status:', error.response?.status);
      console.error('Data:', error.response?.data);

      if (error.response?.status === 401) {
        throw new Error('Credenciales inválidas. Por favor, verifica tu usuario y contraseña.');
      }
      if (error.response?.status === 400) {
        const errorDetails = error.response?.data?.errors
          ? Object.values(error.response.data.errors).flat().join(', ')
          : 'Error de validación';
        throw new Error(`Error de validación: ${errorDetails}`);
      }
      if (error.response?.data?.title) {
        throw new Error(`Error: ${error.response.data.title}`);
      }
      throw new Error(`Error al iniciar sesión: ${error.message || 'Por favor, intenta nuevamente.'}`);
    }
  }

  static async logout(): Promise<void> {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  static getStoredToken(): string | null {
    return localStorage.getItem('token');
  }

  static getStoredUser(): LoginResponse | null {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  }

  static saveSession(data: LoginResponse): void {
    localStorage.setItem('token', data.tokengenerate);
    localStorage.setItem('user', JSON.stringify(data));
  }
}
