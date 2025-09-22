import { apiClient } from './api';
import { Producto, CreateProducto } from '@/interfaces';

interface ProductResponse {
  productos: Producto[];
  totalPaginas: number;
  paginaActual: number;
  totalProductos: number;
}

export const productService = {
  // Obtener todos los productos
  async getProducts(): Promise<Producto[]> {
    try {
      const response = await apiClient.get<Producto[]>('/producto');
      return response.data;
    } catch (error) {
      console.error('Error al obtener productos:', error);
      throw error;
    }
  },

  // Obtener producto por ID (incluye tallas disponibles)
  async getProductById(id: number): Promise<Producto> {
    try {
      const response = await apiClient.get<Producto>(`/producto/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener producto:', error);
      throw error;
    }
  },

  // Obtener producto por slug
  async getProductBySlug(slug: string): Promise<Producto> {
    try {
      const response = await apiClient.get<Producto[]>('/producto');
      const product = response.data.find(p => p.slug === slug);
      if (!product) {
        throw new Error('Producto no encontrado');
      }
      // Obtener detalles completos del producto
      return this.getProductById(product.id);
    } catch (error) {
      console.error('Error al obtener producto por slug:', error);
      throw error;
    }
  },

  // Filtrar productos por categoría
  async getProductsByCategory(categoryId: number): Promise<Producto[]> {
    try {
      const response = await apiClient.get<Producto[]>(`/producto/categoria/${categoryId}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener productos por categoría:', error);
      throw error;
    }
  },

  // Filtrar productos por género
  async getProductsByGender(genderId: number): Promise<Producto[]> {
    try {
      const response = await apiClient.get<Producto[]>(`/producto/genero/${genderId}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener productos por género:', error);
      throw error;
    }
  },

  // Crear nuevo producto (solo si necesitas esta funcionalidad)
  async createProduct(product: CreateProducto): Promise<Producto> {
    try {
      const response = await apiClient.post<Producto>('/producto', product);
      return response.data;
    } catch (error) {
      console.error('Error al crear producto:', error);
      throw error;
    }
  },

  // Buscar productos por término
  async searchProducts(term: string): Promise<Producto[]> {
    try {
      const allProducts = await this.getProducts();
      return allProducts.filter(product => 
        product.nombre.toLowerCase().includes(term.toLowerCase()) ||
        product.descripcion.toLowerCase().includes(term.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(term.toLowerCase()))
      );
    } catch (error) {
      console.error('Error al buscar productos:', error);
      throw error;
    }
  }
};

// Funciones exportadas para facilitar el uso
export const obtenerProductos = async (pagina: number = 1, tamanoPagina: number = 12): Promise<ProductResponse> => {
  try {
    const productos = await productService.getProducts();
    
    // Simular paginación local por ahora
    const inicio = (pagina - 1) * tamanoPagina;
    const fin = inicio + tamanoPagina;
    const productosPaginados = productos.slice(inicio, fin);
    
    return {
      productos: productosPaginados,
      totalPaginas: Math.ceil(productos.length / tamanoPagina),
      paginaActual: pagina,
      totalProductos: productos.length
    };
  } catch (error) {
    console.error('Error al obtener productos con paginación:', error);
    throw error;
  }
};

export const obtenerProductosPorGenero = async (genero: string, pagina: number = 1, tamanoPagina: number = 12): Promise<ProductResponse> => {
  try {
    console.log('🔍 obtenerProductosPorGenero - Parámetros:', { genero, pagina, tamanoPagina });
    
    const productos = await productService.getProducts();
    console.log('📦 Total productos obtenidos:', productos.length);
    
    // Debug: mostrar géneros disponibles
    const generosDisponibles = Array.from(new Set(productos.map(p => p.generoNombre)));
    console.log('🏷️ Géneros disponibles en la API:', generosDisponibles);
    
    // Filtrar por género
    const productosFiltrados = productos.filter(p => 
      p.generoNombre?.toLowerCase() === genero.toLowerCase()
    );
    
    console.log(`🎯 Productos filtrados para "${genero}":`, productosFiltrados.length);
    console.log('📋 Productos encontrados:', productosFiltrados.map(p => ({
      id: p.id,
      nombre: p.nombre,
      genero: p.generoNombre
    })));
    
    // Simular paginación local
    const inicio = (pagina - 1) * tamanoPagina;
    const fin = inicio + tamanoPagina;
    const productosPaginados = productosFiltrados.slice(inicio, fin);
    
    return {
      productos: productosPaginados,
      totalPaginas: Math.ceil(productosFiltrados.length / tamanoPagina),
      paginaActual: pagina,
      totalProductos: productosFiltrados.length
    };
  } catch (error) {
    console.error('Error al obtener productos por género:', error);
    throw error;
  }
};

export const obtenerProductoPorSlug = async (slug: string): Promise<Producto> => {
  return productService.getProductBySlug(slug);
};