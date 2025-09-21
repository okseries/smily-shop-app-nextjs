'use client';

import { useEffect, useState } from 'react';

import Image from 'next/image';

import { useCartStore } from '@/store';
import { currencyFormat } from '@/utils';



export const ProductsInCart = () => {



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
          <Image
            src={`/products/${product.image }`}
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
            <span>
              { product.talla } - {product.nombre} ({ product.cantidad })
            </span>
            
            <p className="font-bold">{ currencyFormat(product.precio * product.cantidad )  }</p>

          </div>
        </div>
      ))}
    </>
  );
};
