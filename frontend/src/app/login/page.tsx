"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import Image from "next/image"
import { HeaderPublic } from "../../componentes/layout/HeaderPublic"
import Footer from "@/componentes/layout/Footer";
import { useAuth } from "../../lib/auth-context"

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await login(email, password)     // Login real
      router.push("/dashboard")        // Redirección
    } catch (err) {
      alert("Correo o contraseña incorrectos")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8FF]">
      <HeaderPublic />

      <main className="flex flex-1 items-center justify-center px-6">
        <div className="flex bg-white shadow-xl rounded-2xl overflow-hidden max-w-4xl w-full">
          
          {/* IZQUIERDA */}
          <div className="relative hidden md:flex md:w-1/2 bg-gradient-to-br from-[#004AAD] to-[#0078D7] text-white items-center justify-center p-10">
            <Image
              src="/hero-login.png"
              alt="Seguridad y Tecnología"
              fill
              className="object-cover opacity-35 rounded-l-2xl"
              priority
            />
            <div className="relative z-10 text-center">
              <h2 className="text-3xl font-semibold mb-3">Seguridad & Tecnología</h2>
              <p className="text-white/90 text-sm">
                Accede a tu cuenta y forma parte del ecosistema digital ITC.
              </p>
            </div>
          </div>

          {/* DERECHA: FORMULARIO */}
          <div className="flex-1 p-10 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-[#002D6D] mb-1">Intranet ITC</h3>
            <p className="text-sm text-gray-500 mb-6">Accede a tu cuenta</p>

            <form onSubmit={handleLogin} className="space-y-4">
              
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  placeholder="tu@correo.com"
                  className="mt-1 w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-blue-300"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Contraseña
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="mt-1 w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-blue-300"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#002D6D] text-white py-2 rounded-md font-medium hover:bg-[#003A8C] transition"
              >
                {loading ? "Iniciando sesión..." : "Iniciar sesión"}
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
