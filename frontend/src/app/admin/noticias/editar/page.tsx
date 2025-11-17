"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { apiGet, apiPatch } from "@/lib/api";
import HeaderIntranet from "@/componentes/layout/HeaderIntranet";
import Footer from "@/componentes/layout/Footer";

export default function EditarNoticia() {
  const router = useRouter();
  const params = useSearchParams();
  const id = params?.get("id") ?? "";

  const [titulo, setTitulo] = useState("");
  const [contenido, setContenido] = useState("");

  useEffect(() => {
    if (!id) return;

    apiGet(`/noticia/${id}`).then((res) => {
      setTitulo(res.titulo);
      setContenido(res.contenido);
    });
  }, [id]);

  async function handleSubmit(e: any) {
    e.preventDefault();

    await apiPatch(`/noticia/${id}`, { titulo, contenido });
    router.push("/admin/noticias");
  }

  return (
    <>
      <HeaderIntranet />

      <div className="p-6 max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Editar Noticia</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            className="border p-2"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
          />

          <textarea
            className="border p-2"
            value={contenido}
            onChange={(e) => setContenido(e.target.value)}
          />

          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Guardar cambios
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}
