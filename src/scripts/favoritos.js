// favoritos.js
// Guarda los favoritos en localStorage: un "cajon" del navegador que sobrevive
// aunque se cierre la pestana. Solo guarda texto, por eso usamos JSON.
// Lo usan Card.astro (el boton del corazon) y favoritos.astro (la pagina).

// El prefijo con el nombre del proyecto evita leer los favoritos de otro grupo,
// porque todos los proyectos se publican en el mismo dominio.
const CLAVE = "vitrinademo:favoritos";

/** @returns {string[]} los id de los productos guardados */
export function leerFavoritos() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    // Texto danado o navegador que bloquea el almacenamiento: empezamos sin favoritos
    return [];
  }
}

/** @param {string[]} ids */
function guardarFavoritos(ids) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(ids));
  } catch {
    // Modo privado o almacenamiento lleno: la pagina sigue funcionando, solo no se recuerda
  }
}

/**
 * Si el producto estaba guardado lo quita; si no, lo agrega.
 * @param {string} id
 * @returns {boolean} true si quedo guardado
 */
export function alternarFavorito(id) {
  const ids = leerFavoritos();
  const nuevos = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  guardarFavoritos(nuevos);
  // Aviso para quien quiera enterarse (la pagina de favoritos se redibuja con esto)
  document.dispatchEvent(new CustomEvent("favoritos:cambio", { detail: nuevos }));
  return nuevos.includes(id);
}
