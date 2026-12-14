"use client";
import { usePresupuesto } from "../context/PresupuestoContext";
import Resumen from "./Resumen";

export default function MovimientosTable() {
    const { ingresos, gastos, totalIngresos, totalGastos } = usePresupuesto();

    return (
        <div className="mt-4 space-y-6">
            {/* Bloque de Gastos */}
            <div className="border border-gray-700 rounded bg-gray-900 shadow">
                <div className="flex justify-between items-center p-4">
                    <h2 className="font-bold text-white">Gastos</h2>
                    <span className="text-sm font-semibold text-red-400">
                        Total: ${totalGastos.toFixed(2)}
                    </span>
                </div>
                {/* Tabla */}
                <table className="w-full text-sm text-gray-200">
                    <thead>
                        <tr className="border-b border-gray-700">
                            <th className="text-left p-2">Categoría</th>
                            <th className="text-left p-2">Monto</th>
                            <th className="text-left p-2">Fecha</th>
                            <th className="text-left p-2">Descripción</th>
                        </tr>
                    </thead>
                    <tbody>
                        {gastos.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="text-center p-2 text-gray-500">
                                    No hay gastos registrados
                                </td>
                            </tr>
                        ) : (
                            gastos.map((m, i) => (
                                <tr key={i} className="border-b border-gray-700">
                                    <td className="p-2">{m.categoria}</td>
                                    <td className="p-2">${m.monto.toFixed(2)}</td>
                                    <td className="p-2">{m.fecha}</td>
                                    <td className="p-2">{m.descripcion}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Bloque de Ingresos */}
            <div className="border border-gray-700 rounded bg-gray-900 shadow">
                <div className="flex justify-between items-center p-4">
                    <h2 className="font-bold text-white">Ingresos</h2>
                    <span className="text-sm font-semibold text-green-400">
                        Total: ${totalIngresos.toFixed(2)}
                    </span>
                </div>
                {/* Tabla */}
                <table className="w-full text-sm text-gray-200">
                    <thead>
                        <tr className="border-b border-gray-700">
                            <th className="text-left p-2">Categoría</th>
                            <th className="text-left p-2">Monto</th>
                            <th className="text-left p-2">Fecha</th>
                            <th className="text-left p-2">Descripción</th>
                        </tr>
                    </thead>
                    <tbody>
                        {ingresos.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="text-center p-2 text-gray-500">
                                    No hay ingresos registrados
                                </td>
                            </tr>
                        ) : (
                            ingresos.map((m, i) => (
                                <tr key={i} className="border-b border-gray-700">
                                    <td className="p-2">{m.categoria}</td>
                                    <td className="p-2">${m.monto.toFixed(2)}</td>
                                    <td className="p-2">{m.fecha}</td>
                                    <td className="p-2">{m.descripcion}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Resumen Mensual */}
            <Resumen />
        </div>
    );
}
