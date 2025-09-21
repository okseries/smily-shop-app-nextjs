"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { OrdenDetalle } from '@/interfaces';
import { ordenService } from '@/services';
import { useAuthStore } from '@/store';
import { PaymentStatus } from '@/components';
import { currencyFormat } from '@/utils';

export default function OrderConfirmationPage() {
  const params = useParams();
  const router = useRouter();
  const ordenId = Number(params.id);
  
  const [orden, setOrden] = useState<OrdenDetalle | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const { estaAutenticado, estaHidratado, usuario } = useAuthStore();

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

  if (!estaHidratado || cargando) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando confirmación...</p>
        </div>
      </div>
    );
  }

  if (error || !orden) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">❌</div>
            <h1 className="text-xl font-semibold text-red-800 mb-2">Error</h1>
            <p className="text-red-600 mb-4">{error || 'Orden no encontrada'}</p>
            <div className="space-x-4">
              <button
                onClick={() => router.back()}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Volver
              </button>
              <Link
                href="/orders"
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                Ver todas las órdenes
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const esPagoCompletado = orden.pago?.estado === 'completado';

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header de confirmación */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">
            {esPagoCompletado ? '🎉' : '⏳'}
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {esPagoCompletado ? '¡Orden Confirmada!' : 'Orden Creada'}
          </h1>
          <p className="text-lg text-gray-600">
            {esPagoCompletado 
              ? 'Su pago ha sido procesado exitosamente y su orden está siendo preparada.'
              : 'Su orden ha sido creada. Complete el pago para procesar su pedido.'
            }
          </p>
          <div className="mt-4 inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-lg">
            <strong>Orden #{orden.numeroOrden}</strong>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Estado del pago */}
          <div>
            <PaymentStatus
              ordenId={orden.id}
              autoRefresh={!esPagoCompletado}
              onEstadoCambiado={(nuevoEstado) => {
                if (nuevoEstado === 'completado') {
                  cargarOrden(); // Recargar para actualizar la orden
                }
              }}
            />
          </div>

          {/* Resumen de la orden */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Resumen de su Orden</h2>
            
            {/* Información básica */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Fecha de orden</span>
                <span className="font-medium">{new Date(orden.fecha).toLocaleDateString('es-ES')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Cliente</span>
                <span className="font-medium">{orden.usuarioNombre}</span>
              </div>
            </div>

            {/* Totales */}
            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal ({orden.items.length} productos)</span>
                <span>{currencyFormat(orden.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>ITEBIS (18%)</span>
                <span>{currencyFormat(orden.itebis)}</span>
              </div>
              <div className="flex justify-between font-semibold text-lg border-t border-gray-200 pt-2">
                <span>Total</span>
                <span>{currencyFormat(orden.total)}</span>
              </div>
            </div>

            {/* Productos */}
            <div className="mt-6 border-t border-gray-200 pt-4">
              <h3 className="font-medium mb-3">Productos Ordenados</h3>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {orden.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <div className="flex-1">
                      <div className="font-medium">{item.productoNombre}</div>
                      <div className="text-gray-500">
                        {item.talla && `Talla: ${item.talla} • `}
                        Cantidad: {item.cantidad} × {currencyFormat(item.precio)}
                      </div>
                    </div>
                    <div className="text-right font-medium">
                      {currencyFormat(item.subtotal)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Datos de envío */}
            {orden.datosEnvio && (
              <div className="mt-6 border-t border-gray-200 pt-4">
                <h3 className="font-medium mb-2">Información de Envío</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <div><strong>{orden.datosEnvio.nombre}</strong></div>
                  <div>{orden.datosEnvio.direccion}</div>
                  <div>{orden.datosEnvio.ciudad}, {orden.datosEnvio.codigoPostal}</div>
                  <div>📞 {orden.datosEnvio.telefono}</div>
                  {orden.datosEnvio.notas && (
                    <div className="mt-2 p-2 bg-gray-50 rounded text-xs">
                      <strong>Notas:</strong> {orden.datosEnvio.notas}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Acciones */}
        <div className="mt-8 text-center space-y-4">
          {!esPagoCompletado && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-yellow-800 mb-3">
                <strong>⚠️ Acción requerida:</strong> Complete el pago para procesar su orden.
              </p>
              <Link
                href={`/orders/${orden.id}/payment`}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
              >
                💳 Completar Pago - {currencyFormat(orden.total)}
              </Link>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/orders"
              className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
            >
              📋 Ver todas mis órdenes
            </Link>
            <Link
              href="/"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              🛍️ Continuar comprando
            </Link>
          </div>

          {esPagoCompletado && (
            <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-800 text-sm">
                <strong>✅ ¡Gracias por su compra!</strong> Recibirá un email de confirmación y actualizaciones sobre el estado de su envío.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}