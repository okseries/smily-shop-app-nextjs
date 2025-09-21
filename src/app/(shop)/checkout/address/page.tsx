"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { Title } from "@/components";
import { useAuthStore } from "@/store";
import { AddressForm } from "./ui/AddressForm";

export default function AddressPage() {
  const { estaAutenticado, estaHidratado } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    // Esperar a que se complete la hidratación
    if (!estaHidratado) {
      return;
    }

    if (!estaAutenticado) {
      router.push("/auth/login");
    }
  }, [estaAutenticado, estaHidratado, router]);

  // Mostrar loading mientras se hidrata el estado
  if (!estaHidratado) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (!estaAutenticado) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:justify-center sm:items-center mb-72 px-10 sm:px-0">
      <div className="w-full  xl:w-[1000px] flex flex-col justify-center text-left">
        <Title title="Dirección" subtitle="Dirección de entrega" />

        <AddressForm countries={[]} userStoredAddress={undefined} />
      </div>
    </div>
  );
}
