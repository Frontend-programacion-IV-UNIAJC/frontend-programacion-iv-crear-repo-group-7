// carrito.js
// Marca productos "en el carrito" con localStorage, igual que favoritos.js.
// Todavia no hay pagina de carrito: por ahora solo se recuerda la seleccion.

const CLAVE = "vitrinademo:carrito";

/** @returns {string[]} los id de los productos en el carrito */
export function leerCarrito() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    return [];
  }
}

/**
 * Si el producto estaba en el carrito lo quita; si no, lo agrega.
 * @param {string} id
 * @returns {boolean} true si quedo en el carrito
 */
export function alternarCarrito(id) {
  const ids = leerCarrito();
  const nuevos = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  try {
    localStorage.setItem(CLAVE, JSON.stringify(nuevos));
  } catch {
    // Modo privado o almacenamiento lleno: la pagina sigue funcionando
  }
  return nuevos.includes(id);
}
