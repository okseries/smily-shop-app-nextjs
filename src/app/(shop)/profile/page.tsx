"use client";

import { useEffect, useState } from 'react';
import { Title } from "@/components";
import { useAuthStore } from '@/store';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const [mounted, setMounted] = useState(false);
  const { usuario, cerrarSesion } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    cerrarSesion();
    router.push('/');
  };

  if (!mounted) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (!usuario) {
    router.push('/auth/login');
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Title title="Mi Perfil" subtitle="Información de tu cuenta" />

      <div className="bg-white shadow-md rounded-lg p-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Nombre</label>
            <p className="mt-1 text-sm text-gray-900">{usuario.nombre}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Correo Electrónico</label>
            <p className="mt-1 text-sm text-gray-900">{usuario.correo}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Teléfono</label>
            <p className="mt-1 text-sm text-gray-900">{usuario.telefono}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Dirección</label>
            <p className="mt-1 text-sm text-gray-900">{usuario.direccion}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Rol</label>
            <p className="mt-1 text-sm text-gray-900">{usuario.rolNombre}</p>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="w-full bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600 transition-colors"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
