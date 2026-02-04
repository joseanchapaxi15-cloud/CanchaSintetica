const contenedor = document.getElementById("contenedor-productos");

let carrito = JSON.parse(localStorage.getItem("carrito_productos")) || [];

fetch("/public/data/productos.json")
  .then(res => {
    if (!res.ok) throw new Error("Error al cargar JSON");
    return res.json();
  })
  .then(productos => {
    contenedor.innerHTML = "";

    productos.forEach(producto => {
      const card = document.createElement("div");
      card.className = `
        bg-slate-800 text-white rounded-xl shadow-lg p-6
        flex flex-col items-center hover:scale-105 transition-transform
      `;

      card.innerHTML = `
        <img src="../${producto.imagen}"
             alt="${producto.nombre}"
             width="${producto.ancho}"
             height="${producto.alto}"
             class="mb-4 object-contain rounded">

        <h3 class="text-xl font-bold text-green-400 mb-2">
          ${producto.nombre}
        </h3>

        <p class="text-lg font-semibold mb-4">
          $${producto.precio.toFixed(2)}
        </p>

        <button 
          class="btn_agregar bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-semibold"
          data-nombre="${producto.nombre}"
          data-precio="${producto.precio}">
          Comprar
        </button>
      `;

      contenedor.appendChild(card);
    });
  })
  .catch(err => {
    contenedor.innerHTML = `
      <p class="text-red-400 col-span-full text-center">
        Error al cargar los productos
      </p>
    `;
    console.error(err);
  });

contenedor.addEventListener("click", e => {
  const btn = e.target.closest(".btn_agregar");
  if (!btn) return;

  const producto = {
    nombre: btn.dataset.nombre,
    precio: Number(btn.dataset.precio)
  };

  carrito.push(producto);
  localStorage.setItem("carrito_productos", JSON.stringify(carrito));

  console.log("Producto agregado:", producto);
});
