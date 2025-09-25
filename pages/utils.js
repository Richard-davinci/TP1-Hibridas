export function createPage(titulo, contenido) {
  let html = "";
  html += "<!DOCTYPE html>";
  html += '<html lang="es">';
  html += "<head>";
  html += '<meta charset="UTF-8">';
  html += '<meta name="viewport" content="width=device-width, initial-scale=1.0">';
  html += `<title>${titulo}</title>`;
  html += "</head>";
  html += `
    <style>
    :root{
        --bg: #fff8f3;
        --card: #ffffff;
        --muted: #7a7a7a;
        --accent: #e6553b;   /* color principal (puede ser naranja/rojo) */
        --accent-dark: #c0432b;
        --success: #3aa655;
        --glass: rgba(255,255,255,0.6);
        --radius: 12px;
        --shadow: 0 6px 18px rgba(30,30,30,0.08);
        --max-width: 1100px;
        --gap: 1.25rem;
        --transition: 180ms ease;
        --base-font: 'Inter', system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
      }
    
      /* ---------- Reset / base ---------- */
    * { box-sizing: border-box; }
      html,body{ height:100%; }
      body{
        margin:0;
        font-family: var(--base-font);
        background: linear-gradient(180deg, #fff 0%, var(--bg) 100%);
        color: #222;
        -webkit-font-smoothing:antialiased;
        -moz-osx-font-smoothing:grayscale;
        line-height:1.45;
        padding: 2rem 1rem;
      }
    
      /* Contenedor centrado */
    .container{
        max-width: var(--max-width);
        margin: 0 auto;
        gap: var(--gap);
        display: grid;
        grid-template-columns: 1fr;
      }
    
      /* ---------- Header / Hero ---------- */
    .site-header{
        display:flex;
        align-items:center;
        justify-content:space-between;
        gap:1rem;
        margin-bottom: 1.25rem;
      }
    .site-title{
        display:flex;
        align-items:center;
        gap:.75rem;
        font-weight:700;
        font-size:1.3rem;
      }
    .site-title .logo {
        width:44px; height:44px; border-radius:10px;
        background:linear-gradient(135deg,var(--accent),var(--accent-dark));
        display:flex; align-items:center; justify-content:center;
        color:white; font-weight:700; box-shadow:var(--shadow);
      }
    
      /* búsqueda */
    .search {
        display:flex;
        gap:.5rem;
        align-items:center;
      }   
      .search input{
        padding:.5rem .75rem;
        border-radius:999px;
        border:1px solid #eee;
        min-width:220px;
        outline:none;
        transition:box-shadow var(--transition);
      }
    .search input:focus{ box-shadow:0 6px 18px rgba(0,0,0,0.06); }
    
      /* ---------- Grid principal: sidebar + contenido ---------- */
    .main-grid{
        display:grid;
        grid-template-columns: 280px 1fr;
        gap: 1.5rem;
        align-items:start;
      }
    
      /* Sidebar simple */
    .sidebar{
        background:var(--card);
        border-radius:var(--radius);
        padding:1rem;
        box-shadow:var(--shadow);
      }
    .sidebar h4{ margin:0 0 .75rem 0; font-size:.95rem; }
    .tag-list{ display:flex; flex-wrap:wrap; gap:.5rem; }
    .tag{
        background:var(--glass);
        padding:.35rem .6rem;
        border-radius:999px;
        font-size:.85rem;
        color:var(--muted);
        border:1px solid rgba(0,0,0,0.03);
      }
    
      /* ---------- Card de receta ---------- */
    .recipe-card{
        background:var(--card);
        border-radius:var(--radius);
        padding:1rem;
        box-shadow:var(--shadow);
        display:grid;
        grid-template-columns: 220px 1fr;
        gap:1rem;
        align-items:start;
      }
    .recipe-card img{
        width:100%;
        height:160px;
        object-fit:cover;
        border-radius:10px;
        display:block;
      }
    .recipe-card .meta{
        display:flex;
        gap:.5rem;
        align-items:center;
        font-size:.9rem;
        color:var(--muted);
      }
    .recipe-card h3{ margin:.25rem 0 .5rem 0; font-size:1.15rem; }
    .recipe-card .summary{ color:var(--muted); font-size:.95rem; }
    
      /* ---------- Ingredientes y pasos (estilo limpio) ---------- */
    .recipe-body{
        padding: .25rem 0 0 0;
        display:flex;
        gap:1rem;
        flex-direction:column;
      }
    .row{
        display:grid;
        grid-template-columns: 1fr 1fr;
        gap:1rem;
      }
    .box{
        background:linear-gradient(180deg, rgba(255,255,255,0.7), var(--card));
        border-radius:10px;
        padding:.9rem;
        border:1px solid rgba(0,0,0,0.03);
      }
    .box h5{ margin:0 0 .5rem 0; font-size:.95rem; }
    .ingredients ul{ padding-left:1.1rem; margin:0; color:#333; }
    .ingredients li{ margin: .35rem 0; }
    
      /* Pasos numerados */
    .steps ol{
        margin:0;
        padding-left:1.1rem;
      }
    .steps li{ margin: .6rem 0; }
    
      /* Timings / badges */
    .badge{
        display:inline-block;
        padding:.25rem .5rem;
        border-radius:999px;
        font-size:.82rem;
        background:var(--glass);
        color:var(--muted);
        border:1px solid rgba(0,0,0,0.04);
      }
    
      /* ---------- CTA / botones ---------- */
    .btn{
        padding:.6rem .9rem;
        border-radius:10px;
        border:none;
        cursor:pointer;
        font-weight:600;
        transition: transform var(--transition), box-shadow var(--transition);
      }
    .btn-primary{
        background:var(--accent);
        color:white;
        box-shadow: 0 8px 20px rgba(230,85,59,0.12);
      }
    .btn-primary:hover{ transform:translateY(-3px); background:var(--accent-dark); }
    .btn-ghost{
        background:transparent;
        color:var(--accent);
        border:1px solid rgba(230,85,59,0.12);
      }
    
      /* ---------- Gallery / cards pequeños ---------- */
    .grid-cards{
        display:grid;
        grid-template-columns: repeat(3, 1fr);
        gap:1rem;
      }
    .card-mini{
        border-radius:10px;
        overflow:hidden;
        background:var(--card);
        box-shadow:var(--shadow);
        display:flex;
        flex-direction:column;
      }
    .card-mini img{ width:100%; height:120px; object-fit:cover; }
    .card-mini .card-body{ padding:.6rem; font-size:.95rem; }
    
      /* ---------- Utilities ---------- */
    .text-center{ text-align:center; }
    .muted{ color:var(--muted); font-size:.95rem; }
    .small{ font-size:.85rem; color:var(--muted); }
    
      /* ---------- Responsive ---------- */
    @media (max-width: 900px){
      .main-grid{ grid-template-columns: 1fr; }
      .recipe-card{ grid-template-columns: 1fr; }
      .grid-cards{ grid-template-columns: repeat(2,1fr); }
      }
    @media (max-width: 520px){
      .grid-cards{ grid-template-columns: 1fr; }
      .site-title{ font-size:1.05rem; }
      .search input{ min-width:140px; }
      }
    </style>`

  html += "<body>";
  html += `
    <header class="site-header container">
      <div class="site-title">
        <div class="logo">Recetario</div>
        <span>Recetas de Panadería 2</span>
      </div>
      <nav class="search">
        <a class="btn-ghost" href="/recetas">Inicio</a>
        <a class="btn-primary" href="/recetas/nuevo">Nueva receta</a>
      </nav>
    </header>
  `;
  html += `<main class="container">${contenido}</main>`;
  html += "</body></html>";
  return html;
}
