import { useState } from "react";
import type { ItemCarrito } from "../types/tienda";

interface Props {
    onTotalChange: (total: number) => void;
}

function Cart({ onTotalChange }: Props) {
    const [carrito, setCarrito] = useState<ItemCarrito[]>([]);

  // Catálogo de productos
    const productosCatalogo: ItemCarrito[] = [
        { id: 1, nombre: "Arroz Diana 500g", categoria: "abarrotes", precio: 2800, stock: 40, proveedor: { nombre: "Distrisur", contacto: { telefono: "3115550001", ciudad: "Pitalito" } } },
        { id: 2, nombre: "Panela redonda", categoria: "abarrotes", precio: 3500, stock: 25, proveedor: { nombre: "Distrisur", contacto: { telefono: "3115550001", ciudad: "Pitalito" } } },
        { id: 3, nombre: "Jabón Rey 300g", categoria: "aseo", precio: 2200, stock: 60, proveedor: { nombre: "Distrisur", contacto: { telefono: "3115550001", ciudad: "Pitalito" } } },
        { id: 4, nombre: "Café Huila 250g", categoria: "bebidas", precio: 9800, stock: 18, proveedor: { nombre: "Distrisur", contacto: { telefono: "3115550001", ciudad: "Pitalito" } } },
        { id: 5, nombre: "Gaseosa 1.5L", categoria: "bebidas", precio: 4200, stock: 30, proveedor: { nombre: "Distrisur", contacto: { telefono: "3115550001", ciudad: "Pitalito" } } },
        { id: 6, nombre: "Detergente 1kg", categoria: "aseo", precio: 7600, stock: 12, proveedor: { nombre: "Distrisur", contacto: { telefono: "3115550001", ciudad: "Pitalito" } } },
    ];

    // Agregar producto
    const agregarProducto = (producto: ItemCarrito) => {
        const nuevoCarrito = [...carrito, producto];
        setCarrito(nuevoCarrito);

        const total = nuevoCarrito.reduce((acc, prod) => acc + prod.precio, 0);
        onTotalChange(total);
    };

    // Vaciar carrito
    const vaciarCarrito = () => {
        setCarrito([]);
        onTotalChange(0);
    };

    return (
        <div className="card p-3 mb-3">
        <h5>Carrito de Compras</h5>
        <p>Añadir del catálogo:</p>

        {/* Botones de productos */}
        <div className="mb-3">
            {productosCatalogo.map((p) => (
            <button
                key={p.id}
                className="btn btn-outline-primary me-2 mb-2"
                onClick={() => agregarProducto(p)}
            >
                + {p.nombre} (${p.precio})
            </button>
            ))}
        </div>

        {/* Contenido del carrito */}
        <div className="alert alert-secondary text-center">
            {carrito.length === 0
            ? "El carrito está vacío"
            : carrito.map((p) => p.nombre).join(", ")}
        </div>

        {/* Botón vaciar */}
        <button className="btn btn-warning w-100" onClick={vaciarCarrito}>
            Vaciar carrito
        </button>
        </div>
    );
}

export default Cart;

