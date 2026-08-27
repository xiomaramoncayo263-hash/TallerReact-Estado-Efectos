# Gestión de estados y gestión de efectos en React + TypeScript 
Aprendiz: Xiomara  
Ficha: 3410385 


## Bloque 1 
1. Si escribo setVentas(ventas + 3) una sola vez, sí funciona, pero si lo llamo varias veces seguidas no suma correctamente porque React usa el valor anterior del estado. Para que funcione bien, se debe usar la versión con función: setVentas(v => v + 3).

2. Al cerrar la caja se cambian dos estados, así que React hace dos renderizados. Se puede comprobar poniendo un console.log("Render") dentro del componente.

3. Si ventas vale 2 y ejecuto esas tres líneas, el resultado final es 3. Esto pasa porque las llamadas que usan directamente ventas no se encadenan, mientras que las que usan la función sí.

4. El botón “Anular última” necesita la función actualizadora porque el valor puede cambiar entre clics. Usar setVentas(v => v - 1) asegura que siempre reste sobre el valor más reciente.

5. Al quitar <StrictMode> se nota que los efectos se ejecutan una sola vez y los logs aparecen menos. Con <StrictMode> React los ejecuta dos veces para detectar errores y asegurar que el código sea limpio.

![alt text](image.png)


## Bloque 2 
1. El precio no cambió porque React no detectó el cambio hasta que se modificó otro campo. Al escribir en “Nombre”, el componente se volvió a renderizar y mostró el 99999.

2. Al cambiar la ciudad del proveedor se crean tres objetos nuevos: el contacto, el proveedor y el producto principal.

3. Si hayCambios se guardara en un estado, habría renderizados innecesarios y podría quedar desactualizado. Es mejor calcularlo directamente.

4. El atributo name sirve para saber qué campo se está modificando. Si dos inputs tienen el mismo name, ambos cambiarían el mismo valor y se perdería información.

5. Si el tipo Producto tuviera muchos campos anidados, usaría un hook o una estructura más organizada para manejar los cambios, por ejemplo un useFormState que evite escribir tantos setProducto({...}).
Quedaría así: 
const [producto, setProducto] = useFormState<Producto>();

![alt text](image-1.png)


## Bloque 3
1. No se puede escribir existente.cantidad = existente.cantidad + 1 porque eso modifica directamente el objeto y rompe la inmutabilidad. React no detecta los cambios si se altera el estado original.

2. Si el total fuera un useState, habría que actualizarlo cada vez que cambie el carrito, lo que duplicaría lógica. Es mejor calcularlo a partir del carrito para evitar redundancia.

3. Con dos booleanos hay cuatro combinaciones posibles: (true, true), (true, false), (false, true) y (false, false). Algunas no tienen sentido en la realidad, como estar “activo” y “eliminado” al mismo tiempo.

4. Si el carrito tuviera descuentos, la estructura sería algo así:
items: [
  { promocion: { descuento: { porcentaje: number } } }
]
Esto evita que se dupliquen datos.

5. Si se usa key={i}, React no identifica bien los elementos. Al eliminar el primero, los índices cambian y se mezclan los datos. Con claves únicas (key={p.id}) el problema desaparece.

![alt text](image-2.png)


## Bloque 4
1. Al escribir rápido sin useDebounce, se hacen varias peticiones (una por cada letra). Con useDebounce, solo se hace una cuando se deja de escribir.

2. Si se quita el return () => { ignorar = true; }, los resultados viejos siguen actualizando el estado y se mezclan los datos. El cleanup evita eso.

3. El efecto del título depende de [unidades] porque ese valor cambia con las ventas. Si dependiera de [items], se ejecutaría más veces sin necesidad.

4. R8 se justifica porque evita duplicar lógica y mantiene un solo origen de verdad, siguiendo los principios de React.

5. En React Developer Tools se ven hooks como useState, useEffect y useProducts. Este último muestra varios estados (cargando, éxito, error) porque maneja todo el ciclo de la petición.

6. Si se pone useProducts dentro de un if, aparece el error “Hooks can only be called at the top level”. Esto pasa porque los hooks deben ejecutarse siempre en el mismo orden, según la regla principal de React.