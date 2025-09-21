"use client";

import { useEffect, useState } from 'react';
import { useCartStore } from '@/store';
import { Title, QuantitySelector } from '@/components';
import { currencyFormat } from '@/utils';
import Image from 'next/image';
import Link from 'next/link';

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  
  const {
    carrito,
    obtenerResumenInformacion,
    actualizarCantidadProducto,
    eliminarProducto
  } = useCartStore();

  const { subTotal, itebis, total, articulosEnCarrito } = obtenerResumenInformacion();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (carrito.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <Title
          title="Carrito de Compras"
          subtitle="Tu carrito está vacío"
          className="mb-8"
        />
        
        <div className="text-center">
          <p className="text-lg mb-4">¡Agrega algunos productos!</p>
          <Link
            href="/"
            className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors"
          >
            Ver Productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center mb-72 px-10 sm:px-0">
      <div className="flex flex-col w-[1000px]">
        <Title title="Carrito" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {/* Carrito */}
          <div className="flex flex-col mt-5">
            <span className="text-xl">Agregar más items</span>
            <Link href="/" className="underline mb-5">
              Continúa comprando
            </Link>

            {/* Items */}
            {carrito.map((product) => (
              <div key={`${product.slug}-${product.talla}`} className="flex mb-5">
                <Image
                  src={product.image}
                  width={100}
                  height={100}
                  style={{
                    width: "100px",
                    height: "100px",
                  }}
                  alt={product.nombre}
                  className="mr-5 rounded"
                />

                <div>
                  <Link
                    className="hover:underline cursor-pointer"
                    href={`/product/${product.slug}`}
                  >
                    {product.talla} - {product.nombre}
                  </Link>
                  <p>${product.precio}</p>
                  <QuantitySelector
                    quantity={product.cantidad}
                    onQuantityChanged={(cantidad) =>
                      actualizarCantidadProducto(product, cantidad)
                    }
                  />

                  <button
                    onClick={() => eliminarProducto(product)}
                    className="underline mt-3"
                  >
                    Remover
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout - Resumen de orden */}
          <div className="bg-white rounded-xl shadow-xl p-7 h-fit">
            <h2 className="text-2xl mb-2">Resumen de orden</h2>

            <div className="grid grid-cols-2">
              <span>No. Productos</span>
              <span className="text-right">
                {articulosEnCarrito === 1 ? "1 artículo" : `${articulosEnCarrito} artículos`}
              </span>

              <span>Subtotal</span>
              <span className="text-right">{currencyFormat(subTotal)}</span>

              <span>Impuestos (18%)</span>
              <span className="text-right">{currencyFormat(itebis)}</span>

              <span className="mt-5 text-2xl">Total:</span>
              <span className="mt-5 text-2xl text-right">{currencyFormat(total)}</span>
            </div>

            <div className="mt-5 mb-2 w-full">
              <Link
                className="flex btn-primary justify-center"
                href="/checkout/address"
              >
                Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}