"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import HeaderIntranet from "@/componentes/layout/HeaderIntranet";
import Footer from "@/componentes/layout/Footer";
import { apiGet, apiPatch } from "@/lib/api";

export default function EditarUsuario() {
  const router = useRouter();
  const params = useSearchParams();
  const id = params?.get("id") ?? "";

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [roles, setRoles] = useState<string[]>([]);

  function toggleRole(r: string) {
    setRoles((prev) =>
      prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]
    );
  }

  useEffect(() => {
    if (!id) return;

    apiGet(`/usuarios/${id}`).then((u) => {
      setNombre(u.nombre);
      setEmail(u.email);
      setRoles(u.roles);
    });
  }, [id]);

  async function handleSubmit(e: any) {
    e.preventDefault();

    await apiPatch(`/usuarios/${id}`, {
      nombre,
      email,
      roles,
    });

    router.push("/admin/usuarios");
  }

  return (
    <>
      <HeaderIntranet />

      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Editar Usuario</h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            className="w-full border p-2 rounded"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />

          <input
            className="w-full border p-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div>
            <p className="font-semibold">Roles</p>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={roles.includes("RRHH")}
                onChange={() => toggleRole("RRHH")}
              />
              RRHH
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={roles.includes("USUARIO")}
                onChange={() => toggleRole("USUARIO")}
              />
              Usuario
            </label>
          </div>

          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Guardar Cambios
          </button>

        </form>
      </div>

      <Footer />
    </>
  );
}
