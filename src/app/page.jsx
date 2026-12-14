"use client";
import MovimientosTable from "../components/MovimientosTable";
import RegistroForm from "../components/RegistroForm";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-gray-100">
      {/* Encabezado general */}
      <header className="bg-gray-900 text-white py-6 px-8 shadow-md">
        <h1 className="text-3xl font-bold text-center">
          Mi Proyecto de Presupuesto
        </h1>
      </header>

      {/* Contenido principal */}
      <div className="p-6 grid grid-cols-2 gap-6">
        <div>
          <MovimientosTable />
        </div>
        <div>
          <RegistroForm />
        </div>
      </div>
    </main>
  );
}
