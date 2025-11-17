"use client";

import { useEffect, useState } from "react";
import HeaderPrivate from "@/componentes/layout/HeaderPrivate";
import Footer from "@/componentes/layout/Footer";
import { useRouter } from "next/navigation";

export default function AnunciosPage() {
  const [anuncios, setAnuncios] = useState<any[]>([]);
  const [usuario, setUsuario] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem("usuario");
    if (userData) setUsuario(JSON.parse(userData));

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/anuncio/listar`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setAnuncios(data))
      .catch((err) => console.error("Error al cargar anuncios:", err));
  }, []);

  const esRRHH = usuario?.roles?.includes("RRHH");

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#F5F8FF] to-[#EAF2FF]">
      <HeaderPrivate />

      <main className="flex-1 max-w-7xl mx-auto px-6 py-10">

        {/* Encabezado */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-[#004AAD] mb-2">Anuncios</h1>
            <p className="text-gray-600 text-sm">
              Comunicados importantes y avisos internos de ITConsultants.
            </p>
            <div className="mt-3 w-20 h-1 bg-[#0078D7] rounded-full"></div>
          </div>

          {/* Solo RRHH puede crear anuncios */}
          {esRRHH && (
            <button
              onClick={() => router.push("/admin/anuncios/nuevo")}
              className="bg-[#004AAD] text-white px-4 py-2 rounded-md hover:bg-[#003a8c] transition"
            >
              + Nuevo Anuncio
            </button>
          )}
        </div>

        {/* Listado */}
        {anuncios.length === 0 ? (
          <p className="text-gray-500 text-sm text-center mt-20">
            No hay anuncios publicados.
          </p>
        ) : (
          <div className="space-y-5">
            {anuncios.map((a) => (
              <div
                key={a.id}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 p-6"
              >
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-lg font-semibold text-[#004AAD]">
                    {a.titulo}
                  </h2>
                  <span className="text-xs text-gray-400">
                    {new Date(a.fecha_publicacion).toLocaleDateString("es-CL")}
                  </span>
                </div>

                <p className="text-gray-700 text-sm leading-relaxed mb-3">
                  {a.mensaje}
                </p>

                <div className="text-xs text-gray-500 italic">
                  Publicado por{" "}
                  <span className="text-[#004AAD] font-medium">
                    {a.Usuario?.nombre || "RRHH"}
                  </span>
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
