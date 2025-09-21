'use client';
import { useEffect, useState } from 'react';

import Image from 'next/image';

import { useCartStore } from '@/store';
import { ProductImage, QuantitySelector } from '@/components';
import Link from 'next/link';



export const ProductsInCart = () => {

  const actualizarCantidadProducto = useCartStore( state => state.actualizarCantidadProducto );
  const eliminarProducto = useCartStore( state => state.eliminarProducto );

  const [loaded, setLoaded] = useState(false);
  const productsInCart = useCartStore( state => state.carrito );


  useEffect(() => {
    setLoaded(true) ;
  },[]);




  if( !loaded ) {
    return <p>Loading...</p>
  }

  return (
    <>
      {productsInCart.map((product) => (
        <div key={ `${ product.slug }-${ product.talla }`  } className="flex mb-5">
          <ProductImage
            src={product.image }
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
              href={ `/product/${ product.slug } ` }>
              { product.talla } - {product.nombre}
            </Link>
            
            <p>${product.precio}</p>
            <QuantitySelector 
              quantity={ product.cantidad } 
              onQuantityChanged={ quantity => actualizarCantidadProducto(product, quantity) }
            />

            <button 
              onClick={ () => eliminarProducto(product) }
              className="underline mt-3">Remover</button>
          </div>
        </div>
      ))}
    </>
  );
};
