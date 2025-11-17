"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import HeaderIntranet from "@/componentes/layout/HeaderIntranet";
import Footer from "@/componentes/layout/Footer";
import { apiGet, apiDelete } from "@/lib/api";

type Documento = {
  id: number;
  titulo: string;
  archivo_url: string;
  fecha_publicacion: string | null;
};

export default function DocumentosAdmin() {
  const [documentos, setDocumentos] = useState<Documento[]>([]);

  useEffect(() => {
    apiGet("/documentos/listar").then((res) => setDocumentos(res));
  }, []);

  async function eliminar(id: number) {
    await apiDelete(`/documentos/${id}`);
    setDocumentos((prev) => prev.filter((d) => d.id !== id));
  }

  return (
    <>
      <HeaderIntranet />

      <div className="p-6 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-[#004AAD] mb-6">
          Gestión de Documentos
        </h1>

        <Link
          href="/admin/documentos/nuevo"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Nuevo Documento
        </Link>

        <table className="mt-6 w-full border">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-2">Título</th>
              <th className="p-2">Fecha</th>
              <th className="p-2">Archivo</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {documentos.map((d) => (
              <tr key={d.id} className="border-b">
                <td className="p-2">{d.titulo}</td>

                <td className="p-2">
                  {d.fecha_publicacion
                    ? new Date(d.fecha_publicacion).toLocaleDateString()
                    : "-"}
                </td>

                <td className="p-2">
                  <a
                    href={d.archivo_url}
                    target="_blank"
                    className="text-blue-600 underline"
                  >
                    Ver PDF
                  </a>
                </td>

                <td className="p-2 flex gap-4">
                  <Link
                    href={`/admin/documentos/editar?id=${d.id}`}
                    className="text-blue-600"
                  >
                    Editar
                  </Link>

                  <button
                    onClick={() => eliminar(d.id)}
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
