"use client";

import { useState } from 'react';
import Link from "next/link";
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { IoInformationOutline } from "react-icons/io5";
import clsx from 'clsx';

import { authService } from "@/services";
import { useAuthStore } from "@/store";

type FormInputs = {
  correo: string;
  password: string;
};

export const LoginForm = () => {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { iniciarSesion } = useAuthStore();

  const { register, handleSubmit, formState: { errors } } = useForm<FormInputs>();

  const onSubmit = async (data: FormInputs) => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      await iniciarSesion(data.correo, data.password);
      router.replace('/');
    } catch (error: any) {
      setErrorMessage(error.message || 'Error al iniciar sesión');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
      <label htmlFor="correo">Correo electrónico</label>
      <input
        className="px-5 py-2 border bg-gray-200 rounded mb-5"
        type="email"
        {...register('correo', { 
          required: 'Este campo es requerido',
          pattern: {
            value: /\S+@\S+\.\S+/,
            message: 'Formato de correo inválido'
          }
        })}
      />
      {errors.correo && (
        <p className="text-red-500 text-sm mb-2">{errors.correo.message}</p>
      )}

      <label htmlFor="password">Contraseña</label>
      <input
        className="px-5 py-2 border bg-gray-200 rounded mb-5"
        type="password"
        {...register('password', { 
          required: 'Este campo es requerido',
          minLength: {
            value: 6,
            message: 'La contraseña debe tener al menos 6 caracteres'
          }
        })}
      />
      {errors.password && (
        <p className="text-red-500 text-sm mb-2">{errors.password.message}</p>
      )}

      <div
        className="flex h-8 items-end space-x-1"
        aria-live="polite"
        aria-atomic="true"
      >
        {errorMessage && (
          <div className="flex flex-row mb-2">
            <IoInformationOutline className="h-5 w-5 text-red-500" />
            <p className="text-sm text-red-500">
              {errorMessage}
            </p>
          </div>
        )}
      </div>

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
        {isLoading ? 'Iniciando sesión...' : 'Ingresar'}
      </button>

      {/* divisor line */}
      <div className="flex items-center my-5">
        <div className="flex-1 border-t border-gray-500"></div>
        <div className="px-2 text-gray-800">O</div>
        <div className="flex-1 border-t border-gray-500"></div>
      </div>

      <Link href="/auth/new-account" className="btn-secondary text-center">
        Crear una nueva cuenta
      </Link>
    </form>
  );
};
