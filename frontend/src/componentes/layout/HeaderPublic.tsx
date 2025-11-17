"use client"

import Link from "next/link"
import Image from "next/image"

export function HeaderPublic() {
  return (
    <header className="bg-gradient-to-r from-[#004AAD] to-[#0078D7] text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        {/* 🔹 Logo ITC */}
        <div className="flex items-center gap-3">
          <Image
            src="/itc-logo.png"
            alt="ITConsultants"
            width={50}
            height={50}
            className="object-contain rounded-md"
            priority
          />
          <div>
            <h1 className="font-semibold text-lg leading-tight">IT Consultants</h1>
            <p className="text-sm opacity-80 -mt-1">Servicios Tecnológicos y Ciberseguridad</p>
          </div>
        </div>

      </div>
    </header>
  )
}
