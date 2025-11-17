"use client";

import { useEffect, useState } from "react";
import HeaderPrivate from "@/componentes/layout/HeaderPrivate";
import Footer from "@/componentes/layout/Footer";

export default function RepositorioUsuario() {
  const [archivos, setArchivos] = useState<any[]>([]);

  useEffect(() => {
    async function cargar() {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/repositorio/mio`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (!res.ok) return console.error("Error repositorio");
        const data = await res.json();
        setArchivos(data);

      } catch (error) {
        console.error("Error cargando repositorio:", error);
      }
    }

    cargar();
  }, []);

  async function eliminarArchivo(id: number) {
    if (!confirm("¿Eliminar este archivo del repositorio?")) return;

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/repositorio/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    if (res.ok) {
      setArchivos((prev) => prev.filter((a) => a.id !== id));
    }
  }

  function icono(ext: string) {
    switch ((ext || "").toLowerCase()) {
      case "pdf":
        return "📄";
      case "png":
      case "jpg":
      case "jpeg":
        return "🖼️";
      case "doc":
      case "docx":
        return "📝";
      case "xls":
      case "xlsx":
        return "📊";
      default:
        return "📁";
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#F5F8FF] to-[#EAF2FF]">
      <HeaderPrivate />

      <main className="flex-1 max-w-6xl mx-auto px-6 py-10">

        {/* Título */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-[#004AAD]">Mi Repositorio</h1>
          <p className="text-gray-600 text-sm">
            Documentos que has guardado desde el módulo Documentos.
          </p>
          <div className="mt-3 w-20 h-1 bg-[#0078D7] rounded-full"></div>
        </div>

        {/* Contenido */}
        {archivos.length === 0 ? (
          <p className="text-center text-gray-500 mt-20 text-sm">
            No tienes documentos guardados aún.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {archivos.map((file) => (
              <div
                key={file.id}
                className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition flex flex-col"
              >
                {/* Icono + título */}
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{icono(file.extension)}</span>

                  <div className="flex-1 min-w-0">
                    <h2 className="font-semibold text-[#004AAD] text-base truncate">
                      {file.titulo}
                    </h2>
                    <p className="text-xs text-gray-500 uppercase">
                      {file.extension}
                    </p>
                  </div>
                </div>

                {/* Fecha */}
                <p className="text-xs text-gray-400 mt-4">
                  Guardado el{" "}
                  {new Date(file.fecha_guardado).toLocaleDateString("es-CL")}
                </p>

                {/* Botones */}
                <div className="mt-auto flex justify-between items-center pt-4">

                  {/* DESCARGAR */}
                  <a
                    href={`${process.env.NEXT_PUBLIC_API_URL}/repositorio/descargar/${file.id}`}
                    className="px-3 py-1.5 text-xs bg-[#004AAD] text-white rounded-lg hover:bg-[#003a8c] transition"
                  >
                    Descargar
                  </a>

                  {/* ELIMINAR */}
                  <button
                    onClick={() => eliminarArchivo(file.id)}
                    className="px-3 py-1.5 text-xs bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
