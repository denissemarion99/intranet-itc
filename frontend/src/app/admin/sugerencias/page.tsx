"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import HeaderIntranet from "@/componentes/layout/HeaderIntranet";
import Footer from "@/componentes/layout/Footer";
import { apiGet, apiDelete } from "@/lib/api";

type Sugerencia = {
  id: number;
  asunto: string;
  mensaje: string;
  fecha: string | null;
  estado: string; // ej: "pendiente", "revisado"
  usuario_email: string;
};

export default function SugerenciasAdmin() {
  const [sugerencias, setSugerencias] = useState<Sugerencia[]>([]);

  useEffect(() => {
    apiGet("/sugerencias/listar").then((res) => setSugerencias(res));
  }, []);

  async function eliminar(id: number) {
    await apiDelete(`/sugerencias/${id}`);
    setSugerencias((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <>
      <HeaderIntranet />

      <div className="p-6 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-[#004AAD] mb-6">
          Gestión de Sugerencias
        </h1>

        <table className="mt-6 w-full border">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-2">Asunto</th>
              <th className="p-2">Usuario</th>
              <th className="p-2">Fecha</th>
              <th className="p-2">Estado</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {sugerencias.map((s) => (
              <tr key={s.id} className="border-b">
                <td className="p-2">{s.asunto}</td>
                <td className="p-2">{s.usuario_email}</td>
                <td className="p-2">
                  {s.fecha ? new Date(s.fecha).toLocaleDateString() : "-"}
                </td>
                <td className="p-2">{s.estado}</td>

                <td className="p-2 flex gap-4">
                  <Link
                    href={`/admin/sugerencias/editar?id=${s.id}`}
                    className="text-blue-600"
                  >
                    Revisar
                  </Link>

                  <button
                    onClick={() => eliminar(s.id)}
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
