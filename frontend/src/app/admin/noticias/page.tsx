"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import HeaderIntranet from "@/componentes/layout/HeaderIntranet";
import Footer from "@/componentes/layout/Footer";
import { apiGet, apiDelete } from "@/lib/api";

// 🟩 TIPO QUE SOLUCIONA TODOS LOS ERRORES
type Noticia = {
  id: number;
  titulo: string;
  fecha_publicacion: string | null;
};

export default function NoticiasAdmin() {
  const [noticias, setNoticias] = useState<Noticia[]>([]);

  useEffect(() => {
    apiGet("/noticia/listar").then((res) => setNoticias(res));
  }, []);

  async function eliminar(id: number) {
    await apiDelete(`/noticia/${id}`);
    setNoticias((prev) => prev.filter((n) => n.id !== id));
  }

  return (
    <>
      <HeaderIntranet />

      <div className="p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Gestión de Noticias</h1>

        <Link
          href="/admin/noticias/nuevo"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Nueva Noticia
        </Link>

        <table className="mt-6 w-full border">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-2">Título</th>
              <th className="p-2">Fecha</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {noticias.map((n) => (
              <tr key={n.id} className="border-b">
                <td className="p-2">{n.titulo}</td>

                <td className="p-2">
                  {n.fecha_publicacion
                    ? new Date(n.fecha_publicacion).toLocaleDateString()
                    : "-"}
                </td>

                <td className="p-2 flex gap-4">
                  <Link
                    href={`/admin/noticias/editar?id=${n.id}`}
                    className="text-blue-600"
                  >
                    Editar
                  </Link>

                  <button
                    onClick={() => eliminar(n.id)}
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
