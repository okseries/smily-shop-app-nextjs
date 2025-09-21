// ===========================
// INTERFACES PARA LA API
// ===========================

// Órdenes
export * from './orden.interface';

// Pagos
export * from './pagos.interface';

// Producto
export interface Producto {
  id: number;
  codigo: string;
  nombre: string;
  slug: string;
  descripcion: string;
  precio: number;
  stock: number;
  tags: string[];
  categoriaId: number;
  categoriaNombre: string;
  generoId: number;
  generoNombre: string;
  tallas?: ProductoTalla[]; // Solo en GET por ID
  imagenes?: ProductoImagen[]; // Imágenes del producto
}

export interface ProductoTalla {
  id: number;
  talla: string;
  stock: number;
}

export interface ProductoImagen {
  id: number;
  url: string;
  altText?: string;
  esPrincipal: boolean;
  orden: number;
  createdAt: Date;
  productoId: number;
}

export interface CreateProducto {
  codigo: string;
  nombre: string;
  slug: string;
  descripcion: string;
  precio: number;
  stock: number;
  tags: string[];
  categoriaId: number;
  generoId: number;
}

// Usuario y Autenticación
export interface CreateUsuario {
  nombre: string;
  telefono: string;
  correo: string;
  password: string;
  direccion: string;
  roleId: number;
}

export interface LoginRequest {
  correo: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  usuario: Usuario;
}

export interface Usuario {
  id: number;
  nombre: string;
  telefono: string;
  correo: string;
  direccion: string;
  roleId: number;
  roleNombre: string;
  createdAt: Date;
}

// Categoría
export interface Categoria {
  id: number;
  nombre: string;
}

// Género
export interface Genero {
  id: number;
  nombre: string;
}

// Orden y Pagos - Interfaces actualizadas según la nueva API
export interface CreateOrdenDto {
  usuarioId: number;
  subTotal: number;
  itebis: number;
  total: number;
  items: CreateItemDto[];
  pago: CreatePagoDto;
  datosEnvio: CreateDatosEnvioDto;
}

export interface CreateItemDto {
  productoId: number;
  productoTallaId: number | null;
  cantidad: number;
  precio: number;
}

export interface CreatePagoDto {
  metodoPago: string;
  datosPago: string | null;
  numeroTransaccion: string | null;
}

export interface CreateDatosEnvioDto {
  nombre: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  codigoPostal: string;
  notas: string | null;
}

export interface Orden {
  id: number;
  usuarioId: number;
  usuarioNombre: string;
  numeroOrden: string;
  fechaCreacion: Date;
  subTotal: number;
  itebis: number;
  total: number;
  estado: string;
  estaPagada: boolean;
  items: Item[];
  pago?: Pago;
  datosEnvio?: DatosEnvio;
}

export interface Item {
  id: number;
  ordenId: number;
  productoId: number;
  productoNombre: string;
  productoTallaId: number | null;
  talla: string;
  cantidad: number;
  precio: number;
  subtotal: number;
}

export interface Pago {
  id: number;
  metodoPago: string;
  monto: number;
  estado: string;
  fechaPago: Date;
  numeroTransaccion: string | null;
  datosPago: string | null;
  ordenId: number;
}

export interface DatosEnvio {
  id: number;
  nombre: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  codigoPostal: string;
  notas: string | null;
  ordenId: number;
}

export interface ActualizarEstadoDto {
  estado: string;
}

// ===========================
// INTERFACES PARA CARRITO Y UI
// ===========================

export interface CartProduct {
  id: number;
  slug: string;
  nombre: string;
  precio: number;
  cantidad: number;
  talla: string;
  tallaId?: number;
  image: string;
}

export interface ProductImageInfo {
  id: number;
  url: string;
  productId: number;
}

// Para el frontend - resumen del carrito
export interface OrderSummary {
  subTotal: number;
  tax: number;
  total: number;
  itemsInCart: number;
}

// Tipos de género y tallas para filtros
export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL';
export type Type = 'shirts' | 'pants' | 'hoodies' | 'hats';
export type Gender = 'men' | 'women' | 'kid' | 'unisex';

// Responses de la API
export interface ApiResponse<T> {
  data?: T;
  message?: string;
  error?: string;
}