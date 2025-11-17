export default function AdminMain() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Panel de Administración</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        <a href="/admin/noticias" className="block p-4 bg-white shadow rounded">
          Gestión de Noticias
        </a>

        <a href="/admin/documentos" className="block p-4 bg-white shadow rounded">
          Gestión de Documentos
        </a>

        <a href="/admin/anuncios" className="block p-4 bg-white shadow rounded">
          Gestión de Anuncios
        </a>

        <a href="/admin/sugerencias" className="block p-4 bg-white shadow rounded">
          Ver Sugerencias de Usuarios
        </a>

      </div>
    </div>
  );
}
