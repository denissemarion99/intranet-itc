"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { apiGet, apiPatch } from "@/lib/api";
import HeaderIntranet from "../../../../componentes/layout/HeaderIntranet";
import Footer from "../../../../componentes/layout/Footer";



export default function EditarAnuncio() {
const router = useRouter();

const searchParams = useSearchParams();
const id = searchParams?.get("id") ?? "";


  const [titulo, setTitulo] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    if (!id) return;

    apiGet(`/anuncios/${id}`).then((res) => {
      setTitulo(res.titulo);
      setMensaje(res.mensaje);
    });
  }, [id]);

  async function handleSubmit(e: any) {
    e.preventDefault();

    await apiPatch(`/anuncios/${id}`, {
      titulo,
      mensaje,
    });

    router.push("/admin/anuncios");
  }

  return (
    <>
      <HeaderIntranet />

      <div className="p-6 max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Editar Anuncio</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            className="border p-2"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
          />

          <textarea
            className="border p-2"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
          />

          <button className="px-4 py-2 bg-blue-600 text-white rounded">
            Guardar Cambios
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}
