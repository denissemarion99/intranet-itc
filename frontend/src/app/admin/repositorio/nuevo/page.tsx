"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import HeaderIntranet from "@/componentes/layout/HeaderIntranet";
import Footer from "@/componentes/layout/Footer";
import { apiPost } from "@/lib/api";

export default function NuevoArchivoRepositorio() {
  const router = useRouter();

  const [nombre, setNombre] = useState("");
  const [archivo, setArchivo] = useState<File | null>(null);

  async function handleSubmit(e: any) {
    e.preventDefault();

    const form = new FormData();
    form.append("nombre", nombre);
    if (archivo) form.append("archivo", archivo);

    await apiPost("/repositorio/subir", form);

    router.push("/admin/repositorio");
  }

  return (
    <>
      <HeaderIntranet />

      <div className="max-w-4xl mx-auto p-6">

        <h1 className="text-2xl font-bold mb-4">Subir Archivo al Repositorio</h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            placeholder="Nombre del archivo"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full border p-2 rounded"
            required
          />

          <input
            type="file"
            onChange={(e) => setArchivo(e.target.files?.[0] ?? null)}
            className="w-full border p-2 rounded"
            required
          />

          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Subir Archivo
          </button>

        </form>
      </div>

      <Footer />
    </>
  );
}
