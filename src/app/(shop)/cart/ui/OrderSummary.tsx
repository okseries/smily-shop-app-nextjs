"use client";

import { useCartStore } from "@/store";
import { currencyFormat } from "@/utils";
import { useRouter } from 'next/navigation';
import { useEffect, useState } from "react";

export const OrderSummary = () => {

  const router = useRouter();

  const [loaded, setLoaded] = useState(false);
  const carrito = useCartStore((state) => state.carrito);
  const [resumenInfo, setResumenInfo] = useState({
    articulosEnCarrito: 0,
    subTotal: 0,
    itebis: 0,
    total: 0
  });

  useEffect(() => {
    setLoaded(true);
    // Calcular resumen cuando el carrito cambie
    const articulosEnCarrito = carrito.reduce((total, item) => total + item.cantidad, 0);
    const subTotal = carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
    const itebis = subTotal * 0.15;
    const total = subTotal + itebis;
    
    setResumenInfo({
      articulosEnCarrito,
      subTotal,
      itebis,
      total
    });
  }, [carrito]);


  useEffect(() => {

    if ( resumenInfo.articulosEnCarrito === 0 && loaded === true )   {
      router.replace('/empty')
    }


  },[ resumenInfo.articulosEnCarrito, loaded, router ])



  if (!loaded) return <p>Loading...</p>;

  return (
    <div className="grid grid-cols-2">
      <span>No. Productos</span>
      <span className="text-right">
        {resumenInfo.articulosEnCarrito === 1 ? "1 artículo" : `${resumenInfo.articulosEnCarrito} artículos`}
      </span>

      <span>Subtotal</span>
      <span className="text-right">{currencyFormat(resumenInfo.subTotal)}</span>

      <span>Impuestos (15%)</span>
      <span className="text-right">{currencyFormat(resumenInfo.itebis)}</span>

      <span className="mt-5 text-2xl">Total:</span>
      <span className="mt-5 text-2xl text-right">{currencyFormat(resumenInfo.total)}</span>
    </div>
  );
};
