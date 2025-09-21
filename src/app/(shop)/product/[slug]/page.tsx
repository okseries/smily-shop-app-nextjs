"use client";

import { useEffect, useState } from "react";
import { notFound } from "next/navigation";

import { titleFont } from "@/config/fonts";
import {
  ProductMobileSlideshow,
  ProductSlideshow,
  StockLabel,
} from "@/components";
import { obtenerProductoPorSlug } from "@/services/products";
import { Producto } from "@/interfaces";
import { AddToCart } from './ui/AddToCart';

interface Props {
  params:  {
    slug: string;
  };
}

export default function ProductBySlugPage({ params }: Props) {
  const { slug } = params;
  const [product, setProduct] = useState<Producto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      loadProduct();
    }
  }, [slug, mounted]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      setError(null);
      const productData = await obtenerProductoPorSlug(slug);
      setProduct(productData);
    } catch (err) {
      setError('Producto no encontrado');
      console.error('Error loading product:', err);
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

  if (error || !product) {
    notFound();
  }

  // Crear URLs de imágenes basadas en las imágenes del producto o fallback mejorado
  const productImages = product.imagenes && product.imagenes.length > 0
    ? product.imagenes
        .sort((a, b) => a.orden - b.orden) // Ordenar por el campo orden
        .map(img => img.url)
    : ['/imgs/placeholder.jpg']; // Usar placeholder genérico en lugar de imágenes específicas

  return (
    <div className="mt-5 mb-20 grid grid-cols-1 md:grid-cols-3 gap-3">
      {/* Slideshow */}
      <div className="col-span-1 md:col-span-2 ">
        {/* Mobile Slideshow */}
        <ProductMobileSlideshow
          title={product.nombre}
          images={productImages}
          className="block md:hidden"
        />

        {/* Desktop Slideshow */}
        <ProductSlideshow
          title={product.nombre}
          images={productImages}
          className="hidden md:block"
        />
      </div>

      {/* Detalles */}
      <div className="col-span-1 px-5">
        <StockLabel slug={product.slug} />

        <h1 className={` ${titleFont.className} antialiased font-bold text-xl`}>
          {product.nombre}
        </h1>

        <p className="text-lg mb-5">${product.precio}</p>

        <AddToCart product={product} />

        {/* Descripción */}
        <h3 className="font-bold text-sm">Descripción</h3>
        <p className="font-light">{product.descripcion}</p>
        
        {/* Información adicional */}
        <div className="mt-5">
          <h3 className="font-bold text-sm">Detalles</h3>
          <ul className="font-light text-sm">
            <li>Categoría: {product.categoriaNombre}</li>
            <li>Género: {product.generoNombre}</li>
            <li>Stock disponible: {product.stock}</li>
            {product.tags && product.tags.length > 0 && (
              <li>Tags: {product.tags.join(', ')}</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
