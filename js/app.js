const TELEFONO_WA = "522202331806";

async function cargarProductos(filtroCategoria) {
  const contenedor = document.getElementById("catalogo");
  const resp = await fetch(`data/productos.json?v=${Date.now()}`);
  const productos = await resp.json();

  const lista = filtroCategoria === "todos"
    ? productos
    : productos.filter(p => p.categoria === filtroCategoria);

  contenedor.innerHTML = lista.map((p, index) => {
    const imgs = p.imagenes ? p.imagenes : [p.imagen];
    const tieneVarias = imgs.length > 1;
    const mensaje = encodeURIComponent(
      `Hola ZENIT 3D, me interesa: ${p.nombre} ($${p.precio} MXN).`
    );

    return `
      <article class="card">
        <div class="slider" data-index="0" data-imgs='${JSON.stringify(imgs)}'>
          <img src="${imgs[0]}" alt="${p.nombre}" loading="lazy">
          ${tieneVarias ? `<button class="slider-btn" onclick="cambiarFoto(this)" aria-label="Ver otra versión">⇄</button>` : ""}
        </div>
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

  iniciarCambioAutomatico();
}

function cambiarFoto(boton) {
  const slider = boton.parentElement;
  const imgs = JSON.parse(slider.dataset.imgs);
  let actual = Number(slider.dataset.index);
  actual = (actual + 1) % imgs.length;
  slider.dataset.index = actual;
  slider.querySelector("img").src = imgs[actual];
}

function iniciarCambioAutomatico() {
  setInterval(() => {
    document.querySelectorAll(".slider").forEach(slider => {
      const imgs = JSON.parse(slider.dataset.imgs);
      if (imgs.length > 1) {
        let actual = Number(slider.dataset.index);
        actual = (actual + 1) % imgs.length;
        slider.dataset.index = actual;
        slider.querySelector("img").src = imgs[actual];
      }
    });
  }, 3000); // Cambia cada 3 segundos (3000 ms)
}
