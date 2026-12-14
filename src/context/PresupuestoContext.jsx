"use client";
import { createContext, useContext, useState } from "react";

const PresupuestoContext = createContext();

export function PresupuestoProvider({ children }) {
    const [movimientos, setMovimientos] = useState([]);

    // Categorías predeterminadas
    const categoriasGasto = ["Alimentación", "Transporte", "Entretenimiento"];
    const categoriasIngreso = ["Caja Fuerte", "Ahorro", "Cartera"];

    const registrarMovimiento = (movimiento) => {
        setMovimientos((prev) => [...prev, movimiento]);
    };

    const ingresos = movimientos.filter((m) => m.tipo === "Ingreso");
    const gastos = movimientos.filter((m) => m.tipo === "Gasto");

    const totalIngresos = ingresos.reduce((acc, m) => acc + m.monto, 0);
    const totalGastos = gastos.reduce((acc, m) => acc + m.monto, 0);
    const balance = totalIngresos - totalGastos;

    return (
        <PresupuestoContext.Provider
            value={{
                movimientos,
                registrarMovimiento,
                ingresos,
                gastos,
                totalIngresos,
                totalGastos,
                balance,
                categoriasGasto,
                categoriasIngreso,
            }}
        >
            {children}
        </PresupuestoContext.Provider>
    );
}

export const usePresupuesto = () => useContext(PresupuestoContext);
