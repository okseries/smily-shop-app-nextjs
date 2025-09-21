"use client";

import { productService } from "@/services";
import { titleFont } from "@/config/fonts";
import { useEffect, useState } from "react";

interface Props {
  slug: string;
}

export const StockLabel = ({ slug }: Props) => {
  const [stock, setStock] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getStock = async () => {
      try {
        const producto = await productService.getProductBySlug(slug);
        setStock(producto.stock);
      } catch (error) {
        console.error('Error al obtener stock:', error);
        setStock(0);
      } finally {
        setIsLoading(false);
      }
    };

    getStock();
  }, [slug]);


  return (
    <>
      {isLoading ? (
        <h1
          className={` ${titleFont.className} antialiased font-bold text-lg bg-gray-200 animate-pulse `}
        >
          &nbsp;
        </h1>
      ) : (
        <h1 className={` ${titleFont.className} antialiased font-bold text-lg`}>
          Stock: {stock}
        </h1>
      )}
    </>
  );
};
