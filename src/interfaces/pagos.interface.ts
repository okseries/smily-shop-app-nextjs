// 💳 Interfaces TypeScript para el Módulo de Pagos
// Basado en la documentación de la API de pagos

// ==============================================
// 🔄 INTERFACES PARA PROCESAR PAGOS
// ==============================================

export interface ProcesarPago {
  metodoPago: MetodoPago;
  monto: number;
  datosPago?: string; // JSON stringificado con datos específicos
  numeroTransaccion?: string; // Opcional, se genera automáticamente
}

export interface ActualizarPago {
  estado: EstadoPago;
  numeroTransaccion?: string;
  motivoFallo?: string; // Solo para estados 'fallido'
  notasAdicionales?: string;
}

export interface RespuestaPago {
  id: number;
  metodoPago: MetodoPago;
  monto: number;
  estado: EstadoPago;
  fechaPago: string; // ISO 8601
  numeroTransaccion?: string;
  ordenNumero: string;
  exitoTransaccion: boolean;
  mensajeResultado: string;
}

export interface PagoDetalle {
  id: number;
  metodoPago: MetodoPago;
  monto: number;
  estado: EstadoPago;
  fechaPago: string;
  numeroTransaccion?: string;
}

// ==============================================
// 🎯 INTERFACES DE RESPUESTA API
// ==============================================

export interface RespuestaProcesarPago {
  message: string;
  pago: RespuestaPago;
}

export interface RespuestaEstadoPago {
  message: string;
  pago: PagoDetalle;
}

export interface ErrorPago {
  error: string;
  codigo?: string;
  detalles?: string;
}

// ==============================================
// 📊 ENUMS Y TIPOS
// ==============================================

export type MetodoPago = 
  | 'tarjeta'
  | 'paypal'
  | 'transferencia'
  | 'efectivo'
  | 'contrareembolso'
  | 'bizum';

export type EstadoPago = 
  | 'pendiente'
  | 'procesando'
  | 'completado'
  | 'fallido'
  | 'cancelado'
  | 'reembolsado';

// ==============================================
// 💳 INTERFACES ESPECÍFICAS POR MÉTODO
// ==============================================

export interface DatosTarjeta {
  numeroTarjeta: string; // Últimos 4 dígitos o enmascarado
  titular: string;
  fechaExpiracion?: string; // MM/YY
  cvv?: string; // No almacenar, solo para procesamiento
}

export interface DatosPayPal {
  email: string;
  paypalOrderId?: string;
  descripcion?: string;
}

export interface DatosTransferencia {
  banco: string;
  cuenta: string; // Enmascarada
  referencia?: string;
  concepto?: string;
}

export interface DatosBizum {
  telefono: string;
  concepto?: string;
}

export interface DatosEfectivo {
  puntoVenta?: string;
  referencia?: string;
  cajero?: string;
}

export interface DatosContraReembolso {
  instrucciones?: string;
  contactoEntrega?: string;
}

// ==============================================
// 🛠️ UTILIDADES Y CONSTANTES
// ==============================================

export const LABELS_METODO_PAGO: Record<MetodoPago, string> = {
  tarjeta: 'Tarjeta de Crédito/Débito',
  paypal: 'PayPal',
  transferencia: 'Transferencia Bancaria',
  efectivo: 'Efectivo',
  contrareembolso: 'Contra Reembolso',
  bizum: 'Bizum',
};

export const LABELS_ESTADO_PAGO: Record<EstadoPago, string> = {
  pendiente: 'Pendiente',
  procesando: 'Procesando',
  completado: 'Completado',
  fallido: 'Fallido',
  cancelado: 'Cancelado',
  reembolsado: 'Reembolsado',
};

export const ICONOS_METODO_PAGO: Record<MetodoPago, string> = {
  tarjeta: '💳',
  paypal: '🅿️',
  transferencia: '🏦',
  efectivo: '💰',
  contrareembolso: '📦',
  bizum: '📱',
};

export const COLORES_ESTADO_PAGO: Record<EstadoPago, string> = {
  pendiente: '#fbbf24',      // amarillo
  procesando: '#3b82f6',     // azul
  completado: '#10b981',     // verde
  fallido: '#ef4444',        // rojo
  cancelado: '#6b7280',      // gris
  reembolsado: '#f97316',    // naranja
};

