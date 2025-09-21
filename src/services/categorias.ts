import { apiClient } from './api';
import { Categoria } from '@/interfaces';

export const categoriaService = {
  // Obtener todas las categorías
  async obtenerCategorias(): Promise<Categoria[]> {
    try {
      const response = await apiClient.get<Categoria[]>('/categoria');
      return response.data;
    } catch (error) {
      console.error('Error al obtener categorías:', error);
      throw error;
    }
  },

  // Obtener categoría por ID
  async obtenerCategoriaPorId(id: number): Promise<Categoria> {
    try {
      const response = await apiClient.get<Categoria>(`/categoria/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener categoría:', error);
      throw error;
    }
  }
};