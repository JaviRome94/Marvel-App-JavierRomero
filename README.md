# Marvel App · Comics Vault

Aplicación web para explorar el universo Marvel: cómics, personajes, favoritos y carrito de compras.
Hecha con **React 18 + Vite** y la API pública de Marvel.

## ✨ Funcionalidades

- **Hero cinematográfico** con video de fondo, título animado letra a letra, brillo que sigue al cursor y contadores animados.
- **Carrusel de destacados** 3D con autoplay, barra de progreso y fondo ambiental que toma el color de la portada.
- **Catálogo** de cómics y personajes con pestañas, ordenamiento, búsqueda en vivo (atajo `/`), skeletons de carga y "Cargar más".
- **Tarjetas 3D** con inclinación y brillo holográfico al pasar el cursor.
- **Ficha de detalle** (modal) con creadores, personajes, páginas y precio.
- **Favoritos y carrito** persistentes (localStorage), con cantidades, total y barra de envío gratis.
- **"Elige tu bando"**: tarjetas de equipos (Vengadores, X-Men…) que filtran el catálogo, y carrusel de personajes.
- Notificaciones (toasts), newsletter, botón "volver arriba" con progreso de lectura y footer renovado.
- **Portadas generativas**: si la API no tiene imagen (o no responde), cada cómic recibe una portada única estilo cómic.
- **Modo offline**: si la API de Marvel falla, la app usa un catálogo local para no quedarse vacía.
- Diseño responsive, accesible (teclado, `Escape`, `aria-*`) y respeta `prefers-reduced-motion`.

## 🚀 Uso

```bash
npm install
npm start        # http://localhost:8080
npm run build    # genera dist/
npm test         # tests con Vitest
```

## 🔑 API de Marvel (opcional)

Copia `.env.example` a `.env` y completa tus credenciales de <https://developer.marvel.com>:

```
VITE_MARVEL_PUBLIC_KEY=tu_clave_publica
VITE_MARVEL_TS=1
VITE_MARVEL_HASH=md5(ts + clave_privada + clave_publica)
```

## 🗂️ Estructura

```
src/
├── api/          cliente de la API + normalización de datos
├── components/   Navbar, Hero, Spotlight, Catalog, ComicCard, DetailModal, Drawer…
├── context/      estado global de favoritos y carrito
├── data/         catálogo local de respaldo
├── hooks/        useCatalog, useDebounce, useInView, useLockBody
├── styles/       sistema visual (main.css)
└── utils/        formato de precios, números y hash
```

Proyecto educativo sin fines comerciales. Datos proporcionados por Marvel. © Marvel
