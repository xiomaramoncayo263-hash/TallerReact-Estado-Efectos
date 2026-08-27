import { useState } from "react";

function VentasCounter() {
    const [ventas, setVentas] = useState(0);

    return (
        <div className="card p-3 mb-3">
        <h5>Ventas del día: {ventas}</h5>
        <button
            className="btn btn-primary w-100 mb-2"
            onClick={() => setVentas(ventas + 1)}
        >
            +1
        </button>
        <button
            className="btn btn-success w-100"
            onClick={() => setVentas(ventas + 3)}
        >
            +3
        </button>
        </div>
    );
}

export default VentasCounter;
