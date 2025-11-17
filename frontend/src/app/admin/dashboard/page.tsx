"use client";

import { useEffect, useState } from "react";
import HeaderIntranet from "@/componentes/layout/HeaderIntranet";
import Footer from "@/componentes/layout/Footer";
import { apiGet } from "@/lib/api";

type Stats = {
  usuarios: number;
  documentos: number;
  sugerencias: number;
  anuncios: number;
};

type Sugerencia = {
  id: number;
  asunto: string;
  usuario_email: string;
  fecha: string;
};

export default function DashboardAdmin() {
  const [stats, setStats] = useState<Stats>({
    usuarios: 0,
    documentos: 0,
    sugerencias: 0,
    anuncios: 0,
  });

  const [ultimas, setUltimas] = useState<Sugerencia[]>([]);

  useEffect(() => {
    apiGet("/admin/stats").then((res) => setStats(res));
    apiGet("/sugerencias/ultimas").then((res) => setUltimas(res));
  }, []);

  return (
    <>
      <HeaderIntranet />

      <div className="p-6 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-[#004AAD] mb-6">
          Dashboard Administrativo
        </h1>

        {/* Tarjetas de métricas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 shadow rounded">
            <p className="text-gray-500">Usuarios</p>
            <p className="text-2xl font-bold">{stats.usuarios}</p>
          </div>

          <div className="bg-white p-4 shadow rounded">
            <p className="text-gray-500">Documentos</p>
            <p className="text-2xl font-bold">{stats.documentos}</p>
          </div>

          <div className="bg-white p-4 shadow rounded">
            <p className="text-gray-500">Sugerencias</p>
            <p className="text-2xl font-bold">{stats.sugerencias}</p>
          </div>

          <div className="bg-white p-4 shadow rounded">
            <p className="text-gray-500">Anuncios</p>
            <p className="text-2xl font-bold">{stats.anuncios}</p>
          </div>
        </div>

        {/* Últimas sugerencias */}
        <h2 className="text-xl font-bold mb-3">Últimas sugerencias</h2>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-2">Asunto</th>
              <th className="p-2">Usuario</th>
              <th className="p-2">Fecha</th>
            </tr>
          </thead>
          <tbody>
            {ultimas.map((s) => (
              <tr key={s.id} className="border-b">
                <td className="p-2">{s.asunto}</td>
                <td className="p-2">{s.usuario_email}</td>
                <td className="p-2">
                  {new Date(s.fecha).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Footer />
    </>
  );
}
