// Menú móvil
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
navToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Número de WhatsApp de J&M Innova Colombia (con código de país 57)
const WHATSAPP = '573212692707';
const waBase = `https://wa.me/${WHATSAPP}?text=`;

// Producto principal y sus variantes (colores). Reemplaza precios/fotos según tu oferta.
const variantes = [
  { emoji: '🎒', nombre: 'Bolso Deportivo GYM con Imán — Negro', desc: 'Compartimento independiente para zapatos, separador seco/húmedo y cierre magnético.', precio: '$79.900' },
  { emoji: '🎒', nombre: 'Bolso Deportivo GYM con Imán — Azul', desc: 'Resistente al agua, gran capacidad y diseño ligero para el gym o viajes.', precio: '$79.900' },
  { emoji: '🎒', nombre: 'Bolso Deportivo GYM con Imán — Gris', desc: 'Correa ajustable acolchada y múltiples bolsillos organizadores.', precio: '$79.900' },
];

const grid = document.getElementById('productsGrid');
grid.innerHTML = variantes.map(p => `
  <article class="product">
    <div class="product__img">${p.emoji}</div>
    <div class="product__body">
      <h3>${p.nombre}</h3>
      <p class="product__desc">${p.desc}</p>
      <div class="product__price">${p.precio}</div>
      <a class="btn btn--primary" target="_blank" rel="noopener"
         href="${waBase}${encodeURIComponent('Hola J&M Innova, quiero pedir el ' + p.nombre)}">
        Pedir contraentrega
      </a>
    </div>
  </article>
`).join('');
