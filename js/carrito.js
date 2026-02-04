const lista = document.getElementById("lista-carrito");
const totalCompra = document.getElementById("total_compra");

let productosCarrito = JSON.parse(localStorage.getItem("carrito_productos")) || [];

const mostrarCarrito = () => {
  lista.innerHTML = "";
  let totalPago = 0;

  productosCarrito.forEach((producto, index) => {
    totalPago += parseFloat(producto.precio);

    lista.innerHTML += `
  <div class="flex justify-between items-center border-b border-slate-700 py-2">
    <p class="font-bold text-green-400">${producto.nombre}</p>
    <div class="flex items-center gap-4">
      <span class="text-cyan-400 font-bold">$${producto.precio}</span>
      <button data-index="${index}" class="btn-eliminar text-red-500 text-xs">X</button>
    </div>
  </div>
`;
  });

  totalCompra.textContent = `$${totalPago.toFixed(2)}`;
};

mostrarCarrito();

// 👉 Eliminar producto del carrito
lista.addEventListener("click", e => {
  if (e.target.classList.contains("btn-eliminar")) {
    const index = e.target.dataset.index;
    productosCarrito.splice(index, 1);
    localStorage.setItem("carrito_productos", JSON.stringify(productosCarrito));
    mostrarCarrito();
  }
});