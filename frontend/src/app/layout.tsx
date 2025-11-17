import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { Inter } from "next/font/google"
import { AuthProvider } from "../lib/auth-context" // 👈 Importante

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Intranet ITC",
  description: "Plataforma de Gestión ITC — Servicios Tecnológicos y Ciberseguridad",
  icons: {
    icon: "/favicon.ico", // 🟦 Asegúrate de tenerlo en /public
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-[#F5F8FF] text-gray-900`}>
        {/* 🟦 Proveedor global de autenticación */}
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
