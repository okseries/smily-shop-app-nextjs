"use client";

import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation';
import clsx from 'clsx';

import { useCartStore, useAuthStore } from "@/store";
import { currencyFormat } from '@/utils';
import { ordenService } from '@/services';
import { CrearOrden } from '@/interfaces';

export const PlaceOrder = () => {
  const router = useRouter();
  const [loaded, setLoaded] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { obtenerTotalArticulos, obtenerResumenInformacion, carrito, limpiarCarrito } = useCartStore();
  const { usuario } = useAuthStore();
  const { subTotal, itebis, total, articulosEnCarrito } = obtenerResumenInformacion();

  useEffect(() => {
    setLoaded(true);
  }, []);

  const onPlaceOrder = async () => {
    if (!usuario) {
      router.push('/auth/login');
      return;
    }

    if (carrito.length === 0) {
      setError('El carrito está vacío');
      return;
    }

    setIsPlacingOrder(true);
    setError(null);

    try {
      // Debug: verificar datos del usuario
      console.log('Usuario actual:', usuario);
      console.log('ID del usuario:', usuario.id);
      
      // Crear la orden
      const ordenData: CrearOrden = {
        subtotal: subTotal,
        itebis: itebis,
        total: total,
        items: carrito.map(item => ({
          productoId: item.id,
          productoTallaId: item.tallaId || undefined, // Usar el ID de talla almacenado en el carrito
          cantidad: item.cantidad,
          precio: item.precio
        })),
        pago: {
          metodoPago: "tarjeta",
          monto: total,
          datosPago: "Pago simplificado"
        },
        datosEnvio: {
          nombre: usuario.nombre,
          telefono: usuario.telefono,
          direccion: usuario.direccion,
          ciudad: "Santo Domingo",
          codigoPostal: "10101",
          notas: "Entrega estándar"
        }
      };

      console.log('Datos de la orden a enviar:', ordenData);

      const result = await ordenService.createOrder(ordenData);
      
      console.log('Orden creada exitosamente:', result);
      
      // Limpiar carrito después de crear la orden exitosamente
      limpiarCarrito();
      
      // Redirigir directamente a la página de pago de la orden creada
      router.push(`/orders/${result.id}/payment`);
      
    } catch (err: any) {
      console.error('Error al crear orden:', err);
      setError(err.message || 'Error al procesar la orden');
    } finally {
      setIsPlacingOrder(false);
    }
  };

  if (!loaded) {
    return <p>Cargando...</p>;
  }

  return (
    <div className="bg-white rounded-xl shadow-xl p-7">
      <h2 className="text-2xl mb-2">Dirección de entrega</h2>
      <div className="mb-10">
        <p className="text-xl">{usuario?.nombre || 'Usuario'}</p>
        <p>{usuario?.direccion || 'Dirección no especificada'}</p>
        <p>10101</p>
        <p>Santo Domingo, República Dominicana</p>
        <p>{usuario?.telefono || 'Teléfono no especificado'}</p>
      </div>

      {/* Divider */}
      <div className="w-full h-0.5 rounded bg-gray-200 mb-10" />

      <h2 className="text-2xl mb-2">Resumen de orden</h2>

      <div className="grid grid-cols-2">
        <span>No. Productos</span>
        <span className="text-right">
          {articulosEnCarrito === 1 ? "1 artículo" : `${articulosEnCarrito} artículos`}
        </span>

        <span>Subtotal</span>
        <span className="text-right">{currencyFormat(subTotal)}</span>

        <span>ITEBIS (18%)</span>
        <span className="text-right">{currencyFormat(itebis)}</span>

        <span className="mt-5 text-2xl">Total:</span>
        <span className="mt-5 text-2xl text-right">
          {currencyFormat(total)}
        </span>
      </div>

      <div className="mt-5 mb-2 w-full">
        {error && (
          <div className="mb-3 p-2 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        <p className="mb-5">
          <span className="text-xs">
            Al hacer clic en &quot;Crear orden y proceder al pago&quot;, aceptas nuestros{" "}
            <a href="#" className="underline">
              términos y condiciones
            </a>{" "}
            y{" "}
            <a href="#" className="underline">
              política de privacidad
            </a>
            . Serás redirigido a la página de pago para completar tu orden.
          </span>
        </p>

        <button
          onClick={onPlaceOrder}
          disabled={isPlacingOrder || carrito.length === 0}
          className={clsx(
            "btn-primary",
            {
              "opacity-50 cursor-not-allowed": isPlacingOrder || carrito.length === 0
            }
          )}
        >
          {isPlacingOrder ? 'Creando orden...' : 'Crear orden y proceder al pago 💳'}
        </button>
      </div>
    </div>
  );
};
