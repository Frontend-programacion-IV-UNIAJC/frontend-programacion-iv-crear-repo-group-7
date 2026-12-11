# VitrinaDemo — Catálogo de productos

Proyecto académico de **Programación IV · Frontend** (UNIAJC), Grupo 7.

**Sitio publicado:** https://frontend-programacion-iv-uniajc.github.io/frontend-programacion-iv-crear-repo-group-7/

![Captura del sitio](docs/evidencias/capturas/inicio-escritorio.png)

## 1. Qué problema resuelve

Quien compra por internet suele abrir cinco pestañas para comparar productos. VitrinaDemo junta en un solo lugar el **precio, el descuento y la calificación** de cada producto, con búsqueda, filtros por categoría, orden por precio o popularidad, y una lista de deseados que se queda guardada en el navegador. Está pensado primero para el celular (se usa bien desde 320 px).

**Cliente entrevistado:** Andrés Zapata.

## 2. Integrantes

| Integrante | Usuario de GitHub | Qué hizo |
|---|---|---|
| Yerik Zambrano | `Yerik_Zambrano` | _completar_ git switch main|
| Juan Manuel Toro Morales | `jmtororx` | _completar_ |

## 3. Pantallas

| Ruta | Qué hace |
|---|---|
| `/` | Inicio: dice qué es el sitio, tiene buscador y lleva al catálogo y a las ofertas |
| `/catalogo` | Lista con datos de la API: búsqueda, filtros, orden, conteo y paginación |
| `/catalogo/[id]` | Detalle de un producto (una página por producto, con `getStaticPaths`) y botón para guardarlo |
| `/ofertas` | Productos con descuento, del mayor al menor |
| `/favoritos` | Lista de deseados: lo guardado en este navegador, con búsqueda y filtro |
| `/contacto` | Formulario validado con JavaScript |
| `/acerca-de` | El problema, las decisiones de diseño y los créditos de la API |
| `/404` | Página propia para direcciones que no existen, con un botón para volver |
| `/estados` | Muestra los estados de vacío, error y cargando (y el esqueleto) para revisarlos |

El menú marca con subrayado y `aria-current="page"` la página en la que se está.

## 4. La API

