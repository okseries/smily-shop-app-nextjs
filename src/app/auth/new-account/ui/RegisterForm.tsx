"use client";

import clsx from 'clsx';
import Link from 'next/link';
import { SubmitHandler, useForm } from 'react-hook-form';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { authService } from '@/services';
import { CreateUsuario } from '@/interfaces';

type FormInputs = {
  nombre: string;
  telefono: string;
  correo: string;
  password: string;
  direccion: string;
}

export const RegisterForm = () => {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormInputs>();

  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const usuarioData: CreateUsuario = {
        ...data,
        roleId: 2 // Cliente por defecto
      };

      await authService.registrarUsuario(usuarioData);
      
      // Redirigir al login después del registro exitoso
      router.push('/auth/login?message=Usuario registrado exitosamente');
    } catch (error: any) {
      setErrorMessage(error.message || 'Error al registrar usuario');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">

      <label htmlFor="nombre">Nombre completo</label>
      <input
        className={clsx(
          "px-5 py-2 border bg-gray-200 rounded mb-5",
          {
            'border-red-500': errors.nombre
          }
        )}
        type="text"
        {...register('nombre', { required: 'El nombre es obligatorio' })}
      />
      {errors.nombre && (
        <span className="text-red-500 text-sm mb-2">{errors.nombre.message}</span>
      )}

      <label htmlFor="telefono">Teléfono</label>
      <input
        className={clsx(
          "px-5 py-2 border bg-gray-200 rounded mb-5",
          {
            'border-red-500': errors.telefono
          }
        )}
        type="tel"
        {...register('telefono', { required: 'El teléfono es obligatorio' })}
      />
      {errors.telefono && (
        <span className="text-red-500 text-sm mb-2">{errors.telefono.message}</span>
      )}

      <label htmlFor="correo">Correo electrónico</label>
      <input
        className={clsx(
          "px-5 py-2 border bg-gray-200 rounded mb-5",
          {
            'border-red-500': errors.correo
          }
        )}
        type="email"
        {...register('correo', { 
          required: 'El correo es obligatorio',
          pattern: {
            value: /\S+@\S+\.\S+/,
            message: 'Formato de correo inválido'
          }
        })}
      />
      {errors.correo && (
        <span className="text-red-500 text-sm mb-2">{errors.correo.message}</span>
      )}

      <label htmlFor="password">Contraseña</label>
      <input
        className={clsx(
          "px-5 py-2 border bg-gray-200 rounded mb-5",
          {
            'border-red-500': errors.password
          }
        )}
        type="password"
        {...register('password', { 
          required: 'La contraseña es obligatoria',
          minLength: {
            value: 6,
            message: 'La contraseña debe tener al menos 6 caracteres'
          }
        })}
      />
      {errors.password && (
        <span className="text-red-500 text-sm mb-2">{errors.password.message}</span>
      )}

      <label htmlFor="direccion">Dirección</label>
      <input
        className={clsx(
          "px-5 py-2 border bg-gray-200 rounded mb-5",
          {
            'border-red-500': errors.direccion
          }
        )}
        type="text"
        {...register('direccion', { required: 'La dirección es obligatoria' })}
      />
      {errors.direccion && (
        <span className="text-red-500 text-sm mb-2">{errors.direccion.message}</span>
      )}

      {errorMessage && (
        <span className="text-red-500 text-sm mb-2">{errorMessage}</span>
      )}

      <button 
        type="submit"
        className={clsx(
          "btn-primary",
          {
            "opacity-50 cursor-not-allowed": isLoading
          }
        )}
        disabled={isLoading}
      >
        {isLoading ? 'Registrando...' : 'Crear cuenta'}
      </button>

      {/* divisor line */}
      <div className="flex items-center my-5">
        <div className="flex-1 border-t border-gray-500"></div>
        <div className="px-2 text-gray-800">O</div>
        <div className="flex-1 border-t border-gray-500"></div>
      </div>

      <Link href="/auth/login" className="btn-secondary text-center">
        ¿Ya tienes cuenta? Ingresar
      </Link>
    </form>
  );
};