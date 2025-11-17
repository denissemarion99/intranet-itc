"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import HeaderIntranet from "@/componentes/layout/HeaderIntranet";
import Footer from "@/componentes/layout/Footer";
import { apiGet, apiPatch } from "@/lib/api";

export default function EditarArchivoRepositorio() {
  const params = useSearchParams();
  const id = params?.get("id") ?? "";
  const router = useRouter();

  const [nombre, setNombre] = useState("");

  useEffect(() => {
    if (!id) return;

    apiGet(`/repositorio/${id}`).then((res) => {
      setNombre(res.nombre);
    });
  }, [id]);

  async function handleSubmit(e: any) {
    e.preventDefault();

    await apiPatch(`/repositorio/${id}`, { nombre });

    router.push("/admin/repositorio");
  }

  return (
    <>
      <HeaderIntranet />

      <div className="max-w-4xl mx-auto p-6">

        <h1 className="text-2xl font-bold mb-4">Editar Archivo</h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full border p-2 rounded"
            required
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
