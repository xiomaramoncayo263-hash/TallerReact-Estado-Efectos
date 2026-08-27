// src/components/ProductForm.tsx
import { useState } from 'react';
import type { Producto } from '../types/tienda';

function ProductForm() {
    const [producto, setProducto] = useState<Producto>({
        id: 1,
        nombre: '',
        categoria: 'abarrotes',
        precio: 0,
        stock: 0,
        proveedor: { nombre: '', contacto: { telefono: '', ciudad: '' } }
    });

  // Manejador genérico para campos simples
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setProducto({ ...producto, [name]: value });
    };

  // Manejador para propiedades anidadas (proveedor.contacto)
    const handleNestedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setProducto({
        ...producto,
        proveedor: {
            ...producto.proveedor,
            contacto: {
            ...producto.proveedor.contacto,
            [name]: value
            }
        }
        });
    };

    return (
        <div className="card p-3 mt-3">
        <h5>Editar producto</h5>
        
        <form>
            <div className="mb-2">
            <label>Nombre</label>
            <input
                name="nombre"
                value={producto.nombre}
                onChange={handleChange}
                className="form-control"
            />
            </div>
            <div className="mb-2">
            <label>Precio</label>
            <input
                name="precio"
                type="number"
                value={producto.precio}
                onChange={handleChange}
                className="form-control"
            />
            </div>
            <div className="mb-2">
            <label>Ciudad del proveedor</label>
            <input
                name="ciudad"
                value={producto.proveedor.contacto.ciudad}
                onChange={handleNestedChange}
                className="form-control"
            />
            </div>
        </form>
        <pre>{JSON.stringify(producto, null, 2)}</pre>
        </div>
    );
}

export default ProductForm;