- **Fuente:** [DummyJSON](https://dummyjson.com) — `https://dummyjson.com/products?limit=12`
- **Dónde se usa:** solo en `src/services/api.js`, al construir el sitio. Las páginas llaman `obtenerProductos()`.
- **Adaptación:** `adaptarProducto()` convierte cada producto de la API a la forma del proyecto (ver tabla).
- **Si la API no responde:** `fetch` tiene `AbortSignal.timeout(8000)`, se revisa `respuesta.ok` y hay `try/catch`. Si algo falla, se avisa en la terminal y el sitio se construye con los datos de prueba de `src/Data/productos.js`. El sitio no se rompe.
- **Idioma:** DummyJSON entrega nombres y descripciones en inglés. Solo se traducen las categorías, porque aparecen en los filtros.
- **Moneda:** los precios vienen en USD.

| Campo del proyecto | Campo de la API | Cómo se obtiene |
|---|---|---|
| `id` | `id` | Directo (como texto, para las rutas) |
| `titulo` | `title` | Directo |
| `descripcion` | `description` | Directo |
| `categoria` | `category` | Traducido al español (`CATEGORIAS_ES`) |
| `marca` | `brand` | Directo |
| `precio` | `price` | Directo (USD) |
| `descuento` | `discountPercentage` | Redondeado a entero |
| `precioFinal` | `price` y `discountPercentage` | **Estimado**: `precio × (1 − descuento/100)`; la interfaz dice "aprox." |
| `calificacion` | `rating` | Directo |
| `stock` | `stock` | Directo |
| `imagen` | `thumbnail` | Directo; si falta, `images[0]`; si no, `img/sin-imagen.svg` |
| `imagenGrande` | `images[0]` | Directo; si falta, se usa `imagen` |
| `etiquetas` | `tags` | Directo |
| `envio`, `garantia`, `devolucion` | `shippingInformation`, `warrantyInformation`, `returnPolicy` | Directo |

Lo que no viene en la API no se inventa: si falta un campo, la página muestra un valor por defecto y nunca `undefined`.

## 5. Qué hace el JavaScript en el navegador

| Qué | Cómo |
|---|---|
| **Búsqueda** | Busca mientras se escribe, sin importar mayúsculas ni tildes (`data-buscar` normalizado) |
| **Filtros** | Por categoría y orden (popularidad, precio de menor a mayor y de mayor a menor); se combinan con la búsqueda. Los botones usan `data-grupo`, `data-valor` y `aria-pressed` |
| **Conteo** | "N productos encontrados", con singular y plural, anunciado con `role="status"` |
| **Paginación** | 6 por página, números, Anterior y Siguiente; vuelve a la página 1 al filtrar y se esconde si hay una sola |
| **Favoritos** | `src/scripts/favoritos.js` guarda los id en `localStorage` (con JSON y `try/catch`); el corazón de la tarjeta y el botón del detalle usan `aria-pressed`, y la selección sobrevive a una recarga |
| **Lista de deseados** | Muestra solo lo guardado, con búsqueda, filtro por categoría y conteo; quitar uno lo esconde sin recargar |
| **Carrito** | "Añadir al carrito" marca el producto y lo recuerda en `localStorage`; todavía no hay página de carrito |
| **Contacto** | Valida cada campo, escribe el error debajo (`aria-describedby`, `aria-invalid`) y lleva el foco al primero que está mal |
| **Enlaces con filtros** | El catálogo lee `?q=` y `?categoria=` de la dirección |

El mensaje de contacto **no se envía a ningún servidor**: el sitio es estático y la confirmación es solo en pantalla.

### Estados

- **Sin resultados / vacío:** tarjeta "Lo sentimos" con ícono, mensaje y botón (`Estado tipo="vacio"`).
- **Error:** mismo componente con `tipo="error"` (`role="alert"`).
- **Cargando:** logo con aro que gira (`tipo="cargando"`) y el esqueleto de tarjetas (`Esqueleto.astro`).
- **Favoritos sin nada guardado:** estado vacío con botón para ir al catálogo.

## 6. Cómo correrlo

```bash
git clone https://github.com/Frontend-programacion-IV-UNIAJC/frontend-programacion-iv-crear-repo-group-7.git
cd frontend-programacion-iv-crear-repo-group-7
npm install
npm run dev       # http://localhost:4321/frontend-programacion-iv-crear-repo-group-7/
npm run build     # genera dist/ (una página por producto)
npm run preview   # el sitio tal como se publicaría
npx astro check   # revisión de tipos: debe dar 0 errores
```

## 7. Cómo se publica

El código está en la rama `main`. El sitio se publica desde la rama `gh-pages`, que solo tiene el sitio construido.

```bash
git switch main
git pull
npm install
npm run deploy    # astro build + gh-pages -d dist --dotfiles; debe terminar con "Published"
```

- En GitHub: **Settings → Pages → Deploy from a branch → `gh-pages` / `(root)`**.
- `astro.config.mjs`: `site` y `base` con el nombre exacto del repositorio (`/frontend-programacion-iv-crear-repo-group-7/`). Todos los enlaces e imágenes usan `import.meta.env.BASE_URL`.
- `public/.nojekyll` y la opción `--dotfiles` evitan que el sitio salga sin estilos.
- El sitio no se actualiza solo: después de cambiar algo en `main`, hay que volver a correr `npm run deploy`.

## 8. Estructura

```
├── README.md
├── astro.config.mjs        site y base
├── package.json            scripts: dev, build, preview, deploy
├── docs/                   briefing, acta, wireframe, mockup, prototipo, guía y evidencias
├── public/                 .nojekyll, favicon.svg, img/sin-imagen.svg
└── src/
    ├── Components/
    │   ├── catalogo/       Card, CardFavorito, CardGrid, BarraDeBusqueda, Filtros, Paginacion
    │   ├── layout/         Header, Footer
    │   └── ui/             Boton, Etiqueta, Estado, Esqueleto
    ├── Data/               datos de prueba, por si la API no responde
    ├── layouts/Layout.astro
    ├── pages/              index, catalogo, catalogo/[id], ofertas, favoritos, contacto, acerca-de, 404, estados
    ├── scripts/            favoritos.js y carrito.js (los usan varias páginas)
    ├── services/api.js     único archivo que habla con la API
    └── Styles/             variables.css y global.css
```

## 9. Accesibilidad

- `lang="es"`, un solo `h1` por página y títulos en orden (en el catálogo hay un `h2` solo para lectores de pantalla antes de las tarjetas).
- Enlace "Saltar al contenido" y foco visible en todo; se puede usar el sitio solo con teclado.
- Cada campo tiene su `label`; los errores del formulario usan `aria-describedby` y `aria-invalid`.
- Los botones de guardar usan `aria-pressed`; los conteos y estados usan `role="status"` o `role="alert"`.
- Las imágenes de producto son decorativas junto a su título (`alt=""`); la del detalle lleva el nombre del producto.
- Los controles táctiles miden al menos 44 px y los colores salen de `variables.css`.
- `prefers-reduced-motion`: el aro de carga y el esqueleto dejan de animarse.

## 10. Rendimiento

- Las imágenes tienen `width` y `height`; las 3 primeras tarjetas cargan de inmediato (`loading="eager"`) y las demás con `loading="lazy"`.
- CSS propio, sin Bootstrap ni Tailwind; el JavaScript se carga por página y solo donde hace falta.
- No hay salto de diseño: el estado de carga y el esqueleto reservan el espacio.

Resultados de Lighthouse en modo móvil, medidos sobre la página publicada (informes en `docs/evidencias/lighthouse/`):

| Página | Rendimiento | Accesibilidad | Mejores prácticas | SEO |
|---|---|---|---|---|
| Inicio | _medir_ | _medir_ | _medir_ | _medir_ |
| Catálogo | _medir_ | _medir_ | _medir_ | _medir_ |
| Detalle | _medir_ | _medir_ | _medir_ | _medir_ |
| Ofertas | _medir_ | _medir_ | _medir_ | _medir_ |
| Favoritos | _medir_ | _medir_ | _medir_ | _medir_ |
| Contacto | _medir_ | _medir_ | _medir_ | _medir_ |
| Acerca de | _medir_ | _medir_ | _medir_ | _medir_ |

## 11. Decisiones de diseño

- **Móvil primero:** se diseña desde 320 px y las columnas aparecen con `@media (min-width: …)`.
- **Colores del mockup en variables:** lavanda para barras y tarjetas, azul celeste de fondo y un morado más oscuro para botones y enlaces (con contraste suficiente). No se pone texto blanco sobre el lavanda.
- **Todo se calcula al construir:** la API se pide en el build; el navegador solo filtra y guarda favoritos. Así el sitio carga rápido y funciona aunque la API esté caída.
- **Estado en atributos:** lo que está presionado o guardado se dice con `aria-pressed` y se pinta con ese mismo atributo.
- **Sin iniciar sesión:** el mockup trae pantallas de usuario y carrito que quedan fuera de esta versión.

## 12. Créditos

- Datos e imágenes: [DummyJSON](https://dummyjson.com), API pública y gratuita.
- Mockups y wireframes: el equipo, en `docs/03-wireframe/` y `docs/04-mockup/`.
- Proyecto de **Programación IV · Frontend**, UNIAJC, 2026.
