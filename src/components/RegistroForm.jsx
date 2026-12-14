"use client";
import { useState } from "react";
import { usePresupuesto } from "../context/PresupuestoContext";

export default function RegistroForm() {
    const { registrarMovimiento, categoriasGasto, categoriasIngreso } = usePresupuesto();
    const [form, setForm] = useState({
        tipo: "Ingreso",
        categoria: "",
        categoriaPersonalizada: "",
        monto: 0,
        fecha: "",
        descripcion: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const categoriaFinal =
            form.categoria === "Personalizada" ? form.categoriaPersonalizada : form.categoria;

        registrarMovimiento({
            ...form,
            categoria: categoriaFinal,
            monto: parseFloat(form.monto),
        });

        setForm({
            tipo: "Ingreso",
            categoria: "",
            categoriaPersonalizada: "",
            monto: 0,
            fecha: "",
            descripcion: "",
        });
    };

    const categorias = form.tipo === "Ingreso" ? categoriasIngreso : categoriasGasto;

    return (
        <form
            onSubmit={handleSubmit}
            className="border border-gray-700 p-4 rounded bg-gray-900 shadow text-gray-200"
        >
            <h2 className="font-bold mb-2 text-white">Registrar Movimiento</h2>

            {/* Tipo */}
            <select
                value={form.tipo}
                onChange={(e) =>
                    setForm({ ...form, tipo: e.target.value, categoria: "", categoriaPersonalizada: "" })
                }
                className="border border-gray-700 bg-gray-800 text-gray-200 p-2 w-full mb-2 rounded"
            >
                <option>Ingreso</option>
                <option>Gasto</option>
            </select>

            {/* Categoría */}
            <select
                value={form.categoria}
                onChange={(e) => setForm({ ...form, categoria: e.target.value })}
                className="border border-gray-700 bg-gray-800 text-gray-200 p-2 w-full mb-2 rounded"
            >
                <option value="">Selecciona categoría</option>
                {categorias.map((c, i) => (
                    <option key={i} value={c}>
                        {c}
                    </option>
                ))}
                <option value="Personalizada">Otra (personalizada)</option>
            </select>

            {/* Campo adicional si es personalizada */}
            {form.categoria === "Personalizada" && (
                <input
                    type="text"
                    placeholder="Escribe tu categoría"
                    value={form.categoriaPersonalizada}
                    onChange={(e) => setForm({ ...form, categoriaPersonalizada: e.target.value })}
                    className="border border-gray-700 bg-gray-800 text-gray-200 p-2 w-full mb-2 rounded"
                />
            )}

            {/* Monto */}
            <input
                type="number"
                placeholder="Monto"
                value={form.monto}
                onChange={(e) => setForm({ ...form, monto: e.target.value })}
                className="border border-gray-700 bg-gray-800 text-gray-200 p-2 w-full mb-2 rounded"
            />

            {/* Fecha */}
            <input
                type="date"
                value={form.fecha}
                onChange={(e) => setForm({ ...form, fecha: e.target.value })}
                className="border border-gray-700 bg-gray-800 text-gray-200 p-2 w-full mb-2 rounded"
            />

            {/* Descripción */}
            <input
                type="text"
                placeholder="Descripción"
                value={form.descripcion}
                onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                className="border border-gray-700 bg-gray-800 text-gray-200 p-2 w-full mb-2 rounded"
            />

            <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold"
            >
                Registrar
            </button>
        </form>
    );
}
