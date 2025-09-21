"use client";

import { useEffect } from 'react';
import { useAuthStore } from '@/store';

interface Props {
  children: React.ReactNode;
}

export const AuthProvider = ({ children }: Props) => {
  const verificarSesion = useAuthStore((state) => state.verificarSesion);

  useEffect(() => {
    // Verificar sesión al cargar la aplicación
    verificarSesion();
  }, [verificarSesion]);

  return <>{children}</>;
};