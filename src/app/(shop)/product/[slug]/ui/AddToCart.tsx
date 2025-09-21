"use client";

import { useState } from "react";

import { QuantitySelector, SizeSelector } from "@/components";
import type { CartProduct, Producto, Size } from "@/interfaces";
import { useCartStore } from '@/store';

interface Props {
  product: Producto;
}

export const AddToCart = ({ product }: Props) => {

  const addProductToCart = useCartStore( state => state.agregarProductoAlCarrito );

  const [size, setSize] = useState<Size | undefined>();
  const [quantity, setQuantity] = useState<number>(1);
  const [posted, setPosted] = useState(false);

  const addToCart = () => {
    setPosted(true);

    if (!size) return;

    // Buscar el ID de la talla seleccionada
    const tallaSeleccionada = product.tallas?.find(t => t.talla === size);

    const cartProduct: CartProduct = {
      id: product.id,
      slug: product.slug,
      nombre: product.nombre,
      precio: product.precio,
      cantidad: quantity,
      talla: size,
      tallaId: tallaSeleccionada?.id, // Almacenar el ID de la talla
      image: product.imagenes?.find(img => img.esPrincipal)?.url || 
             product.imagenes?.[0]?.url || 
             '/imgs/placeholder.jpg' // Fallback mejorado
    }

    addProductToCart(cartProduct);
    setPosted(false);
    setQuantity(1);
    setSize(undefined);
  };


  return (
    <>
      {posted && !size && (
        <span className="mt-2 text-red-500 fade-in">
          Debe de seleccionar una talla*
        </span>
      )}

      {/* Selector de Tallas */}
      <SizeSelector
        selectedSize={size}
        availableSizes={product.tallas?.map(t => t.talla as Size) || []}
        onSizeChanged={setSize}
      />

      {/* Selector de Cantidad */}
      <QuantitySelector quantity={quantity} onQuantityChanged={setQuantity} />

      {/* Button */}
      <button onClick={addToCart} className="btn-primary my-5">
        Agregar al carrito
      </button>
    </>
  );
};
