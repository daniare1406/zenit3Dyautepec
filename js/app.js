const TELEFONO_WA = "522202331806";

async function cargarProductos(filtroCategoria) {
  const contenedor = document.getElementById("catalogo");
  const resp = await fetch("data/productos.json");
  const productos = await resp.json();

  const lista = filtroCategoria === "todos"
    ? productos
    : productos.filter(p => p.categoria === filtroCategoria);

  contenedor.innerHTML = lista.map(p => {
    const mensaje = encodeURIComponent(
      `Hola ZENIT 3D, me interesa: ${p.nombre} ($${p.precio} MXN).`
    );
    return `
      <article class="card">
        <img src="${p.imagen}" alt="${p.nombre}" loading="lazy">
        <div class="card-body">
          <div class="card-title">${p.nombre}</div>
          <div class="card-desc">${p.descripcion}</div>
          <div class="card-price">$${p.precio} MXN</div>
          <a class="btn-wa" href="https://wa.me/${TELEFONO_WA}?text=${mensaje}" target="_blank">
            Pedir por WhatsApp
          </a>
        </div>
      </article>
    `;
  }).join("");
}
