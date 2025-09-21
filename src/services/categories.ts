import { apiClient } from './api';
import { Categoria } from '@/interfaces';

export const categoryService = {
  // Obtener todas las categorías
  async getCategories(): Promise<Categoria[]> {
    try {
      const response = await apiClient.get<Categoria[]>('/categoria');
      return response.data;
    } catch (error) {
      console.error('Error al obtener categorías:', error);
      throw error;
    }
  },

  // Obtener categoría por ID
  async getCategoryById(id: number): Promise<Categoria> {
    try {
      const response = await apiClient.get<Categoria>(`/categoria/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener categoría:', error);
      throw error;
    }
  }
};