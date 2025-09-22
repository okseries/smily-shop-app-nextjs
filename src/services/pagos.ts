import { apiClient } from './api';
import {
  ProcesarPago,
  ActualizarPago,
  RespuestaProcesarPago,
  RespuestaEstadoPago,
  PagoDetalle,
  MetodoPago,
  EstadoPago,
  CreadorDatosPago,
  generarNumeroTransaccion,
  validarDatosPago
} from '@/interfaces';

export const pagoService = {
  // Procesar pago de una orden
  async procesarPago(ordenId: number, datosPago: ProcesarPago): Promise<RespuestaProcesarPago> {
    try {
      // Debug: mostrar datos que se van a enviar
      console.log('🔍 Debug - Procesando pago:');
      console.log('- Orden ID:', ordenId);
      console.log('- Datos del pago:', datosPago);
      
      // Validar datos de pago antes de enviar
      if (datosPago.datosPago && !validarDatosPago(datosPago.metodoPago, datosPago.datosPago)) {
        throw new Error('Los datos de pago no son válidos para el método seleccionado');
      }

      const response = await apiClient.post(`/Orden/${ordenId}/procesar-pago`, datosPago);
      
      console.log('✅ Respuesta exitosa del servidor:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('❌ Error detallado al procesar pago:');
      console.error('- Status:', error.response?.status);
      console.error('- Status Text:', error.response?.statusText);
      console.error('- Data:', error.response?.data);
      console.error('- Headers:', error.response?.headers);
      console.error('- Full error:', error);
      
      // Si es un error de la API, extraer el mensaje
      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      
      if (error.response?.data?.error) {
        throw new Error(error.response.data.error);
      }
      
      throw new Error(error.message || 'Error al procesar el pago');
    }
  },

  // Actualizar estado de un pago
  async actualizarEstadoPago(ordenId: number, datosActualizacion: ActualizarPago): Promise<RespuestaProcesarPago> {
    try {
      const response = await apiClient.put(`/Orden/${ordenId}/pago`, datosActualizacion);
      return response.data;
    } catch (error: any) {
      console.error('Error al actualizar estado de pago:', error);
      
      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      
      throw new Error(error.message || 'Error al actualizar el estado del pago');
    }
  },

  // Consultar estado actual del pago
  async consultarEstadoPago(ordenId: number): Promise<PagoDetalle | null> {
    try {
      const response = await apiClient.get(`/Orden/${ordenId}/pago`);
      const data: RespuestaEstadoPago = response.data;
      return data.pago;
    } catch (error: any) {
      // Si es 404, significa que no hay pago registrado
      if (error.response?.status === 404) {
        return null;
      }
      
      console.error('Error al consultar estado de pago:', error);
      throw new Error(error.response?.data?.message || 'Error al consultar el estado del pago');
    }
  },

  // Método auxiliar para crear datos de pago con tarjeta
  crearDatosTarjeta(numeroTarjeta: string, titular: string, fechaExpiracion?: string): string {
    return CreadorDatosPago.tarjeta(numeroTarjeta, titular, fechaExpiracion);
  },

  // Método auxiliar para crear datos de pago con PayPal
  crearDatosPayPal(email: string, paypalOrderId?: string, descripcion?: string): string {
    return CreadorDatosPago.paypal(email, paypalOrderId, descripcion);
  },

  // Método auxiliar para crear datos de transferencia
  crearDatosTransferencia(banco: string, cuenta: string, referencia?: string, concepto?: string): string {
    return CreadorDatosPago.transferencia(banco, cuenta, referencia, concepto);
  },

  // Método auxiliar para crear datos de Bizum
  crearDatosBizum(telefono: string, concepto?: string): string {
    return CreadorDatosPago.bizum(telefono, concepto);
  },

  // Método auxiliar para crear datos de efectivo
  crearDatosEfectivo(puntoVenta?: string, referencia?: string, cajero?: string): string {
    return CreadorDatosPago.efectivo(puntoVenta, referencia, cajero);
  },

  // Método auxiliar para crear datos de contra reembolso
  crearDatosContraReembolso(instrucciones?: string, contactoEntrega?: string): string {
    return CreadorDatosPago.contraReembolso(instrucciones, contactoEntrega);
  },

  // Verificar si un método de pago requiere procesamiento inmediato
  requiereProcesamientoInmediato(metodoPago: MetodoPago): boolean {
    return ['tarjeta', 'paypal', 'bizum'].includes(metodoPago);
  },

  // Verificar si un método de pago es diferido
  esPagoDiferido(metodoPago: MetodoPago): boolean {
    return ['transferencia', 'efectivo', 'contrareembolso'].includes(metodoPago);
  },

  // Obtener el icono del método de pago
  obtenerIconoMetodo(metodoPago: MetodoPago): string {
    const iconos: Record<MetodoPago, string> = {
      tarjeta: '💳',
      paypal: '🅿️',
      transferencia: '🏦',
      efectivo: '💰',
      contrareembolso: '📦',
      bizum: '📱',
    };
    return iconos[metodoPago] || '💰';
  },

  // Obtener el color del estado de pago
  obtenerColorEstado(estado: EstadoPago): string {
    const colores: Record<EstadoPago, string> = {
      pendiente: '#fbbf24',      // amarillo
      procesando: '#3b82f6',     // azul
      completado: '#10b981',     // verde
      fallido: '#ef4444',        // rojo
      cancelado: '#6b7280',      // gris
      reembolsado: '#f97316',    // naranja
    };
    return colores[estado] || '#6b7280';
  },

  // Generar un número de transacción único
  generarNumeroTransaccion(metodoPago: MetodoPago): string {
    return generarNumeroTransaccion(metodoPago);
  }
};

// Hook personalizado para usar en componentes React
export function useProcesarPago() {
  return {
    procesarPago: pagoService.procesarPago,
    consultarEstado: pagoService.consultarEstadoPago,
    actualizarEstado: pagoService.actualizarEstadoPago,
    
    // Métodos auxiliares
    crearDatosTarjeta: pagoService.crearDatosTarjeta,
    crearDatosPayPal: pagoService.crearDatosPayPal,
    crearDatosTransferencia: pagoService.crearDatosTransferencia,
    crearDatosBizum: pagoService.crearDatosBizum,
    crearDatosEfectivo: pagoService.crearDatosEfectivo,
    crearDatosContraReembolso: pagoService.crearDatosContraReembolso,
    
    // Utilidades
    requiereProcesamientoInmediato: pagoService.requiereProcesamientoInmediato,
    esPagoDiferido: pagoService.esPagoDiferido,
    obtenerIconoMetodo: pagoService.obtenerIconoMetodo,
    obtenerColorEstado: pagoService.obtenerColorEstado,
    generarNumeroTransaccion: pagoService.generarNumeroTransaccion
  };
}