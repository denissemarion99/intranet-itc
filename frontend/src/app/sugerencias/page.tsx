"use client";

import { useEffect, useState } from "react";
import HeaderPrivate from "@/componentes/layout/HeaderPrivate";
import Footer from "@/componentes/layout/Footer";
import { useRouter } from "next/navigation";

export default function NuevaSugerencia() {
  const [usuario, setUsuario] = useState<any>(null);
  const [tipo, setTipo] = useState("Sugerencia");
  const [titulo, setTitulo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem("usuario");
    if (userData) setUsuario(JSON.parse(userData));
  }, []);

  async function enviar() {
    if (!titulo.trim()) return alert("El título es obligatorio");
    if (!mensaje.trim()) return alert("La descripción es obligatoria");

    const payload = {
      tipo,
      titulo,
      mensaje,
    };

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/sugerencia/crear`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(payload),
      }
    );

    if (res.ok) {
      alert("Gracias, tu formulario fue enviado con éxito ✔");
      router.push("/sugerencias");
    } else {
      alert("Error al enviar la sugerencia ❌");
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#F5F8FF] to-[#EAF2FF]">
      <HeaderPrivate />

      <main className="flex-1 max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-[#004AAD] mb-6">
          Nueva Sugerencia / Reclamo
        </h1>

        {/* Formulario */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 space-y-6">
          
          {/* Tipo */}
          <div>
            <label className="text-sm font-medium text-gray-700">Tipo</label>
            <select
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-blue-300 focus:border-[#004AAD]"
            >
              <option value="Sugerencia">Sugerencia</option>
              <option value="Reclamo">Reclamo</option>
            </select>
          </div>

          {/* Título */}
          <div>
            <label className="text-sm font-medium text-gray-700">Título</label>
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Escribe un título corto"
              className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-blue-300 focus:border-[#004AAD]"
            />
          </div>

          {/* Descripción */}
          <div>
            <label className="text-sm font-medium text-gray-700">Descripción</label>
            <textarea
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              className="w-full mt-1 p-3 h-40 border border-gray-300 rounded-lg resize-none focus:ring-blue-300 focus:border-[#004AAD]"
              placeholder="Describe tu sugerencia o reclamo con detalle…"
            ></textarea>
          </div>

          {/* Botón */}
          <div className="flex justify-end">
            <button
              onClick={enviar}
              className="px-6 py-2 rounded-lg bg-[#004AAD] text-white hover:bg-[#003680] transition shadow"
            >
              Enviar formulario
            </button>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
