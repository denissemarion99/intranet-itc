"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import HeaderIntranet from "@/componentes/layout/HeaderIntranet";
import Footer from "@/componentes/layout/Footer";
import { apiGet, apiDelete } from "@/lib/api";

type Usuario = {
  id: number;
  nombre: string;
  email: string;
  roles: string[];
};

export default function UsuariosAdmin() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);

  useEffect(() => {
    apiGet("/usuarios/listar").then((res) => setUsuarios(res));
  }, []);

  async function eliminar(id: number) {
    await apiDelete(`/usuarios/${id}`);
    setUsuarios((prev) => prev.filter((u) => u.id !== id));
  }

  return (
    <>
      <HeaderIntranet />

      <div className="p-6 max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-[#004AAD] mb-5">Gestión de Usuarios</h1>

        <Link
          href="/admin/usuarios/nuevo"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Nuevo Usuario
        </Link>

        <table className="w-full border mt-6">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-2">Nombre</th>
              <th className="p-2">Email</th>
              <th className="p-2">Roles</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id} className="border-b">
                <td className="p-2">{u.nombre}</td>
                <td className="p-2">{u.email}</td>
                <td className="p-2">{u.roles.join(", ")}</td>

                <td className="p-2 flex gap-4">
                  <Link
                    href={`/admin/usuarios/editar?id=${u.id}`}
                    className="text-blue-600"
                  >
                    Editar
                  </Link>

                  <button
                    onClick={() => eliminar(u.id)}
                    className="text-red-600"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

      <Footer />
    </>
  );
}
