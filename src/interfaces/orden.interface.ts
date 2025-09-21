// 🛒 Interfaces TypeScript para el Sistema de Órdenes
// Basado en los DTOs del backend C# .NET

// ==============================================
// 📋 INTERFACES PRINCIPALES DE ORDEN
// ==============================================

/**
 * Interface principal para el detalle completo de una orden
 * Corresponde a OrdenDto en el backend
 */
export interface OrdenDetalle {
  id: number;
  numeroOrden: string;
  userId: number;
  usuarioNombre: string;
  itebis: number;
  subtotal: number;
  total: number;
  fecha: string; // ISO 8601 date string
  estado: EstadoOrden;
  items: ItemOrden[];
  pago: PagoDetalle | null;
  datosEnvio: DatosEnvioDetalle | null;
}

/**
 * Interface para crear una nueva orden
 * Corresponde a CreateOrdenDto en el backend
 */
export interface CrearOrden {
  userId?: number; // Opcional - se obtiene del JWT
  items: CrearItem[];
  subtotal: number;
  itebis: number;
  total: number;
  pago: CrearPago;
  datosEnvio: CrearDatosEnvio;
}

// Alias para compatibilidad con código existente
export interface Orden extends OrdenDetalle {}
export interface CreateOrdenDto extends CrearOrden {}

// ==============================================
// 📦 INTERFACES DE ITEMS
// ==============================================

/**
 * Interface para items dentro de una orden
 * Corresponde a ItemDto en el backend
 */
export interface ItemOrden {
  id: number;
  ordenId: number;
  productoId: number;
  productoNombre: string;
  productoTallaId: number | null;
  talla: string | null;
  precio: number;
  cantidad: number;
  subtotal: number;
}

/**
 * Interface para crear un nuevo item en orden
 * Corresponde a CreateItemDto en el backend
 */
export interface CrearItem {
  productoId: number;
  productoTallaId?: number;
  precio: number;
  cantidad: number;
}

// ==============================================
// 💳 INTERFACES DE PAGO
// ==============================================

/**
 * Interface para el detalle del pago
 * Corresponde a PagoDto en el backend
 */
export interface PagoDetalle {
  id: number;
  metodoPago: MetodoPago;
  monto: number;
  estado: EstadoPago;
  fechaPago: string; // ISO 8601 date string
  numeroTransaccion: string | null;
}

/**
 * Interface para crear un nuevo pago
 * Corresponde a CreatePagoDto en el backend
 */
export interface CrearPago {
  metodoPago: MetodoPago;
  monto: number;
  datosPago?: string;
}

// ==============================================
// 🚚 INTERFACES DE ENVÍO
// ==============================================

/**
 * Interface para los datos de envío
 * Corresponde a DatosEnvioDto en el backend
 */
export interface DatosEnvioDetalle {
  id: number;
  nombre: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  codigoPostal: string;
  notas: string | null;
}

/**
 * Interface para crear datos de envío
 * Corresponde a CreateDatosEnvioDto en el backend
 */
export interface CrearDatosEnvio {
  nombre: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  codigoPostal: string;
  notas?: string;
}

// ==============================================
// 🔄 INTERFACES DE RESPUESTA API
// ==============================================

/**
 * Respuesta estándar para lista de órdenes
 * Para endpoint: GET /api/orden/mis-ordenes
 */
export interface RespuestaMisOrdenes {
  message: string;
  cantidad: number;
  ordenes: OrdenDetalle[];
}

/**
 * Respuesta estándar para detalle de orden
 * Para endpoint: GET /api/orden/mi-orden/{id}
 */
export interface RespuestaDetalleOrden {
  message: string;
  orden: OrdenDetalle;
}

/**
 * Respuesta estándar para crear orden
 * Para endpoint: POST /api/orden
 */
export interface RespuestaCrearOrden {
  id: number;
  message: string;
  numeroOrden: string;
  total: number;
  estado: EstadoOrden;
  userId: number;
}

