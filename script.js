// Menú móvil
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
navToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Número de WhatsApp de J&M Innova Colombia (con código de país 57)
const WHATSAPP = '573212692707';

// Fotos reales del producto (CDN de Dropi)
const fotos = [
  'https://d39ru7awumhhs2.cloudfront.net/colombia/products/2129439/1776201186IMG_8531.jpg',
  'https://d39ru7awumhhs2.cloudfront.net/colombia/products/2129439/1776201186IMG_8525.jpg',
  'https://d39ru7awumhhs2.cloudfront.net/colombia/products/2129439/1776201186IMG_8527.jpg',
  'https://d39ru7awumhhs2.cloudfront.net/colombia/products/2129439/1776201188IMG_8514.jpg',
  'https://d39ru7awumhhs2.cloudfront.net/colombia/products/2129439/1776201186IMG_8516.jpg',
  'https://d39ru7awumhhs2.cloudfront.net/colombia/products/2129439/1776201186IMG_8521.jpg',
];

// Galería: render de miniaturas y cambio de imagen principal
const mainImg = document.getElementById('mainImg');
const thumbs = document.getElementById('thumbs');

if (thumbs && mainImg) {
  thumbs.innerHTML = fotos.map((src, i) => `
    <button class="thumb${i === 0 ? ' is-active' : ''}" data-src="${src}" aria-label="Ver foto ${i + 1}">
      <img src="${src}" alt="Bolso Deportivo GYM con Imán - foto ${i + 1}" loading="lazy" />
    </button>
  `).join('');

  thumbs.addEventListener('click', (e) => {
    const btn = e.target.closest('.thumb');
    if (!btn) return;
    mainImg.src = btn.dataset.src;
    thumbs.querySelectorAll('.thumb').forEach(t => t.classList.remove('is-active'));
    btn.classList.add('is-active');
  });
}
