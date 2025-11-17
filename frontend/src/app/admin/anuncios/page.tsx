"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiGet, apiDelete } from "@/lib/api";

import HeaderIntranet from "@/componentes/layout/HeaderIntranet";
import Footer from "../../../componentes/layout/Footer";

export default function AdminAnuncios() {
  const [anuncios, setAnuncios] = useState<any[]>([]);

  useEffect(() => {
    apiGet("/anuncios/listar").then((data) => setAnuncios(data));
  }, []);

  async function eliminar(id: number) {
    if (!confirm("¿Eliminar anuncio?")) return;

    await apiDelete(`/anuncios/${id}`);
    setAnuncios((prev) => prev.filter((a) => a.id !== id));
  }

  return (
    <>
      <HeaderIntranet />

      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Gestión de Anuncios</h1>

        <Link
          href="/admin/anuncios/nuevo"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Nuevo Anuncio
        </Link>

        <table className="w-full mt-6 border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Título</th>
              <th className="p-2">Fecha</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {anuncios.map((a) => (
              <tr key={a.id} className="border-b">
                <td className="p-2">{a.titulo}</td>
                <td className="p-2">
                  {new Date(a.fecha_publicacion).toLocaleDateString()}
                </td>
                <td className="p-2 flex gap-3">
                  <Link
                    href={`/admin/anuncios/editar?id=${a.id}`}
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
