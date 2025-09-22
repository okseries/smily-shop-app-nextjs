"use client";

import { useEffect, useState } from 'react';
import { Title, ProductGrid, Pagination } from '@/components';
import { obtenerProductosPorGenero } from '@/services/products';
import { Producto } from '@/interfaces';
import { notFound } from 'next/navigation';

interface Props {
  params: {
    gender: string;
  },
  searchParams: {
    page?: string; 
  }
}

export default function GenderByPage({ params, searchParams }: Props) {
  const [mounted, setMounted] = useState(false);
  const [products, setProducts] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const { gender } = params;
  const page = searchParams.page ? parseInt(searchParams.page) : 1;

  const labels: Record<string, string> = {
    'men': 'para hombres',
    'women': 'para mujeres', 
    'kid': 'para niños',
    'unisex': 'para todos'
  }

  // Validar que el género sea válido
  if (!labels[gender] && gender !== 'men' && gender !== 'women' && gender !== 'kid' && gender !== 'unisex') {
    notFound();
  }

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      loadProducts();
    }
  }, [gender, page, mounted]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Mapeo de géneros para la API
      const genderMap: Record<string, string> = {
        'men': 'Hombre',
        'women': 'Mujer', 
        'kid': 'Niño',
        'unisex': 'Unisex'
      };

      const generoAPI = genderMap[gender] || gender;
      console.log('🔍 Debug - Buscando productos por género:');
      console.log('- Género URL:', gender);
      console.log('- Género API:', generoAPI);
      console.log('- Página:', page);

      const data = await obtenerProductosPorGenero(generoAPI, page, 12);
      console.log('✅ Datos recibidos:', data);
      setProducts(data.productos || []);
    } catch (err) {
      console.error('❌ Error loading products by gender:', err);
      setError('Error al cargar productos');
    } finally {
      setLoading(false);
    }
  };

  if (!mounted || loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-red-500 text-lg mb-4">{error}</p>
        <button 
          onClick={loadProducts}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <>
      <Title
        title={`Artículos ${labels[gender] || 'de ' + gender}`}
        subtitle={`Productos disponibles`}
        className="mb-2"
      />

      {products.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-lg text-gray-600">No hay productos disponibles para esta categoría</p>
        </div>
      ) : (
        <>
          <ProductGrid products={products} />
          <Pagination totalPages={1} />
        </>
      )}
    </>
  );
}