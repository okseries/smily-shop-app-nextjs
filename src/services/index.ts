// Exportar todos los servicios desde un punto central
export { productService } from './products';
export { authService } from './autenticacion';
export { categoriaService } from './categorias';
export { generoService } from './generos';
export { orderService as ordenService } from './orders';
export { pagoService, useProcesarPago } from './pagos';
export { apiClient } from './api';