// ==============================================
// 🎪 SIMULADORES Y DESARROLLO
// ==============================================

/**
 * Configuración para simuladores de pago
 */
export interface ConfiguracionSimulador {
  tasaExito: number; // 0-1 (porcentaje de éxito)
  tiempoRespuesta: number; // milisegundos
  erroresSimulados: string[];
}

export const SIMULADORES_CONFIG: Record<MetodoPago, ConfiguracionSimulador> = {
  tarjeta: {
    tasaExito: 0.9,
    tiempoRespuesta: 1000,
    erroresSimulados: [
      'Fondos insuficientes',
      'Tarjeta expirada',
      'Banco rechazó la transacción',
      'CVV incorrecto'
    ]
  },
  paypal: {
    tasaExito: 0.95,
    tiempoRespuesta: 1000,
    erroresSimulados: [
      'PayPal: Error en la cuenta o fondos insuficientes'
    ]
  },
  bizum: {
    tasaExito: 0.92,
    tiempoRespuesta: 1000,
    erroresSimulados: [
      'Bizum: Error en la operación o límite excedido'
    ]
  },
  transferencia: {
    tasaExito: 1.0,
    tiempoRespuesta: 500,
    erroresSimulados: []
  },
  efectivo: {
    tasaExito: 1.0,
    tiempoRespuesta: 100,
    erroresSimulados: []
  },
  contrareembolso: {
    tasaExito: 1.0,
    tiempoRespuesta: 100,
    erroresSimulados: []
  }
};

// ==============================================
// 🔧 UTILIDADES DE DESARROLLO
// ==============================================

/**
 * Genera un número de transacción según el método de pago
 */
export function generarNumeroTransaccion(metodoPago: MetodoPago): string {
  const fecha = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.random().toString(36).substring(2, 10).toUpperCase();
  
  const prefijos: Record<MetodoPago, string> = {
    tarjeta: 'TXN',
    paypal: 'PP',
    transferencia: 'TRANS',
    bizum: 'BZ',
    efectivo: 'CASH',
    contrareembolso: 'COD'
  };
  
  return `${prefijos[metodoPago]}-${fecha}-${random}`;
}

/**
 * Valida el formato de datos de pago según el método
 */
export function validarDatosPago(metodoPago: MetodoPago, datosPago: string): boolean {
  try {
    const datos = JSON.parse(datosPago);
    
    switch (metodoPago) {
      case 'tarjeta':
        return datos.numeroTarjeta && datos.titular;
      case 'paypal':
        return datos.email;
      case 'transferencia':
        return datos.banco && datos.cuenta;
      case 'bizum':
        return datos.telefono;
      case 'efectivo':
        return true; // Datos opcionales
      case 'contrareembolso':
        return true; // Datos opcionales
      default:
        return false;
    }
  } catch {
    return false;
  }
}

/**
 * Crea datos de pago tipados para cada método
 */
export class CreadorDatosPago {
  static tarjeta(numeroTarjeta: string, titular: string, fechaExpiracion?: string): string {
    const datos: DatosTarjeta = { numeroTarjeta, titular, fechaExpiracion };
    return JSON.stringify(datos);
  }

  static paypal(email: string, paypalOrderId?: string, descripcion?: string): string {
    const datos: DatosPayPal = { email, paypalOrderId, descripcion };
    return JSON.stringify(datos);
  }

  static transferencia(banco: string, cuenta: string, referencia?: string, concepto?: string): string {
    const datos: DatosTransferencia = { banco, cuenta, referencia, concepto };
    return JSON.stringify(datos);
  }

  static bizum(telefono: string, concepto?: string): string {
    const datos: DatosBizum = { telefono, concepto };
    return JSON.stringify(datos);
  }

  static efectivo(puntoVenta?: string, referencia?: string, cajero?: string): string {
    const datos: DatosEfectivo = { puntoVenta, referencia, cajero };
    return JSON.stringify(datos);
  }

  static contraReembolso(instrucciones?: string, contactoEntrega?: string): string {
    const datos: DatosContraReembolso = { instrucciones, contactoEntrega };
    return JSON.stringify(datos);
  }
}