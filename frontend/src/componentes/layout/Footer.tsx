"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#004AAD] text-white py-8 mt-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-sm text-white/90 mb-1"></p>
        <p className="text-xs text-white/70">
          © {year} IT Consultants. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
