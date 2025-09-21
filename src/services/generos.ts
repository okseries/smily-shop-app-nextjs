import { apiClient } from './api';
import { Genero } from '@/interfaces';

export const generoService = {
  // Obtener todos los géneros
  async obtenerGeneros(): Promise<Genero[]> {
    try {
      const response = await apiClient.get<Genero[]>('/genero');
      return response.data;
    } catch (error) {
      console.error('Error al obtener géneros:', error);
      throw error;
    }
  },

  // Obtener género por ID
  async obtenerGeneroPorId(id: number): Promise<Genero> {
    try {
      const response = await apiClient.get<Genero>(`/genero/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener género:', error);
      throw error;
    }
  }
};