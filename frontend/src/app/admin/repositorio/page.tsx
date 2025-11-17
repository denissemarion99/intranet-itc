"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import HeaderIntranet from "@/componentes/layout/HeaderIntranet";
import Footer from "@/componentes/layout/Footer";
import { apiGet, apiDelete } from "@/lib/api";

type Archivo = {
  id: number;
  nombre: string;
  url: string;
  fecha: string;
};

export default function RepositorioAdmin() {
  const [archivos, setArchivos] = useState<Archivo[]>([]);

  useEffect(() => {
    apiGet("/repositorio/listar").then((res) => setArchivos(res));
  }, []);

  async function eliminar(id: number) {
    await apiDelete(`/repositorio/${id}`);
    setArchivos((prev) => prev.filter((a) => a.id !== id));
  }

  return (
    <>
      <HeaderIntranet />

      <div className="p-6 max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-[#004AAD] mb-6">Repositorio</h1>

        <Link
          href="/admin/repositorio/nuevo"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Subir Archivo
        </Link>

        <table className="mt-6 w-full border">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-2">Nombre</th>
              <th className="p-2">Fecha</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {archivos.map((a) => (
              <tr key={a.id} className="border-b">
                <td className="p-2">{a.nombre}</td>

                <td className="p-2">
                  {new Date(a.fecha).toLocaleDateString()}
                </td>

                <td className="p-2 flex gap-3">

                  <a
                    href={a.url}
                    target="_blank"
                    className="text-green-600"
                  >
                    Descargar
                  </a>

                  <Link
                    href={`/admin/repositorio/editar?id=${a.id}`}
                    className="text-blue-600"
                  >
                    Editar
                  </Link>

                  <button
                    onClick={() => eliminar(a.id)}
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
