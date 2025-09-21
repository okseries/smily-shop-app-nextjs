import { apiClient } from './api';
import { LoginRequest, LoginResponse, CreateUsuario, Usuario } from '@/interfaces';

export const authService = {
  // Login de usuario
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    try {
      const response = await apiClient.post<LoginResponse>('/usuario/login', credentials);
      
      // Guardar token y usuario en localStorage
      if (response.data.token) {
        localStorage.setItem('auth-token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.usuario));
      }
      
      return response.data;
    } catch (error) {
      console.error('Error en login:', error);
      throw error;
    }
  },

  // Registro de nuevo usuario
  async register(userData: CreateUsuario): Promise<{ message: string }> {
    try {
      const response = await apiClient.post('/usuario/register', {
        ...userData,
        roleId: 2 // Cliente por defecto
      });
      return response.data;
    } catch (error) {
      console.error('Error en registro:', error);
      throw error;
    }
  },

  // Logout
  logout(): void {
    localStorage.removeItem('auth-token');
    localStorage.removeItem('user');
  },

  // Obtener usuario actual del localStorage
  getCurrentUser(): Usuario | null {
    if (typeof window === 'undefined') return null;
    
    try {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error('Error al obtener usuario actual:', error);
      return null;
    }
  },

  // Verificar si el usuario está autenticado
  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    
    const token = localStorage.getItem('auth-token');
    return !!token;
  },

  // Obtener token
  getToken(): string | null {
    if (typeof window === 'undefined') return null;
    
    return localStorage.getItem('auth-token');
  }
};