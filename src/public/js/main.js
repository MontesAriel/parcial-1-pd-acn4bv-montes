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

// Ejecutar al cargar la página
window.addEventListener('DOMContentLoaded', cargarLigas);
