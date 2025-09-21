import type { CartProduct } from "@/interfaces";
import { create } from "zustand";

interface State {
  carrito: CartProduct[];

  obtenerTotalArticulos: () => number;
  obtenerResumenInformacion: () => {
    subTotal: number;
    itebis: number;
    total: number;
    articulosEnCarrito: number;
  };

  agregarProductoAlCarrito: (producto: CartProduct) => void;
  actualizarCantidadProducto: (producto: CartProduct, cantidad: number) => void;
  eliminarProducto: (producto: CartProduct) => void;
  limpiarCarrito: () => void;
}

export const useCartStore = create<State>((set, get) => ({
  carrito: [],

  // Métodos
  obtenerTotalArticulos: () => {
    const { carrito } = get();
    return carrito.reduce((total, item) => total + item.cantidad, 0);
  },

      obtenerResumenInformacion: () => {
        const { carrito } = get();

        const subTotal = carrito.reduce(
          (subTotal, producto) => producto.cantidad * producto.precio + subTotal,
          0
        );
        const itebis = subTotal * 0.18; // 18% ITEBIS para República Dominicana
        const total = subTotal + itebis;
        const articulosEnCarrito = carrito.reduce(
          (total, item) => total + item.cantidad,
          0
        );

        return {
          subTotal,
          itebis,
          total,
          articulosEnCarrito,
        };
      },

      agregarProductoAlCarrito: (producto: CartProduct) => {
        const { carrito } = get();

        // 1. Revisar si el producto existe en el carrito con la talla seleccionada
        const productoEnCarrito = carrito.some(
          (item) => item.id === producto.id && item.talla === producto.talla
        );

        if (!productoEnCarrito) {
          set({ carrito: [...carrito, producto] });
          return;
        }

        // 2. El producto existe por talla... incrementar cantidad
        const carritoActualizado = carrito.map((item) => {
          if (item.id === producto.id && item.talla === producto.talla) {
            return { ...item, cantidad: item.cantidad + producto.cantidad };
          }

          return item;
        });

        set({ carrito: carritoActualizado });
      },

      actualizarCantidadProducto: (producto: CartProduct, cantidad: number) => {
        const { carrito } = get();

        const carritoActualizado = carrito.map((item) => {
          if (item.id === producto.id && item.talla === producto.talla) {
            return { ...item, cantidad: cantidad };
          }
          return item;
        });

        set({ carrito: carritoActualizado });
      },

      eliminarProducto: (producto: CartProduct) => {
        const { carrito } = get();
        const carritoActualizado = carrito.filter(
          (item) => item.id !== producto.id || item.talla !== producto.talla
        );

        set({ carrito: carritoActualizado });
      },

      limpiarCarrito: () => {
        set({ carrito: [] });
      },
    }));
