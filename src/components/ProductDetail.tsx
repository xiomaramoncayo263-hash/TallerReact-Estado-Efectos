import type { Producto } from '../types/tienda';

interface Props {
    producto: Producto | null;
}

function ProductDetail({ producto }: Props) {
    if (!producto) return <p>Seleccione un producto</p>;

    return (
        <div className="card p-3 mt-3">
        <h5>Detalle del producto</h5>
        <p><strong>Nombre:</strong> {producto.nombre}</p>
        <p><strong>Precio:</strong> ${producto.precio}</p>
        <p><strong>Stock:</strong> {producto.stock}</p>
        <p><strong>Proveedor:</strong> {producto.proveedor.nombre}</p>
        <p><strong>Ciudad:</strong> {producto.proveedor.contacto.ciudad}</p>
        </div>
    );
}

export default ProductDetail;
