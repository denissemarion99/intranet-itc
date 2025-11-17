"use client"

import { useEffect, useState } from "react"
import HeaderPrivate from "@/componentes/layout/HeaderPrivate"
import Footer from "@/componentes/layout/Footer"
import { useRouter } from "next/navigation"

export default function NoticiasPage() {

  const [noticias, setNoticias] = useState<any[]>([])
  const [usuario, setUsuario] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {

    const userData = localStorage.getItem("usuario")
    if (userData) setUsuario(JSON.parse(userData))

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/noticia/listar`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then(res => res.json())
      .then(data => setNoticias(data))
      .catch(err => console.error("Error al cargar noticias:", err))
  }, [])

  const esRRHH = usuario?.roles?.includes("RRHH")

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#F5F8FF] to-[#EAF2FF]">
      <HeaderPrivate />

      <main className="flex-1 max-w-7xl mx-auto px-6 py-10">

        {/* ENCABEZADO */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-[#004AAD] mb-2">
              Noticias Internas
            </h1>
            <p className="text-gray-600 text-sm">
              Comunicados oficiales, avisos internos y actualizaciones de ITConsultants.
            </p>
            <div className="mt-3 w-20 h-1 bg-[#0078D7] rounded-full"></div>
          </div>

          {esRRHH && (
            <button
              onClick={() => router.push("/admin/noticias/nuevo")}
              className="bg-[#004AAD] text-white px-4 py-2 rounded-md hover:bg-[#003a8c] transition"
            >
              + Nueva Noticia
            </button>
          )}
        </div>

        {/* LISTADO */}
        {noticias.length === 0 ? (
          <p className="text-gray-500 text-sm text-center mt-20">
            No hay noticias publicadas.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {noticias.map((n) => (
              <div
                key={n.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 hover:shadow-lg transition flex flex-col"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-md text-xs font-semibold">
                    ITC News
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(n.fecha_publicacion).toLocaleDateString("es-CL")}
                  </span>
                </div>

                <h2 className="text-lg font-semibold text-[#004AAD] mb-2">
                  {n.titulo}
                </h2>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {n.contenido}
                </p>

                <p className="text-xs text-gray-500 italic mt-auto">
                  Publicado por{" "}
                  <span className="font-medium text-[#004AAD]">
                    {n.Usuario?.nombre || "RRHH"}
                  </span>
                </p>
              </div>
            ))}
          </div>
        )}

      </main>

      <Footer />
    </div>
  )
}
