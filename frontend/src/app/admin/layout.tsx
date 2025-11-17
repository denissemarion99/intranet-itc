"use client";

import { useAuth } from "@/lib/auth-context";
import { redirect } from "next/navigation";
import HeaderIntranetAdmin from "@/componentes/layout/HeaderIntranet";
import Footer from "@/componentes/layout/Footer";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return <p>Cargando...</p>;

  if (!user || !user.roles.includes("RRHH")) {
    return redirect("/dashboard");
  }

  return (
    <>
      <HeaderIntranetAdmin />

      <main className="p-6 max-w-7xl mx-auto">
        {children}
      </main>

      <Footer />
    </>
  );
}
