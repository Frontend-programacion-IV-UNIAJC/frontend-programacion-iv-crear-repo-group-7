// services/api.js
// UNICO archivo que habla con la API. Las paginas solo llaman obtenerProductos().
// API: https://dummyjson.com/products?limit=12  (la lista viene en datos.products)

// Datos de prueba (respaldo si la API falla): src/Data/productos.js
import { productos as productosPrueba } from "../Data/productos.js";

const URL_API = "https://dummyjson.com/products?limit=12";

/**
 * @typedef {Object} Producto
 * @property {string} id
 * @property {string} titulo
 * @property {string} descripcion
 * @property {string} categoria        // ya traducida (para filtros)
 * @property {string} marca
 * @property {number} precio           // USD, tal como lo da la API
 * @property {number} descuento        // porcentaje entero
 * @property {number} precioFinal      // ESTIMADO: precio con el descuento aplicado
 * @property {number|null} calificacion
 * @property {number|null} stock
 * @property {string} imagen           // miniatura (tarjetas)
 * @property {string} imagenGrande     // detalle
 * @property {string[]} etiquetas
 * @property {string} envio
 * @property {string} garantia
 * @property {string} devolucion
 */

const CATEGORIAS_ES = {
  beauty: "Belleza",
  fragrances: "Fragancias",
  furniture: "Muebles",
  groceries: "Alimentos",
  "home-decoration": "Hogar",
  "kitchen-accessories": "Cocina",
  laptops: "Computación",
  "mens-shirts": "Camisas de hombre",
  "mens-shoes": "Zapatos de hombre",
  "mens-watches": "Relojes de hombre",
  "mobile-accessories": "Accesorios de celular",
  motorcycle: "Motos",
  "skin-care": "Cuidado de la piel",
  smartphones: "Celulares",
  "sports-accessories": "Deportes",
  sunglasses: "Gafas de sol",
  tablets: "Tablets",
  tops: "Blusas",
  vehicle: "Vehículos",
  "womens-bags": "Bolsos",
  "womens-dresses": "Vestidos",
  "womens-jewellery": "Joyería",
  "womens-shoes": "Zapatos de mujer",
  "womens-watches": "Relojes de mujer",
};

const SIN_IMAGEN = "img/sin-imagen.svg"; // ruta relativa: la tarjeta le pega base

/**
 * Traduce un producto de DummyJSON al formato de la interfaz.
 * @param {any} p  producto tal como lo entrega la API
 * @returns {Producto}
 */
export function adaptarProducto(p) {
  const precio = Number(p.price) || 0;
  const descuento = Math.round(Number(p.discountPercentage) || 0);
  const imagen = p.thumbnail || p.images?.[0] || SIN_IMAGEN;
  return {
    id: String(p.id),
    titulo: p.title || "Producto sin nombre",
    descripcion: p.description || "",
    categoria: CATEGORIAS_ES[p.category] ?? p.category ?? "Sin categoría",
    marca: p.brand || "",
    precio,
    descuento,
    precioFinal: Math.round(precio * (1 - descuento / 100) * 100) / 100,
    calificacion: typeof p.rating === "number" ? p.rating : null,
    stock: typeof p.stock === "number" ? p.stock : null,
    imagen,
    imagenGrande: p.images?.[0] || imagen,
    etiquetas: p.tags ?? [],
    envio: p.shippingInformation || "",
    garantia: p.warrantyInformation || "",
    devolucion: p.returnPolicy || "",
  };
}

/** @returns {Promise<Producto[]>} */
export async function obtenerProductos() {
  try {
    const respuesta = await fetch(URL_API, { signal: AbortSignal.timeout(8000) });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    const datos = await respuesta.json();
    if (!Array.isArray(datos.products)) throw new Error("La API no devolvió 'products'");
    return datos.products.map(adaptarProducto);
  } catch (error) {
    const motivo = error instanceof Error ? error.message : String(error);
    console.warn(`[api] No se pudo leer la API (${motivo}). Se usan los datos de prueba.`);
    return productosPrueba;
  }
}