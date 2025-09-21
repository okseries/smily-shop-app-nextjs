"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { OrdenDetalle } from '@/interfaces';
import { ordenService } from '@/services';
import { useAuthStore } from '@/store';
import { PaymentForm, PaymentStatus } from '@/components';

export default function PaymentPage() {
  const params = useParams();
  const router = useRouter();
  const ordenId = Number(params.id);
  
  const [orden, setOrden] = useState<OrdenDetalle | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mostrarPago, setMostrarPago] = useState(true);
  
  const { estaAutenticado, estaHidratado } = useAuthStore();

  useEffect(() => {
    if (!estaHidratado) return;
    
    if (!estaAutenticado) {
      router.push('/auth/login');
      return;
    }

    if (!ordenId || isNaN(ordenId)) {
      setError('ID de orden inválido');
      setCargando(false);
      return;
    }

    cargarOrden();
  }, [ordenId, estaAutenticado, estaHidratado, router]);

  const cargarOrden = async () => {
    try {
      setCargando(true);
      setError(null);
      
      const response = await ordenService.getMyOrderById(ordenId);
      setOrden(response.orden);
    } catch (error: any) {
      setError(error.message || 'Error al cargar la orden');
    } finally {
      setCargando(false);
    }
  };

  const manejarPagoCompletado = (resultado: any) => {
    console.log('Pago completado:', resultado);
    setMostrarPago(false);
    
    // Redirigir a la página de confirmación después de un breve delay
    setTimeout(() => {
      router.push(`/orders/${ordenId}/confirmation`);
    }, 2000); // 2 segundos para que el usuario vea el mensaje de éxito
  };

  const manejarPagoFallido = (error: string) => {
    console.error('Pago fallido:', error);
    // El componente PaymentForm ya maneja la visualización del error
  };

  if (!estaHidratado) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (cargando) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex justify-center items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Cargando orden...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h1 className="text-xl font-semibold text-red-800 mb-2">Error</h1>
            <p className="text-red-600">{error}</p>
            <button
              onClick={() => router.back()}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Volver
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!orden) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h1 className="text-xl font-semibold text-yellow-800 mb-2">Orden no encontrada</h1>
            <p className="text-yellow-600">No se pudo encontrar la orden solicitada.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="text-blue-600 hover:text-blue-800 mb-4 flex items-center"
          >
            ← Volver a la orden
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            Pago de la Orden #{orden.numeroOrden}
          </h1>
          <p className="text-gray-600 mt-1">
            Complete el pago para procesar su orden
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulario de pago */}
          <div className="lg:col-span-2">
            {mostrarPago ? (
              <PaymentForm
                orden={orden}
                onPagoCompletado={manejarPagoCompletado}
                onPagoFallido={manejarPagoFallido}
              />
            ) : (
              <PaymentStatus
                ordenId={orden.id}
                autoRefresh={true}
                onEstadoCambiado={(nuevoEstado) => {
                  console.log('Estado de pago cambiado a:', nuevoEstado);
                }}
              />
            )}
          </div>

          {/* Resumen de la orden */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-8">
              <h2 className="text-lg font-semibold mb-4">Resumen de la Orden</h2>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span>Orden</span>
                  <span className="font-medium">#{orden.numeroOrden}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Fecha</span>
                  <span>{new Date(orden.fecha).toLocaleDateString('es-ES')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Estado</span>
                  <span className="capitalize">{orden.estado}</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>${orden.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>ITEBIS (18%)</span>
                  <span>${orden.itebis.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold text-lg border-t border-gray-200 pt-2">
                  <span>Total</span>
                  <span>${orden.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Items de la orden */}
              <div className="mt-6">
                <h3 className="font-medium mb-3">Productos ({orden.items.length})</h3>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {orden.items.map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <div className="flex-1">
                        <div className="font-medium">{item.productoNombre}</div>
                        <div className="text-gray-500">
                          {item.talla && `Talla: ${item.talla} • `}
                          Cantidad: {item.cantidad}
                        </div>
                      </div>
                      <div className="text-right">
                        <div>${item.subtotal.toFixed(2)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Datos de envío */}
              {orden.datosEnvio && (
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <h3 className="font-medium mb-2">Envío a:</h3>
                  <div className="text-sm text-gray-600">
                    <div>{orden.datosEnvio.nombre}</div>
                    <div>{orden.datosEnvio.direccion}</div>
                    <div>{orden.datosEnvio.ciudad}, {orden.datosEnvio.codigoPostal}</div>
                    <div>{orden.datosEnvio.telefono}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}