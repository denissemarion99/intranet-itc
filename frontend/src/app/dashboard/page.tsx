"use client";

import { useEffect, useState } from "react";
import HeaderPrivate from "@/componentes/layout/HeaderPrivate";
import Footer from "@/componentes/layout/Footer";
import { apiGet } from "@/lib/api";

type Noticia = { id: number; titulo: string; fecha_publicacion: string };
type Anuncio = { id: number; titulo: string; fecha_publicacion: string };
type Documento = { id: number; titulo: string; fecha_subida: string };
type Sugerencia = { id: number; titulo: string; estado: string; fecha_creacion: string };

export default function DashboardUsuario() {
  const [noticias, setNoticias] = useState<Noticia[]>([]);
  const [anuncios, setAnuncios] = useState<Anuncio[]>([]);
  const [documentos, setDocumentos] = useState<Documento[]>([]);
  const [sugerencias, setSugerencias] = useState<Sugerencia[]>([]);

  useEffect(() => {
    apiGet("/noticia/listar").then((res) => setNoticias(res.slice(0, 4)));
    apiGet("/anuncios/listar").then((res) => setAnuncios(res.slice(0, 4)));
    apiGet("/documento/listar").then((res) => setDocumentos(res.slice(0, 4)));
    apiGet("/reclamos/mis-reclamos").then((res) => setSugerencias(res.slice(0, 4)));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#F5F8FF] to-[#EAF2FF]">
      <HeaderPrivate />

      <main className="flex-1 max-w-7xl mx-auto px-6 py-10">

        {/* Encabezado */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-[#004AAD]">
            Bienvenid@ 👋
          </h1>
          <p className="text-gray-600 mt-1">
            Aquí tienes un resumen rápido de las novedades y recursos.
          </p>
          <div className="mt-3 w-24 h-1 bg-[#0078D7] rounded-full"></div>
        </div>

        {/* GRID PRINCIPAL */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* TARJETA GENERICA */}
          {[
            {
              titulo: "Últimas Noticias",
              items: noticias,
              empty: "No hay noticias.",
              link: "/noticias",
              fechaKey: "fecha_publicacion",
              color: "blue"
            },
            {
              titulo: "Anuncios Importantes",
              items: anuncios,
              empty: "No hay anuncios.",
              link: "/anuncios",
              fechaKey: "fecha_publicacion",
              color: "purple"
            },
            {
              titulo: "Documentos Disponibles",
              items: documentos,
              empty: "No hay documentos.",
              link: "/documentos",
              fechaKey: "fecha_subida",
              color: "green"
            },
            {
              titulo: "Mis Sugerencias",
              items: sugerencias,
              empty: "No has enviado sugerencias.",
              link: "/sugerencias",
              fechaKey: "fecha_creacion",
              color: "orange"
            },
          ].map((card, idx) => (
            <section
              key={idx}
              className="bg-white shadow-sm border border-gray-200 rounded-xl p-5 transition transform hover:-translate-y-1 hover:shadow-lg"
            >
              <h2 className="text-xl font-semibold text-[#004AAD] mb-3">
                {card.titulo}
              </h2>

              {card.items.length === 0 ? (
                <p className="text-gray-500">{card.empty}</p>
              ) : (
                <ul className="space-y-3">
                  {card.items.map((item: any) => (
                    <li
                      key={item.id}
                      className="p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition"
                    >
                      <p className="font-medium text-gray-900">{item.titulo}</p>

                      <p className="text-xs text-gray-500">
                        {new Date(item[card.fechaKey]).toLocaleDateString("es-CL")}
                      </p>

                      {/* ESTADO para sugerencias */}
                      {item.estado && (
                        <p
                          className={`text-xs mt-1 font-semibold ${
                            item.estado === "PENDIENTE"
                              ? "text-yellow-600"
                              : "text-green-700"
                          }`}
                        >
                          {item.estado}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              <a
                href={card.link}
                className="block mt-4 text-[#004AAD] hover:text-[#002d73] text-sm font-medium"
              >
                Ver todo →
              </a>
            </section>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
