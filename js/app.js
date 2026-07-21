let productos = JSON.parse(localStorage.getItem("productos")) || [];
let contador = productos.length > 0
    ? Math.max(...productos.map(p => p.id)) + 1
    : 1;
const nombre = document.getElementById("nombre");
const categoria = document.getElementById("categoria");
const precio = document.getElementById("precio");
const stock = document.getElementById("stock");
const btnAgregar = document.getElementById("btnAgregar");
const buscar = document.getElementById("buscar");
const btnBuscar = document.getElementById("btnBuscar");
const btnMostrar = document.getElementById("btnMostrar");
const tabla = document.querySelector("#tablaProductos tbody");
function mostrarProductos(lista) {
    tabla.innerHTML = "";
    if (lista.length === 0) {
        tabla.innerHTML = `
            <tr>
                <td colspan="5">No hay productos registrados.</td>
            </tr>
        `;
        return;
    }
    lista.forEach(producto => {
        tabla.innerHTML += `
            <tr>
                <td>${producto.id}</td>
                <td>${producto.nombre}</td>
                <td>${producto.categoria}</td>
                <td>$ ${producto.precio.toLocaleString()}</td>
                <td>${producto.stock}</td>
            </tr>
        `;
    });

}
function guardarDatos() {

    localStorage.setItem(
        "productos",
        JSON.stringify(productos)
    );
}
function limpiarFormulario() {
    nombre.value = "";
    categoria.value = "";
    precio.value = "";
    stock.value = "";
    nombre.focus();
}
function agregarProducto() {
    if (
        nombre.value.trim() === "" ||
        categoria.value.trim() === "" ||
        precio.value === "" ||
        stock.value === ""
    ) {
        alert("Complete todos los campos.");
        return;
    }
    const producto = {
        id: contador++,
        nombre: nombre.value.trim(),
        categoria: categoria.value.trim(),
        precio: Number(precio.value),
        stock: Number(stock.value)
    };
    productos.push(producto);
    guardarDatos();
    mostrarProductos(productos);
    limpiarFormulario();
}
function buscarProducto() {
    const texto = buscar.value.toLowerCase().trim();
    if (texto === "") {
        mostrarProductos(productos);
        return;
    }
    const resultado = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(texto)
    );
    mostrarProductos(resultado);
}
function mostrarTodos() {
    buscar.value = "";
    mostrarProductos(productos);
}
function filtrarCategoria() {
    const categoriaBuscar = prompt("Ingrese la categoría:");
    if (categoriaBuscar === null) return;
    const resultado = productos.filter(producto =>
        producto.categoria.toLowerCase() === categoriaBuscar.toLowerCase().trim()
    );
    mostrarProductos(resultado);
}
function ordenarPrecio() {
    const copia = [...productos];
    copia.sort((a, b) => a.precio - b.precio);
    mostrarProductos(copia);
}
function eliminarProducto() {
    const id = Number(prompt("Ingrese el ID del producto a eliminar"));
    if (isNaN(id)) return;
    const indice = productos.findIndex(producto => producto.id === id);
    if (indice === -1) {
        alert("Producto no encontrado");
        return;
    }
    productos.splice(indice, 1);
    guardarDatos();
    mostrarProductos(productos);
    alert("Producto eliminado correctamente");
}
function mostrarEstadisticas() {
    const totalProductos = productos.length;
    const valorInventario = productos.reduce(
        (total, producto) => total + (producto.precio * producto.stock),
        0
    );
    alert(
        "Cantidad de productos: " + totalProductos +
        "\nValor total del inventario: $" + valorInventario.toLocaleString()
    );
}
btnAgregar.addEventListener("click", agregarProducto);
btnBuscar.addEventListener("click", buscarProducto);
btnMostrar.addEventListener("click", mostrarTodos);
const contenedorBusqueda = document.querySelector(".busqueda");
const btnFiltrar = document.createElement("button");
btnFiltrar.textContent = "Filtrar por categoría";
const btnOrdenar = document.createElement("button");
btnOrdenar.textContent = "Ordenar por precio";
const btnEliminar = document.createElement("button");
btnEliminar.textContent = "Eliminar producto";
const btnEstadisticas = document.createElement("button");
btnEstadisticas.textContent = "Estadísticas";
contenedorBusqueda.appendChild(btnFiltrar);
contenedorBusqueda.appendChild(btnOrdenar);
contenedorBusqueda.appendChild(btnEliminar);
contenedorBusqueda.appendChild(btnEstadisticas);
btnFiltrar.addEventListener("click", filtrarCategoria);
btnOrdenar.addEventListener("click", ordenarPrecio);
btnEliminar.addEventListener("click", eliminarProducto);
btnEstadisticas.addEventListener("click", mostrarEstadisticas);
mostrarProductos(productos);