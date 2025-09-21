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
                Estado
              </th>
              <th
                scope="col"
                className="text-sm font-medium text-gray-900 px-6 py-4 text-left"
              >
                Opciones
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
                      <span className="mx-2 text-green-800">{order.estado}</span>
                    </>
                  ) : (
                    <>
                      <IoCardOutline className="text-yellow-800" />
                      <span className="mx-2 text-yellow-800">{order.estado}</span>
                    </>
                  )}
                </td>
                <td className="text-sm text-gray-900 font-light px-6 ">
                  <Link href={`/orders/${order.id}`} className="hover:underline">
                    Ver orden
                  </Link>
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
