import { useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import type { Producto } from '../types/tienda';

interface Props {
    onSelect: (producto: Producto) => void;
}

function ProductList({ onSelect }: Props) {
    const [termino, setTermino] = useState('');
    const { productos, loading, error } = useProducts(termino);

    return (
        <div className="card p-3 mt-3">
        <h5>Lista de productos</h5>
        <input
            type="text"
            className="form-control mb-2"
            placeholder="Buscar producto..."
            value={termino}
            onChange={(e) => setTermino(e.target.value)}
        />
        {loading && <p>Cargando...</p>}
        {error && <p className="text-danger">{error}</p>}
        <ul className="list-group">
            {productos.map(p => (
            <li
                key={p.id}
                className="list-group-item list-group-item-action"
                onClick={() => onSelect(p)}
            >
                {p.nombre} - ${p.precio}
            </li>
            ))}
        </ul>
        </div>
    );
}

export default ProductList;
