import { useEffect, useState } from 'react';
import { getProductos } from '../api/tiendaApi';
import type { Producto } from '../types/tienda';

export function useProducts(termino: string) {
    const [productos, setProductos] = useState<Producto[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setLoading(true);
        getProductos(termino)
        .then(data => setProductos(data))
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
    }, [termino]);

    return { productos, loading, error };
}