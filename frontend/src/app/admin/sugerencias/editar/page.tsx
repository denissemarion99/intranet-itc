"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import HeaderIntranet from "@/componentes/layout/HeaderIntranet";
import Footer from "@/componentes/layout/Footer";
import { apiGet, apiPatch } from "@/lib/api";

export default function EditarSugerencia() {
  const params = useSearchParams();
  const id = params?.get("id") ?? "";
  const router = useRouter();

  const [asunto, setAsunto] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [estado, setEstado] = useState("pendiente");

  useEffect(() => {
    if (!id) return;

    apiGet(`/sugerencias/${id}`).then((res) => {
      setAsunto(res.asunto);
      setMensaje(res.mensaje);
      setEstado(res.estado);
    });
  }, [id]);

  async function handleSubmit(e: any) {
    e.preventDefault();

    await apiPatch(`/sugerencias/${id}`, {
      asunto,
      mensaje,
      estado,
    });

    router.push("/admin/sugerencias");
  }

  return (
    <>
      <HeaderIntranet />

      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Revisar Sugerencia</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            className="w-full border p-2 rounded"
            value={asunto}
            onChange={(e) => setAsunto(e.target.value)}
            disabled
          />

          <textarea
            className="w-full border p-2 rounded h-32"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            disabled
          />

          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            className="w-full border p-2 rounded"
          >
            <option value="pendiente">Pendiente</option>
            <option value="revisado">Revisado</option>
          </select>

          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Guardar Cambios
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}
