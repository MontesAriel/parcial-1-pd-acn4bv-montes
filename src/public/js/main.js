import { Liga } from './Liga.js';

let ligasOriginales = [];

// 🏆 Cargar ligas desde la API o localStorage
async function cargarLigas() {
  const container = document.getElementById('ligas-container');
  container.innerHTML = '<p>Cargando ligas...</p>';

  // Verificar si tenemos datos guardados en localStorage
  const almacenadas = localStorage.getItem('ligas');
  if (almacenadas) {
    ligasOriginales = JSON.parse(almacenadas);
    console.log("Ligas cargadas desde localStorage");
    mostrarLigas(ligasOriginales);
    return; // si existen, no llamamos a la API
  }

  // Si no hay datos guardados, vamos a la API
  try {
    const res = await fetch('/api/ligas');
    const ligasData = await res.json();
    ligasOriginales = ligasData.competitions || ligasData;

    // Guardar en localStorage
    localStorage.setItem('ligas', JSON.stringify(ligasOriginales));
    console.log("Ligas guardadas en localStorage");

    mostrarLigas(ligasOriginales);
  } catch (err) {
    container.innerHTML = `<p>Error al cargar ligas: ${err.message}</p>`;
    console.error(err);
  }
}

// Renderizar ligas en el DOM
const mostrarLigas = (ligas) => {
  const container = document.getElementById('ligas-container');
  container.innerHTML = '';

  if (ligas.length === 0) {
    container.innerHTML = '<p>No se encontraron ligas con ese nombre.</p>';
    return;
  }

  ligas.forEach(ligaData => {
    const liga = new Liga(
      ligaData.name || ligaData.league?.name,
      ligaData.area?.name || ligaData.country?.name || 'Desconocido',
      ligaData.emblem || ligaData.league?.logo
    );
    container.appendChild(liga.render());
  });
}

// Filtrar ligas
const filtrarLigas = () => {
  const searchValue = document.getElementById('search').value.toLowerCase();
  const ligasFiltradas = ligasOriginales.filter(liga =>
    (liga.name || liga.league?.name || '').toLowerCase().includes(searchValue) ||
    (liga.area?.name || liga.country?.name || '').toLowerCase().includes(searchValue)
  );

  mostrarLigas(ligasFiltradas);
}

// Eventos del buscador
document.getElementById('search').addEventListener('keyup', filtrarLigas);
document.getElementById('search-btn').addEventListener('click', filtrarLigas);

// Manejo del formulario de contacto
const form = document.getElementById('contact-form');
const responseDiv = document.getElementById('form-response');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nombre = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const mensaje = document.getElementById('message').value;

  // Guardar en localStorage
  const contactos = JSON.parse(localStorage.getItem('contactos')) || [];
  contactos.push({ nombre, email, mensaje, fecha: new Date().toISOString() });
  localStorage.setItem('contactos', JSON.stringify(contactos));

  // Mostrar mensaje de confirmación
  responseDiv.textContent = '¡Gracias por tu mensaje! Nos pondremos en contacto pronto.';
  responseDiv.style.color = 'green';

  // Resetear formulario
  form.reset();
});


// Ejecutar al cargar la página
window.addEventListener('DOMContentLoaded', cargarLigas);
