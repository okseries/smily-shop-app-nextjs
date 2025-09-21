import { apiClient } from './api';
import { CreateUsuario, LoginRequest, LoginResponse, Usuario } from '@/interfaces';

export const authService = {
  // Registrar nuevo usuario
  async registrarUsuario(datosUsuario: CreateUsuario): Promise<{ message: string }> {
    try {
      const response = await apiClient.post('/usuario/register', datosUsuario);
      return response.data;
    } catch (error: any) {
      console.error('Error al registrar usuario:', error);
      throw new Error(error.response?.data?.message || 'Error al registrar usuario');
    }
  },

  // Iniciar sesión
  async iniciarSesion(credenciales: LoginRequest): Promise<LoginResponse> {
    try {
      const response = await apiClient.post<LoginResponse>('/usuario/login', credenciales);
      
      // Guardar token y datos del usuario en localStorage
      localStorage.setItem('auth-token', response.data.token);
      localStorage.setItem('usuario', JSON.stringify(response.data.usuario));
      
      return response.data;
    } catch (error: any) {
      console.error('Error al iniciar sesión:', error);
      throw new Error(error.response?.data?.message || 'Credenciales incorrectas');
    }
  },

  // Cerrar sesión
  cerrarSesion(): void {
    localStorage.removeItem('auth-token');
    localStorage.removeItem('usuario');
  },

  // Obtener usuario actual del localStorage
  obtenerUsuarioActual(): Usuario | null {
    try {
      const usuarioData = localStorage.getItem('usuario');
      return usuarioData ? JSON.parse(usuarioData) : null;
    } catch (error) {
      console.error('Error al obtener usuario actual:', error);
      return null;
    }
  },

  // Verificar si el usuario está autenticado
  estaAutenticado(): boolean {
    const token = localStorage.getItem('auth-token');
    const usuario = this.obtenerUsuarioActual();
    return !!(token && usuario);
  },

  // Obtener token de autenticación
  obtenerToken(): string | null {
    return localStorage.getItem('auth-token');
  }
};