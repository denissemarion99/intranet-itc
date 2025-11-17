"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { apiGet, apiPatch } from "@/lib/api";
import HeaderIntranet from "@/componentes/layout/HeaderIntranet";
import Footer from "@/componentes/layout/Footer";

export default function EditarDocumento() {
  const params = useSearchParams();
  const id = params?.get("id") ?? "";
  const router = useRouter();

  const [titulo, setTitulo] = useState("");
  const [archivo, setArchivo] = useState<File | null>(null);

  useEffect(() => {
    if (!id) return;
    apiGet(`/documentos/${id}`).then((res) => {
      setTitulo(res.titulo);
    });
  }, [id]);

  async function handleSubmit(e: any) {
    e.preventDefault();

    const form = new FormData();
    form.append("titulo", titulo);
    if (archivo) form.append("archivo", archivo);

    await apiPatch(`/documentos/${id}`, form);
    router.push("/admin/documentos");
  }

  return (
    <>
      <HeaderIntranet />

      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Editar Documento</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            className="w-full border p-2 rounded"
          />

          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setArchivo(e.target.files?.[0] ?? null)}
            className="w-full border p-2 rounded"
          />

          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Guardar Cambios
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}
