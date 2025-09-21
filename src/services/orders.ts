import { apiClient } from './api';
import { 
  CrearOrden,
  OrdenDetalle,
  ActualizarEstadoOrden,
  RespuestaMisOrdenes,
  RespuestaDetalleOrden,
  RespuestaCrearOrden,
  // Alias para compatibilidad
  CreateOrdenDto,
  Orden,
  ActualizarEstadoDto
} from '@/interfaces';

export const orderService = {
  // Crear nueva orden completa
  async createOrder(orderData: CrearOrden): Promise<RespuestaCrearOrden> {
    try {
      const response = await apiClient.post('/Orden', orderData);
      return response.data;
    } catch (error) {
      console.error('Error al crear orden:', error);
      throw error;
    }
  },

  // Obtener mis órdenes (usuario autenticado)
  async getMyOrders(): Promise<RespuestaMisOrdenes> {
    try {
      const response = await apiClient.get('/Orden/mis-ordenes');
      return response.data;
    } catch (error) {
      console.error('Error al obtener mis órdenes:', error);
      throw error;
    }
  },

  // Obtener detalle de mi orden por ID (solo órdenes del usuario autenticado)
  async getMyOrderById(id: number): Promise<RespuestaDetalleOrden> {
    try {
      const response = await apiClient.get(`/Orden/mi-orden/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener mi orden:', error);
      throw error;
    }
  },

  // Actualizar estado de orden
  async updateOrderStatus(id: number, statusData: ActualizarEstadoOrden): Promise<void> {
    try {
      await apiClient.put(`/Orden/${id}/estado`, statusData);
    } catch (error) {
      console.error('Error al actualizar estado de orden:', error);
      throw error;
    }
  },

  // Eliminar orden
  async deleteOrder(id: number): Promise<void> {
    try {
      await apiClient.delete(`/Orden/${id}`);
    } catch (error) {
      console.error('Error al eliminar orden:', error);
      throw error;
    }
  }
};