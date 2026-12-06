# VitrinaDemo — Catálogo e-commerce

Proyecto académico de **Programación IV · Frontend** (UNIAJC), Grupo 7.
Catálogo para encontrar y comparar productos en un solo lugar: precio, descuento y calificación a la vista, con filtros por categoría, orden por precio o popularidad y paginación.

**Integrantes:** Yerik Zambrano · Juan Manuel Toro Morales
**Cliente (entrevistado):** Andrés Zapata

## Publicación

| Qué | Enlace |
|---|---|
| Sitio publicado (listado) | https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-7/catalogo |
| Un detalle de producto | https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-7/catalogo/1 |
| Pull request fusionado en `main` | _pegar aquí el enlace_ |

## Cómo correrlo

```bash
npm install
npm run dev       # http://localhost:4321/frontend-programacion-iv-crear-repo-group-7/
npm run build     # genera dist/ (una página por producto)
npm run preview   # el sitio tal como se publicaría
npm run deploy    # construye y sube dist/ a la rama gh-pages
```

## API

- **Fuente:** [DummyJSON](https://dummyjson.com) — `https://dummyjson.com/products?limit=12`
- **Dónde se usa:** solo en `src/services/api.js`. Las páginas llaman `obtenerProductos()`.
- **Si la API falla durante el build:** `fetch` tiene `AbortSignal.timeout(8000)`, se revisa `respuesta.ok` y hay `try/catch`; en caso de error se avisa en la terminal y se usan los datos de prueba (`src/Data`). El sitio no se rompe.
- **Idioma:** DummyJSON entrega nombres y descripciones **en inglés**. Solo se traducen las categorías, porque aparecen en los filtros.
- **Moneda:** los precios vienen en USD.

## Campos de la tarjeta y de la API

| Campo de la tarjeta | Campo de la API | Cómo se obtiene |
|---|---|---|
| `id` | `id` | Directo (convertido a texto para las rutas) |
| `titulo` | `title` | Directo |
| `descripcion` | `description` | Directo |
| `categoria` | `category` | Traducido al español (tabla `CATEGORIAS_ES`) |
| `marca` | `brand` | Directo |
| `precio` | `price` | Directo (USD) |
| `descuento` | `discountPercentage` | Traducido: redondeado a entero |
| `precioFinal` | `price` y `discountPercentage` | **Estimado**: `precio × (1 − descuento/100)`. La interfaz dice "aprox." |
| `calificacion` | `rating` | Directo |
| `stock` | `stock` | Directo |
| `imagen` (tarjeta) | `thumbnail` | Directo; si falta, `images[0]`; si no, `img/sin-imagen.svg` |
| `imagenGrande` (detalle) | `images[0]` | Directo; si falta, se usa `imagen` |
| `etiquetas` | `tags` | Directo |
| `envio` | `shippingInformation` | Directo |
| `garantia` | `warrantyInformation` | Directo |
| `devolucion` | `returnPolicy` | Directo |

Lo que no viene en la API no se inventa: si falta un campo, la página muestra un valor por defecto ("Descripción no disponible", imagen genérica) y nunca `undefined`.

## Pregunta del taller (portada)

**¿En qué ancho pasa la portada de una a dos columnas y qué línea del CSS lo decide?**
_Completar con la medida real después de probar._ En la portada de Acerca de y en el detalle el cambio ocurre a **900 px**, y lo decide la regla `@media (min-width: 900px)` sobre el contenedor en grid (`grid-template-columns` con dos columnas).

## Estructura

```
src/
├── components/   layout (Header, Footer), ui (Boton, Etiqueta, Estado), catalogo (Card, CardGrid, Filtros…)
├── layouts/      Layout.astro
├── pages/        index, catalogo, catalogo/[id], ofertas, categorias, contacto, acerca-de
├── services/     api.js  ← único archivo que habla con la API
├── Data/         datos de prueba (respaldo)
└── styles/       variables.css, global.css
docs/03-wireframe/   mockups de móvil y escritorio
```

## Evidencia de la entrega

- [ ] Captura de Settings → Pages con la fuente `gh-pages`
- [ ] Capturas del listado y de un detalle a **320 px** y en **escritorio**, al lado del mockup
- [ ] Captura del build con la dirección de la API mal escrita (debe terminar y mostrar el aviso)
- [ ] Prueba de 320 px: `document.documentElement.scrollWidth === document.documentElement.clientWidth` → `true`

## Alcance (versión 1)

Incluye: listado, filtros por categoría, orden por precio y popularidad, paginación y página de detalle.
**No incluye:** carrito de compras ni pasarela de pagos (acordado en el acta de briefing, 17/09/2026).