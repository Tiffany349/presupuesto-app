"use client";
import { usePresupuesto } from "../context/PresupuestoContext";

export default function Resumen() {
    const { totalIngresos, totalGastos, balance } = usePresupuesto();

    return (
        <div className="border border-gray-700 p-4 rounded bg-gray-900 shadow text-gray-200 mt-6">
            <h2 className="font-bold mb-4 text-white">Resumen Mensual</h2>

            <div className="space-y-2">
                <p className="text-green-400 font-semibold">
                    Total Ingresos: ${totalIngresos.toFixed(2)}
                </p>
                <p className="text-red-400 font-semibold">
                    Total Gastos: ${totalGastos.toFixed(2)}
                </p>
                <p
                    className={`text-lg font-bold ${balance >= 0 ? "text-green-400" : "text-red-400"
                        }`}
                >
                    Balance Neto: ${balance.toFixed(2)}
                </p>
            </div>
        </div>
    );
}