/**
 * Interface para actualizar estado de orden
 * Corresponde a ActualizarEstadoDto en el backend
 */
export interface ActualizarEstadoOrden {
  estado: EstadoOrden;
}

// Alias para compatibilidad
export interface ActualizarEstadoDto extends ActualizarEstadoOrden {}

// ==============================================
// 📊 ENUMS Y TIPOS
// ==============================================

/**
 * Estados posibles de una orden
 */
export type EstadoOrden = 
  | 'pendiente'
  | 'confirmado'
  | 'procesando'
  | 'enviado'
  | 'entregado'
  | 'cancelado'
  | 'devuelto';

/**
 * Métodos de pago disponibles
 */
export type MetodoPago = 
  | 'tarjeta'
  | 'efectivo'
  | 'transferencia'
  | 'paypal'
  | 'bizum'
  | 'contrareembolso';

/**
 * Estados del pago
 */
export type EstadoPago = 
  | 'pendiente'
  | 'procesando'
  | 'completado'
  | 'fallido'
  | 'cancelado'
  | 'reembolsado';

// ==============================================
// 🎨 INTERFACES PARA UI/COMPONENTES
// ==============================================

/**
 * Interface para mostrar resumen de orden en lista
 */
export interface OrdenResumen {
  id: number;
  numeroOrden: string;
  total: number;
  estado: EstadoOrden;
  fecha: string;
  cantidadItems: number;
}

/**
 * Interface para filtros de órdenes
 */
export interface FiltrosOrden {
  estado?: EstadoOrden;
  fechaDesde?: string;
  fechaHasta?: string;
  montoMinimo?: number;
  montoMaximo?: number;
}

/**
 * Interface para paginación de órdenes
 */
export interface PaginacionOrdenes {
  pagina: number;
  tamanoPagina: number;
  totalElementos: number;
  totalPaginas: number;
  ordenes: OrdenDetalle[];
}

// ==============================================
// 🛠️ UTILIDADES Y HELPERS
// ==============================================

/**
 * Interface para errores de API
 */
export interface ErrorAPI {
  error: string;
  message?: string;
  code?: string;
}

/**
 * Interface para loading states
 */
export interface EstadoCarga<T> {
  datos: T | null;
  cargando: boolean;
  error: string | null;
}

// ==============================================
// 📝 VALIDACIONES Y CONSTANTES
// ==============================================

/**
 * Constantes para validación
 */
export const ORDEN_CONSTRAINTS = {
  MIN_TOTAL: 0.01,
  MAX_TOTAL: 999999.99,
  MIN_CANTIDAD: 1,
  MAX_CANTIDAD: 100,
  NUMERO_ORDEN_REGEX: /^ORD-\d{4}-\d{2}-\d{2}-\d+$/,
} as const;

/**
 * Labels en español para los estados
 */
export const LABELS_ESTADO_ORDEN: Record<EstadoOrden, string> = {
  pendiente: 'Pendiente',
  confirmado: 'Confirmado',
  procesando: 'Procesando',
  enviado: 'Enviado',
  entregado: 'Entregado',
  cancelado: 'Cancelado',
  devuelto: 'Devuelto',
};

/**
 * Labels en español para métodos de pago
 */
export const LABELS_METODO_PAGO: Record<MetodoPago, string> = {
  tarjeta: 'Tarjeta de Crédito/Débito',
  efectivo: 'Efectivo',
  transferencia: 'Transferencia Bancaria',
  paypal: 'PayPal',
  bizum: 'Bizum',
  contrareembolso: 'Contraembolso',
};

/**
 * Colores para estados (para UI)
 */
export const COLORES_ESTADO: Record<EstadoOrden, string> = {
  pendiente: '#fbbf24',      // amarillo
  confirmado: '#3b82f6',     // azul
  procesando: '#8b5cf6',     // púrpura
  enviado: '#06b6d4',        // cyan
  entregado: '#10b981',      // verde
  cancelado: '#ef4444',      // rojo
  devuelto: '#f97316',       // naranja
};