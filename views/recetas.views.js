import { createPage } from "../pages/utils.js";

export function createRecetasListPage(recetas) {
  let html = '<section class="grid-cards">';

  recetas.forEach((receta) => {
    html += `
              <article class="card-mini">
                <img src="https://picsum.photos/400/250?random=${receta._id}" alt="${receta.nombre}">
                <div class="card-body">
                  <h3>${receta.nombre}</h3>
                  <p class="muted small">${receta.tiempo_coccion}</p>
                  <a class="btn-primary btn" href="/recetas/${receta._id}">Ver receta</a>
                </div>
              </article>
            `;
  });

  html += "</section>";

  return createPage("Recetas", html);
}

export function createDetailPage(receta) {
  let html = `
    <article class="recipe-card">
      <img src="https://picsum.photos/400/250?random=${receta._id}" alt="${receta.nombre}">
      <div>
        <h3>${receta.nombre}</h3>
        <div class="meta">
          <span class="badge">⏱ ${receta.tiempo_coccion}</span>
        </div>
        <div class="recipe-body">
          <div class="row">
            <div class="box ingredients">
              <h5>Ingredientes</h5>
              <ul>
                ${receta.ingredientes.map(i => `<li>${i}</li>`).join("")}
              </ul>
            </div>
            <div class="box steps">
              <h5>Preparación</h5>
              <ol>
                ${receta.preparacion.map(p => `<li>${p}</li>`).join("")}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </article>
  `;

  return createPage(receta.nombre, html);
}

export function errorPage() {
  let html = `
    <h2>No se encontró la receta buscada</h2>
    <a class="btn-ghost" href="/recetas">Volver</a>
  `;
  return createPage("404", html);
}