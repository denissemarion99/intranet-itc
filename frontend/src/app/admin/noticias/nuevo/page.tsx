"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiPost } from "@/lib/api";
import HeaderIntranet from "@/componentes/layout/HeaderIntranet";
import Footer from "@/componentes/layout/Footer";

export default function NuevaNoticia() {
  const router = useRouter();

  const [titulo, setTitulo] = useState("");
  const [contenido, setContenido] = useState("");

  async function handleSubmit(e: any) {
    e.preventDefault();

    await apiPost("/noticia/crear", { titulo, contenido });
    router.push("/admin/noticias");
  }

  return (
    <>
      <HeaderIntranet />

      <div className="p-6 max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Nueva Noticia</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            className="border p-2"
            placeholder="Título"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
          />

          <textarea
            className="border p-2"
            placeholder="Contenido"
            value={contenido}
            onChange={(e) => setContenido(e.target.value)}
          />

          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Crear
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}
