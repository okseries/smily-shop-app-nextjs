import { create } from "zustand";

interface EstadoAuth {
  estaAutenticado: boolean;
  usuario: any | null;
  token: string | null;
  estaHidratado: boolean;
  
  iniciarSesion: (usuario: any, token: string) => void;
  cerrarSesion: () => void;
  verificarSesion: () => void;
}

export const useAuthStore = create<EstadoAuth>((set, get) => ({
  estaAutenticado: false,
  usuario: null,
  token: null,
  estaHidratado: false,

  iniciarSesion: (usuario: any, token: string) => {
    // Guardar en localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth-token', token);
      localStorage.setItem('auth-user', JSON.stringify(usuario));
    }
    
    set({
      estaAutenticado: true,
      usuario,
      token,
    });
  },

  cerrarSesion: () => {
    // Limpiar localStorage
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth-token');
      localStorage.removeItem('auth-user');
    }
    
    set({
      estaAutenticado: false,
      usuario: null,
      token: null,
    });
  },

  verificarSesion: () => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth-token');
      const userStr = localStorage.getItem('auth-user');
      
      if (token && userStr) {
        try {
          const usuario = JSON.parse(userStr);
          set({
            estaAutenticado: true,
            usuario,
            token,
            estaHidratado: true,
          });
        } catch (error) {
          console.error('Error al recuperar sesión:', error);
          // Limpiar datos corruptos
          localStorage.removeItem('auth-token');
          localStorage.removeItem('auth-user');
          set({
            estaHidratado: true,
          });
        }
      } else {
        set({
          estaHidratado: true,
        });
      }
    }
  },
}));
