"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import clsx from "clsx";
import {
  IoCloseOutline,
  IoLogInOutline,
  IoLogOutOutline,
  IoPeopleOutline,
  IoPersonOutline,
  IoSearchOutline,
  IoShirtOutline,
  IoTicketOutline,
} from "react-icons/io5";

import { useUIStore, useAuthStore } from "@/store";

export const Sidebar = () => {
  const [mounted, setMounted] = useState(false);
  const isSideMenuOpen = useUIStore((state) => state.isSideMenuOpen);
  const closeMenu = useUIStore((state) => state.closeSideMenu);
  const { estaAutenticado, usuario, cerrarSesion } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    cerrarSesion();
    closeMenu();
    router.push('/');
  };

  const handleLinkClick = () => {
    closeMenu();
  };

  if (!mounted) {
    return null; // Evitar SSR mismatch
  }

  return (
    <div>
      {/* Background black */}
      {isSideMenuOpen && (
        <div className="fixed top-0 left-0 w-screen h-screen z-10 bg-black opacity-30" />
      )}

      {/* Blur */}
      {isSideMenuOpen && (
        <div
          onClick={closeMenu}
          className="fade-in fixed top-0 left-0 w-screen h-screen z-10 backdrop-filter backdrop-blur-sm"
        />
      )}

      {/* Sidemenu */}
      <nav
        className={clsx(
          "fixed p-5 right-0 top-0 w-[500px] h-screen bg-white z-20 shadow-2xl transform transition-all duration-300",
          {
            "translate-x-full": !isSideMenuOpen,
          }
        )}
      >
        <IoCloseOutline
          size={50}
          className="absolute top-5 right-5 cursor-pointer"
          onClick={() => closeMenu()}
        />

        {/* Input */}
        <div className="relative mt-14">
          <IoSearchOutline size={20} className="absolute top-2 left-2" />
          <input
            type="text"
            placeholder="Buscar"
            className="w-full bg-gray-50 rounded pl-10 py-1 pr-10 border-b-2 text-xl border-gray-200 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Menú basado en estado de autenticación */}
        {estaAutenticado ? (
          <>
            {/* Usuario autenticado */}
            <div className="flex items-center mt-10 p-2">
              <IoPersonOutline size={30} />
              <div className="ml-3">
                <p className="text-xl font-medium">{usuario?.nombre}</p>
                <p className="text-sm text-gray-500">{usuario?.correo}</p>
              </div>
            </div>

            <Link
              href="/profile"
              className="flex items-center mt-4 p-2 hover:bg-gray-100 rounded transition-all"
              onClick={handleLinkClick}
            >
              <IoPersonOutline size={30} />
              <span className="ml-3 text-xl">Mi Perfil</span>
            </Link>

            <Link
              href="/orders"
              className="flex items-center mt-4 p-2 hover:bg-gray-100 rounded transition-all"
              onClick={handleLinkClick}
            >
              <IoTicketOutline size={30} />
              <span className="ml-3 text-xl">Mis Órdenes</span>
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center mt-4 p-2 hover:bg-gray-100 rounded transition-all w-full text-left"
            >
              <IoLogOutOutline size={30} />
              <span className="ml-3 text-xl">Cerrar Sesión</span>
            </button>
          </>
        ) : (
          <>
            {/* Usuario no autenticado */}
            <Link
              href="/auth/login"
              className="flex items-center mt-10 p-2 hover:bg-gray-100 rounded transition-all"
              onClick={handleLinkClick}
            >
              <IoLogInOutline size={30} />
              <span className="ml-3 text-xl">Ingresar</span>
            </Link>

            <Link
              href="/auth/new-account"
              className="flex items-center mt-4 p-2 hover:bg-gray-100 rounded transition-all"
              onClick={handleLinkClick}
            >
              <IoPeopleOutline size={30} />
              <span className="ml-3 text-xl">Registrarse</span>
            </Link>
          </>
        )}

        {/* Separador */}
        <div className="w-full h-px bg-gray-200 my-10" />

        {/* Categorías */}
        <Link
          href="/gender/men"
          className="flex items-center mt-4 p-2 hover:bg-gray-100 rounded transition-all"
          onClick={handleLinkClick}
        >
          <IoShirtOutline size={30} />
          <span className="ml-3 text-xl">Hombres</span>
        </Link>

        <Link
          href="/gender/women"
          className="flex items-center mt-4 p-2 hover:bg-gray-100 rounded transition-all"
          onClick={handleLinkClick}
        >
          <IoShirtOutline size={30} />
          <span className="ml-3 text-xl">Mujeres</span>
        </Link>

        <Link
          href="/gender/kid"
          className="flex items-center mt-4 p-2 hover:bg-gray-100 rounded transition-all"
          onClick={handleLinkClick}
        >
          <IoShirtOutline size={30} />
          <span className="ml-3 text-xl">Niños</span>
        </Link>
      </nav>
    </div>
  );
};
