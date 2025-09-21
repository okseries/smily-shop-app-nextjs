"use client";

import { useEffect, useState } from 'react';
import { 
  PagoDetalle,
  EstadoPago,
  MetodoPago,
  LABELS_ESTADO_PAGO,
  LABELS_METODO_PAGO,
  ICONOS_METODO_PAGO,
  COLORES_ESTADO_PAGO
} from '@/interfaces';
import { useProcesarPago } from '@/services';

interface PaymentStatusProps {
  ordenId: number;
  autoRefresh?: boolean;
  refreshInterval?: number; // en milisegundos
  onEstadoCambiado?: (nuevoEstado: EstadoPago) => void;
}

export function PaymentStatus({ 
  ordenId, 
  autoRefresh = false, 
  refreshInterval = 5000,
  onEstadoCambiado 
}: PaymentStatusProps) {
  const [pago, setPago] = useState<PagoDetalle | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [ultimaActualizacion, setUltimaActualizacion] = useState<Date>(new Date());

  const { consultarEstado, obtenerColorEstado, obtenerIconoMetodo } = useProcesarPago();

  const cargarEstadoPago = async () => {
    try {
      setCargando(true);
      setError(null);
      
      const estadoPago = await consultarEstado(ordenId);
      
      if (estadoPago) {
        const estadoAnterior = pago?.estado;
        setPago(estadoPago);
        setUltimaActualizacion(new Date());
        
        // Notificar cambio de estado si es diferente
        if (estadoAnterior && estadoAnterior !== estadoPago.estado) {
          onEstadoCambiado?.(estadoPago.estado);
        }
      } else {
        setPago(null);
      }
    } catch (error: any) {
      setError(error.message || 'Error al consultar el estado del pago');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarEstadoPago();
  }, [ordenId]);

  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      cargarEstadoPago();
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, ordenId]);

  const obtenerIconoEstado = (estado: EstadoPago): string => {
    const iconos: Record<EstadoPago, string> = {
      pendiente: '⏳',
      procesando: '🔄',
      completado: '✅',
      fallido: '❌',
      cancelado: '🚫',
      reembolsado: '💰'
    };
    return iconos[estado] || '❓';
  };

  const obtenerDescripcionEstado = (estado: EstadoPago): string => {
    const descripciones: Record<EstadoPago, string> = {
      pendiente: 'El pago está pendiente de procesamiento',
      procesando: 'El pago se está procesando en este momento',
      completado: 'El pago se ha completado exitosamente',
      fallido: 'El pago no pudo ser procesado',
      cancelado: 'El pago ha sido cancelado',
      reembolsado: 'El pago ha sido reembolsado'
    };
    return descripciones[estado] || 'Estado desconocido';
  };

  const formatearFecha = (fecha: string): string => {
    return new Date(fecha).toLocaleString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (cargando && !pago) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-3 text-gray-600">Cargando estado del pago...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-center">
          <div className="text-2xl mr-3">⚠️</div>
          <div>
            <h3 className="font-medium text-red-800 mb-1">Error al cargar el estado del pago</h3>
            <p className="text-sm text-red-600">{error}</p>
          </div>
        </div>
        <button
          onClick={cargarEstadoPago}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Reintentar
        </button>
      </div>
    );
  }

  if (!pago) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <div className="flex items-center">
          <div className="text-2xl mr-3">📝</div>
          <div>
            <h3 className="font-medium text-gray-800 mb-1">Sin información de pago</h3>
            <p className="text-sm text-gray-600">
              No se ha registrado ningún pago para esta orden aún.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const colorEstado = obtenerColorEstado(pago.estado);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Estado del Pago</h3>
        {autoRefresh && (
          <div className="flex items-center text-xs text-gray-500">
            <div className="animate-pulse h-2 w-2 bg-green-500 rounded-full mr-2"></div>
            Actualizándose automáticamente
          </div>
        )}
      </div>

      {/* Estado principal */}
      <div 
        className="flex items-center p-4 rounded-lg mb-4"
        style={{ backgroundColor: `${colorEstado}20`, borderColor: colorEstado }}
      >
        <div className="text-3xl mr-4">{obtenerIconoEstado(pago.estado)}</div>
        <div>
          <h4 className="font-semibold text-lg" style={{ color: colorEstado }}>
            {LABELS_ESTADO_PAGO[pago.estado]}
          </h4>
          <p className="text-sm text-gray-600">
            {obtenerDescripcionEstado(pago.estado)}
          </p>
        </div>
      </div>

      {/* Detalles del pago */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-gray-700">Método de Pago</label>
            <div className="flex items-center mt-1">
              <span className="text-lg mr-2">{obtenerIconoMetodo(pago.metodoPago)}</span>
              <span className="text-gray-900">{LABELS_METODO_PAGO[pago.metodoPago]}</span>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Monto</label>
            <div className="text-lg font-semibold text-gray-900 mt-1">
              ${pago.monto.toFixed(2)}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-gray-700">Fecha de Pago</label>
            <div className="text-gray-900 mt-1">
              {formatearFecha(pago.fechaPago)}
            </div>
          </div>

          {pago.numeroTransaccion && (
            <div>
              <label className="text-sm font-medium text-gray-700">Número de Transacción</label>
              <div className="text-gray-900 mt-1 font-mono text-sm bg-gray-50 p-2 rounded border">
                {pago.numeroTransaccion}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Acciones según el estado */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        {pago.estado === 'fallido' && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-sm text-red-800">
              <strong>El pago no pudo ser procesado.</strong> Puede intentar con otro método de pago o contactar con soporte.
            </p>
          </div>
        )}

        {pago.estado === 'pendiente' && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <p className="text-sm text-yellow-800">
              <strong>Pago pendiente.</strong> {
                ['transferencia', 'efectivo'].includes(pago.metodoPago)
                  ? 'Complete el pago siguiendo las instrucciones recibidas.'
                  : 'El pago se está procesando.'
              }
            </p>
          </div>
        )}

        {pago.estado === 'completado' && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <p className="text-sm text-green-800">
              <strong>¡Pago completado!</strong> Su orden será procesada y enviada pronto.
            </p>
          </div>
        )}

        {pago.estado === 'reembolsado' && (
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
            <p className="text-sm text-orange-800">
              <strong>Pago reembolsado.</strong> El reembolso será procesado en los próximos días hábiles.
            </p>
          </div>
        )}
      </div>

      {/* Información de última actualización */}
      <div className="mt-4 text-xs text-gray-500 text-center">
        Última actualización: {ultimaActualizacion.toLocaleTimeString('es-ES')}
        {!autoRefresh && (
          <button
            onClick={cargarEstadoPago}
            className="ml-2 text-blue-600 hover:text-blue-800 underline"
            disabled={cargando}
          >
            {cargando ? 'Actualizando...' : 'Actualizar'}
          </button>
        )}
      </div>
    </div>
  );
}