# Marvel App · Comics Vault

Aplicación web para explorar el universo Marvel: cómics, personajes, favoritos y carrito de compras.
🔗 **Demo en vivo:** https://marvelapp-javier-romero.netlify.app (se publica automáticamente con cada cambio en `master`)

Hecha con **React 19 + TypeScript + Vite 8**, la API pública de Marvel (cómics) y la [SuperHero API](https://github.com/akabab/superhero-api) (personajes).

## 🧰 Stack moderno

| Herramienta | Uso |
| --- | --- |
| **React 19** | `use()` + `<Suspense>` para cargar datos, `useActionState` / `useFormStatus` en formularios, `useTransition` con acciones asíncronas, `<Activity>`, `useEffectEvent`, `<title>` declarativo, contexto como proveedor y refs con limpieza |
| **React Compiler** | Memoriza componentes automáticamente: sin `useMemo` / `useCallback` manuales |
| **TypeScript 6** (estricto) | Tipos para la API, el carrito y todos los componentes |
| **Vite 8** | Servidor de desarrollo y build (Rolldown) |
| **Vitest** | Tests unitarios |
| **ESLint 10** (flat config) | `typescript-eslint` + reglas de hooks y del compilador |
| **HTML/CSS nativo** | `<dialog>`, Popover API, `@starting-style`, `:has()`, `color-mix()` |

## ✨ Funcionalidades

- **Hero cinematográfico** con video de fondo, título animado letra a letra, brillo que sigue al cursor y contadores animados.
- **Carrusel de destacados** 3D con autoplay, barra de progreso y fondo ambiental que toma el color de la portada.
- **Catálogo** de cómics y personajes con pestañas, ordenamiento, búsqueda en vivo (atajo `/`), skeletons de carga y "Cargar más".
- **Más de 300 personajes de Marvel con imagen** (SuperHero API): filtro por bando (héroes, villanos, neutrales), orden por popularidad o poder, barra de poder en cada tarjeta y ficha con estadísticas y biografía.
- **Tarjetas 3D** con inclinación y brillo holográfico al pasar el cursor.
- **Ficha de detalle** (modal) con creadores, personajes, páginas y precio.
- **Favoritos y carrito** persistentes (localStorage), con cantidades, total y barra de envío gratis.
- **"Elige tu bando"**: tarjetas de equipos (Vengadores, X-Men…) que filtran el catálogo, y carrusel de personajes.
- Notificaciones (toasts), newsletter, botón "volver arriba" con progreso de lectura y footer renovado.
- **Portadas generativas**: si la API no tiene imagen (o no responde), cada cómic recibe una portada única estilo cómic.
- **Modo offline**: si la API de Marvel falla, la app usa un catálogo local para no quedarse vacía.
- Diseño responsive, accesible (diálogos nativos, teclado, `aria-*`) y respeta `prefers-reduced-motion`.

## 🚀 Uso

```bash
npm install
npm start        # http://localhost:8080
npm run build    # comprueba tipos y genera dist/
npm test         # tests con Vitest
npm run lint     # ESLint
npm run typecheck
```

## 🦸 Personajes: SuperHero API

Los personajes vienen de [akabab/superhero-api](https://github.com/akabab/superhero-api), un conjunto de datos abierto servido por la CDN de jsDelivr en una versión fija (`0.3.0`): gratis, sin clave y sin límites de peticiones. Se descarga una vez por visita y el filtrado, la búsqueda y el orden se hacen en el navegador. Si no responde, la app usa 12 personajes guardados localmente.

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
├── api/          cliente tipado de la API, normalización y caché para Suspense
├── components/   Navbar, Hero, Spotlight, Catalog, ComicCard, DetailModal, Drawer…
├── store/        estado global de favoritos y carrito (reducer + contexto)
├── data/         catálogo local de respaldo
├── hooks/        useDialog, useInView, useWindow (useSyncExternalStore), useDebounce
├── styles/       sistema visual (main.css)
├── types.ts      tipos del dominio
└── utils/        formato de precios, números y hash
```

Proyecto educativo sin fines comerciales. Datos proporcionados por Marvel. © Marvel
