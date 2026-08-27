import { useState, useEffect } from 'react';
import VentasCounter from './components/VentasCounter';
import ProductForm from './components/ProductForm';
import Cart from './components/Cart';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import type { Producto } from './types/tienda';

function App() {
  const [seleccionado, setSeleccionado] = useState<Producto | null>(null);
  const [totalCarrito, setTotalCarrito] = useState(0);

  useEffect(() => {
    document.title = `Total carrito: $${totalCarrito}`;
  }, [totalCarrito]);

  return (
    <div className="container mt-4">
      <h2>TiendaExpress</h2>
      <VentasCounter />
      <ProductForm />
      <Cart onTotalChange={setTotalCarrito} />
      <ProductList onSelect={setSeleccionado} />
      <ProductDetail producto={seleccionado} />
    </div>
  );
}

export default App;