"use client";

import { User, LogOut, Bell, Menu, X, Folder, Settings } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HeaderPrivate() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const userEmail = user?.email || "usuario@itc.com";
  const userName = userEmail.split("@")[0];

  const esRRHH = Array.isArray(user?.roles) && user?.roles.includes("RRHH");

  return (
    <header className="bg-[#004AAD] sticky top-0 z-50 shadow-md text-white">
      <div className="container mx-auto px-4 py-3">

        <div className="flex items-center justify-between gap-4">

          {/* LOGO */}
          <Link
            href="/dashboard"
            className="flex items-center gap-3 hover:opacity-90 transition-opacity flex-shrink-0"
          >
            <img
              src="/itc-logo.png"
              alt="ITConsultants"
              className="w-10 h-10 rounded-lg bg-white p-1 shadow-sm object-contain"
            />
            <div className="hidden sm:block leading-tight">
              <h2 className="font-semibold text-sm md:text-base text-white">
                IT Consultants
              </h2>
              <p className="text-xs text-gray-100 opacity-80">Intranet</p>
            </div>
          </Link>

          {/* NAVEGACIÓN DESKTOP */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/noticias" className="text-sm font-medium hover:text-[#9EC9FF] transition">
              Noticias
            </Link>

            <Link href="/documentos" className="text-sm font-medium hover:text-[#9EC9FF] transition">
              Documentos
            </Link>

            <Link href="/anuncios" className="text-sm font-medium hover:text-[#9EC9FF] transition">
              Anuncios
            </Link>

            <Link href="/sugerencias" className="text-sm font-medium hover:text-[#9EC9FF] transition">
              Sugerencias
            </Link>

            {esRRHH && (
              <Link
                href="/admin"
                className="text-sm font-semibold text-yellow-300 hover:text-yellow-400 transition"
              >
                Administración
              </Link>
            )}
          </nav>

          {/* PERFIL / NOTIFICACIONES */}
          <div className="flex items-center gap-3 md:gap-4 relative">

            <button className="relative hover:text-[#9EC9FF] transition">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-yellow-400 rounded-full"></span>
            </button>

            {/* MENU DE USUARIO */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-lg hover:bg-white/20 transition"
              >
                <User className="h-4 w-4 text-white" />
                <span className="text-sm font-medium">{userName}</span>

                <svg className="h-4 w-4 text-gray-200" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white text-gray-800 border rounded-lg shadow-lg z-50 overflow-hidden">

                  {/* SOLO USUARIO */}
                  <Link
                    href="/repositorio"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    <Folder className="h-4 w-4 text-[#004AAD]" />
                    Mi Repositorio
                  </Link>

                  {/* SOLO RRHH */}
                  {esRRHH && (
                    <Link
                      href="/admin"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-100"
                    >
                      <Settings className="h-4 w-4 text-[#004AAD]" />
                      Administración
                    </Link>
                  )}

                  {/* LOGOUT */}
                  <button
                    onClick={() => {
                      setUserMenuOpen(false);
                      handleLogout();
                    }}
                    className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    <LogOut className="h-4 w-4" />
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>

            {/* BOTÓN MOBILE */}
            <button
              className="md:hidden text-white hover:text-[#9EC9FF]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

          </div>
        </div>

        {/* MENÚ MOBILE */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 border-t border-white/20 pt-4">

            <Link href="/noticias" className="block text-sm font-medium hover:text-[#9EC9FF]">
              Noticias
            </Link>
            <Link href="/documentos" className="block text-sm font-medium hover:text-[#9EC9FF]">
              Documentos
            </Link>
            <Link href="/anuncios" className="block text-sm font-medium hover:text-[#9EC9FF]">
              Anuncios
            </Link>
            <Link href="/sugerencias" className="block text-sm font-medium hover:text-[#9EC9FF]">
              Sugerencias
            </Link>

            {esRRHH && (
              <Link href="/admin" className="block text-sm font-medium text-yellow-300 hover:text-yellow-400">
                Administración
              </Link>
            )}

            <button
              onClick={() => {
                handleLogout();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-md bg-white/10 hover:bg-white/20 transition"
            >
              <LogOut className="h-4 w-4" />
              Salir
            </button>

          </div>
        )}
      </div>
    </header>
  );
}
