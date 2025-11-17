"use client";

import { useState } from "react";
import { apiPost } from "@/lib/api";
import { useRouter } from "next/navigation";

import HeaderIntranet from "@/componentes/layout/HeaderIntranet";
import Footer from "../../../../componentes/layout/Footer";

export default function NuevoAnuncio() {
  const router = useRouter();

  const [titulo, setTitulo] = useState("");
  const [mensaje, setMensaje] = useState("");

  async function handleSubmit(e: any) {
    e.preventDefault();

    await apiPost("/anuncios/crear", {
      titulo,
      mensaje,
    });

    router.push("/admin/anuncios");
  }

  return (
    <>
      <HeaderIntranet />

      <div className="p-6 max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Crear Anuncio</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            className="border p-2"
            placeholder="Título"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
          />

          <textarea
            className="border p-2"
            placeholder="Mensaje"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
          />

          <button className="px-4 py-2 bg-blue-600 text-white rounded">
            Crear Anuncio
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}
