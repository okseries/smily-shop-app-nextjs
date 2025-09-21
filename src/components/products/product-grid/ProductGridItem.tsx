'use client';

import Image from 'next/image';
import Link from 'next/link';

import { Producto } from '@/interfaces';
import { useState } from 'react';

interface Props {
  product: Producto;
}

export const ProductGridItem = ({ product }: Props) => {
  // Obtener imágenes del producto con manejo mejorado
  const imagenesDisponibles = product.imagenes && product.imagenes.length > 0 
    ? product.imagenes.sort((a, b) => a.orden - b.orden)
    : [];

  const imagenPrincipal = imagenesDisponibles.find(img => img.esPrincipal)?.url || 
                          imagenesDisponibles[0]?.url || 
                          `/imgs/placeholder.jpg`; // Usar placeholder genérico
  
  // Solo usar imagen alternativa si hay más de una imagen
  const imagenAlternativa = imagenesDisponibles.length > 1 
    ? (imagenesDisponibles.find(img => !img.esPrincipal)?.url || imagenesDisponibles[1]?.url)
    : imagenPrincipal; // Si solo hay una imagen, usar la misma

  const [displayImage, setDisplayImage] = useState(imagenPrincipal);
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    if (!imageError) {
      setImageError(true);
      setDisplayImage('/imgs/placeholder.jpg');
    }
  };

  const handleMouseEnter = () => {
    if (imagenesDisponibles.length > 1 && !imageError) {
      setDisplayImage(imagenAlternativa);
    }
  };

  const handleMouseLeave = () => {
    if (!imageError) {
      setDisplayImage(imagenPrincipal);
    }
  };

  return (
    <div className="rounded-md overflow-hidden fade-in">
      <Link href={`/product/${product.slug}`}>
        <Image
          src={displayImage}
          alt={product.imagenes?.find(img => img.url === displayImage)?.altText || product.nombre}
          className="w-full object-cover rounded"
          width={500}
          height={500}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onError={handleImageError}
          priority={false}
        />
      </Link>

      <div className="p-4 flex flex-col">
        <Link
          className="hover:text-blue-600"
          href={`/product/${product.slug}`}>
          {product.nombre}
        </Link>
        <span className="font-bold">${product.precio}</span>
      </div>
    </div>
  );
};