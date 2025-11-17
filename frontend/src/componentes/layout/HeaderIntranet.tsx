"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";

export default function HeaderIntranet() {
  const { user, logout, loading } = useAuth();

  if (loading) {
    return (
      <div className="w-full bg-white shadow px-6 py-3 text-center">
        <p className="text-sm text-gray-500">Cargando...</p>
      </div>
    );
  }

  if (!user || !user.roles.includes("RRHH")) {
    return (
      <div className="w-full bg-white shadow px-6 py-3 text-center">
        <p className="text-sm text-gray-500">Sin permisos</p>
      </div>
    );
  }

  return (
    <header className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-6">

        {/* LOGO */}
        <div className="flex items-center gap-2">
          <img src="/logo-itc.png" className="h-9" alt="ITC Logo" />
          <span className="text-lg font-semibold">Panel RRHH</span>
        </div>

        {/* NAVEGACIÓN ADMIN */}
        <nav className="hidden md:flex items-center gap-6 text-blue-700 font-medium">

          <Link href="/admin/dashboard">Dashboard</Link>
          <Link href="/admin/noticias">Noticias</Link>
          <Link href="/admin/documentos">Documentos</Link>
          <Link href="/admin/anuncios">Anuncios</Link>
          <Link href="/admin/usuarios">Usuarios</Link>
          <Link href="/admin/sugerencias">Sugerencias</Link>
          <Link href="/admin/repositorio">Repositorio</Link>
          
        </nav>

        {/* PERFIL */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-semibold">{user.nombre}</p>
            <p className="text-xs text-gray-600">RRHH</p>
          </div>

          <button
            onClick={logout}
            className="px-3 py-1 rounded bg-red-600 text-white text-sm hover:bg-red-700"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  );
}
