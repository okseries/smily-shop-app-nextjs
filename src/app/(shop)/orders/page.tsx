"use client";

// https://tailwindcomponents.com/component/hoverable-table
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { IoCardOutline } from "react-icons/io5";

import { ordenService } from "@/services";
import { useAuthStore } from "@/store";
import { Title } from "@/components";
import { OrdenDetalle, RespuestaMisOrdenes, EstadoOrden } from "@/interfaces";

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrdenDetalle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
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

    const fetchOrders = async () => {
      try {
        const response: RespuestaMisOrdenes = await ordenService.getMyOrders();
        setOrders(response.ordenes);
      } catch (error) {
        console.error("Error al obtener órdenes:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, [estaAutenticado, usuario, estaHidratado, router]);

  // Mostrar loading mientras se hidrata el estado
  if (!estaHidratado) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (!estaAutenticado) {
    return null; // No renderizar nada mientras redirige
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <>
      <Title title="Mis Órdenes" />

      <div className="mb-10">
        <table className="min-w-full">
          <thead className="bg-gray-200 border-b">
            <tr>
              <th
                scope="col"
                className="text-sm font-medium text-gray-900 px-6 py-4 text-left"
              >
                #ID
              </th>
              <th
                scope="col"
                className="text-sm font-medium text-gray-900 px-6 py-4 text-left"
              >
                Número de Orden
              </th>
              <th
                scope="col"
                className="text-sm font-medium text-gray-900 px-6 py-4 text-left"
              >
                Total
              </th>
              <th
                scope="col"
                className="text-sm font-medium text-gray-900 px-6 py-4 text-left"
              >
                Estado Orden
              </th>
              <th
                scope="col"
                className="text-sm font-medium text-gray-900 px-6 py-4 text-left"
              >
                Estado Pago
              </th>
              <th
                scope="col"
                className="text-sm font-medium text-gray-900 px-6 py-4 text-left"
              >
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="bg-white border-b transition duration-300 ease-in-out hover:bg-gray-100"
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {order.id}
                </td>
                <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                  {order.numeroOrden}
                </td>
                <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                  ${order.total.toFixed(2)}
                </td>
                <td className="flex items-center text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                  {(order.estado as EstadoOrden) === 'entregado' || (order.estado as EstadoOrden) === 'confirmado' ? (
                    <>
                      <IoCardOutline className="text-green-800" />
                      <span className="mx-2 text-green-800 capitalize">{order.estado}</span>
                    </>
                  ) : (
                    <>
                      <IoCardOutline className="text-yellow-800" />
                      <span className="mx-2 text-yellow-800 capitalize">{order.estado}</span>
                    </>
                  )}
                </td>
                <td className="text-sm px-6 py-4 whitespace-nowrap">
                  {order.pago ? (
                    <div className="flex items-center">
                      {order.pago.estado === 'completado' ? (
                        <>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            ✅ Pagado
                          </span>
                        </>
                      ) : order.pago.estado === 'fallido' ? (
                        <>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            ❌ Fallido
                          </span>
                        </>
                      ) : order.pago.estado === 'pendiente' ? (
                        <>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                            ⏳ Pendiente
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            🔄 {order.pago.estado}
                          </span>
                        </>
                      )}
                    </div>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      💳 Sin pago
                    </span>
                  )}
                </td>
                <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                  <div className="flex flex-col space-y-1">
                    <Link 
                      href={`/orders/${order.id}`} 
                      className="text-blue-600 hover:text-blue-800 hover:underline text-xs"
                    >
                      👁️ Ver detalle
                    </Link>
                    {(!order.pago || order.pago.estado !== 'completado') && (
                      <Link 
                        href={`/orders/${order.id}/payment`}
                        className="text-green-600 hover:text-green-800 hover:underline text-xs font-medium"
                      >
                        💳 Pagar ahora
                      </Link>
                    )}
                    {order.pago?.estado === 'completado' && (
                      <span className="text-green-600 text-xs">✅ Completado</span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {orders.length === 0 && (
          <div className="text-center py-10">
            <p className="text-gray-500">No tienes órdenes registradas</p>
            <Link href="/" className="text-blue-500 hover:underline">
              Ir a comprar
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
