"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Title, OrderStatus } from "@/components";
import { ordenService } from "@/services";
import { useAuthStore } from "@/store";
import { OrdenDetalle, RespuestaDetalleOrden } from "@/interfaces";
import { currencyFormat } from "@/utils";
import Image from "next/image";

interface Props {
  params: {
    id: string;
  };
}

export default function OrdersByIdPage({ params }: Props) {
  const { id } = params;
  const [order, setOrder] = useState<OrdenDetalle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { estaAutenticado, usuario, estaHidratado } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    // Esperar a que se complete la hidratación
    if (!estaHidratado) {
      return;
    }

    if (!estaAutenticado) {
      router.push("/auth/login");
      return;
    }

    const fetchOrder = async () => {
      try {
        setLoading(true);
        const response: RespuestaDetalleOrden = await ordenService.getMyOrderById(parseInt(id));
        setOrder(response.orden);
      } catch (err: any) {
        if (err.response?.status === 403) {
          setError("No tienes permiso para ver esta orden");
        } else if (err.response?.status === 404) {
          setError("Orden no encontrada");
        } else {
          setError("Error al cargar la orden");
        }
        console.error("Error fetching order:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, estaAutenticado, usuario, estaHidratado, router]);

  // Mostrar loading mientras se hidrata el estado
  if (!estaHidratado) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-red-500 text-lg mb-4">{error || "Orden no encontrada"}</p>
        <button 
          onClick={() => router.push("/orders")}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Volver a Órdenes
        </button>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center mb-72 px-10 sm:px-0">
      <div className="flex flex-col w-[1000px]">
        <Title title={`Orden #${order.id}`} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {/* Productos */}
          <div className="flex flex-col mt-5">
            <OrderStatus isPaid={order.pago?.estado === 'completado'} />

            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={`${item.productoId}-${item.talla}`} className="flex mb-5">
                  <Image
                    src={`/products/placeholder.jpg`} // Placeholder por ahora
                    width={100}
                    height={100}
                    style={{
                      width: "100px",
                      height: "100px",
                    }}
                    alt={item.productoNombre}
                    className="mr-5 rounded"
                  />

                  <div>
                    <p>{item.productoNombre}</p>
                    <p>
                      {currencyFormat(item.precio)} x {item.cantidad}
                    </p>
                    <p className="font-bold">
                      Talla: {item.talla}
                    </p>
                    <p className="font-bold">
                      Subtotal: {currencyFormat(item.precio * item.cantidad)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Resumen */}
          <div className="bg-white rounded-xl shadow-xl p-7">
            <h2 className="text-2xl mb-2">Resumen de orden</h2>

            <div className="grid grid-cols-2">
              <span>No. Productos</span>
              <span className="text-right">
                {order.items.reduce((count, item) => count + item.cantidad, 0)} artículos
              </span>

              <span>Subtotal</span>
              <span className="text-right">{currencyFormat(order.subtotal)}</span>

              <span>Impuestos (18%)</span>
              <span className="text-right">{currencyFormat(order.itebis)}</span>

              <span className="mt-5 text-2xl">Total:</span>
              <span className="mt-5 text-2xl text-right">{currencyFormat(order.total)}</span>
            </div>

            <div className="mt-5 mb-2 w-full">
              <OrderStatus isPaid={order.pago?.estado === 'completado'} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}