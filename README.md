<div align="center">

# Marvel App · Comics Vault

Explora cómics y más de 300 personajes del universo Marvel, guarda tus favoritos y arma tu colección.

[![Netlify Status](https://api.netlify.com/api/v1/badges/707c387d-b6f5-4fc8-810a-44eb8c7614ef/deploy-status)](https://app.netlify.com/projects/marvelapp-javier-romero/deploys)
![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Licencia MIT](https://img.shields.io/badge/licencia-MIT-green)

**[🔗 Ver demo en vivo](https://marvelapp-javier-romero.netlify.app)**

![Portada de Marvel App](docs/screenshots/hero.jpg)

</div>

## ✨ Funcionalidades

- **Más de 300 personajes con imagen**, filtro por bando (héroes, villanos, neutrales) y orden por popularidad o poder.
- **Ficha de detalle** con estadísticas de poder, biografía y, en los cómics, creadores y precio.
- **Catálogo de cómics** con búsqueda en vivo (atajo `/`), ordenamiento y carga por páginas.
- **Carrito y favoritos** que se guardan en el navegador, con total y barra de envío gratis.
- **Carrusel 3D** de destacados, tarjetas con efecto holográfico y portada con video.
- **Funciona sin conexión a las APIs**: si una falla, la app usa datos locales y portadas generadas.
- Responsive y accesible (diálogos nativos, teclado, `prefers-reduced-motion`).

## 📸 Capturas

| Personajes | Ficha de personaje |
| :---: | :---: |
| ![Catálogo de personajes](docs/screenshots/personajes.jpg) | ![Ficha de Spider-Man](docs/screenshots/ficha.jpg) |
| **Cómics destacados** | **Carrito** |
| ![Carrusel de destacados](docs/screenshots/destacados.jpg) | ![Carrito de compras](docs/screenshots/carrito.jpg) |

<p align="center"><img src="docs/screenshots/movil.jpg" alt="Vista en móvil" width="760"></p>

## 🧰 Tecnologías

| | |
| --- | --- |
| **React 19** + **React Compiler** | `use()` con Suspense, `useActionState`, `<Activity>`, memorización automática |
| **TypeScript** (estricto) | Tipos para las APIs, el carrito y los componentes |
| **Vite 8** · **Vitest** · **ESLint** | Desarrollo, build, tests y calidad de código |
| **CSS moderno** | `<dialog>`, Popover API, `@starting-style`, `:has()`; sin librerías de UI |

## 🚀 Empezar

Requisito: **Node.js 22.12 o superior**.

```bash
git clone https://github.com/JaviRome94/Marvel-App-JavierRomero.git
cd Marvel-App-JavierRomero
npm install
npm start          # http://localhost:8080
```

| Comando | Qué hace |
| --- | --- |
| `npm start` | Servidor de desarrollo |
| `npm run build` | Revisa los tipos y genera la versión final en `dist/` |
| `npm test` | Ejecuta los tests |
| `npm run lint` | Revisa el código con ESLint |

## 🔌 Fuentes de datos

| Datos | Fuente | Clave |
| --- | --- | --- |
| Personajes | [SuperHero API](https://github.com/akabab/superhero-api) (jsDelivr, versión fija `0.3.0`) | No necesita |
| Cómics | [API de Marvel](https://developer.marvel.com) | Opcional, en `.env` (ver `.env.example`) |

Si una fuente no responde, la app muestra datos guardados localmente y lo indica con un aviso de **offline**.

## 🗂️ Estructura

```
src/
├── api/          clientes de las APIs y caché para Suspense
├── components/   Navbar, Hero, Catalog, ComicCard, DetailModal, Drawer…
├── store/        estado del carrito y favoritos
├── hooks/        hooks reutilizables
├── data/         datos locales de respaldo
└── styles/       estilos de la app
```

## ☁️ Despliegue

Publicado en **Netlify**: cada cambio en `master` se despliega solo, y cada pull request genera un enlace de vista previa.

## 📄 Licencia

[MIT](LICENSE) © Javier Romero. Proyecto educativo sin fines comerciales. Marvel y sus personajes son propiedad de Marvel.
