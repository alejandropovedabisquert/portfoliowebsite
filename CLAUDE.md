# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Portfolio personal de Alejandro Poveda (https://www.alejandropoveda.es). Next.js 16 (App Router, Turbopack) + React 19 + Tailwind CSS 4, desplegado en Vercel. Página única bilingüe (es/en). Se trabaja en español.

## Comandos

Gestor de paquetes: **pnpm** (`node_modules/.pnpm`). Hay también un `package-lock.json` heredado; no lo actualices.

```bash
pnpm dev                 # servidor de desarrollo en :3000
pnpm build               # build de producción (prerenderiza /es y /en)
npx tsc --noEmit -p .    # comprobación de tipos
pnpm lint                # eslint (actualmente falla al cargar eslint-config-next; tsc + build son la verificación fiable)
```

No hay tests. Para validar cambios visuales, levantar el dev server y revisar la sección afectada en escritorio y móvil (~390px).

## Arquitectura

### i18n y routing
- `i18n-config.ts`: locales `es` (por defecto) y `en`.
- `proxy.ts` (el "middleware" de Next 16): el idioma por defecto se sirve **sin prefijo**. `/es/*` → redirect 308 a `/*`; cualquier ruta sin prefijo se **reescribe** internamente a `/es/*`. `/en/*` pasa tal cual. El `matcher` excluye estáticos de `public/` por extensión y `sitemap.xml`/`robots.txt`; al añadir un nuevo tipo de fichero estático, revisa el matcher.
- Todas las páginas viven bajo `app/[lang]/`. `app/sitemap.ts` está en la raíz a propósito (fuera de `[lang]`) para que solo exista `/sitemap.xml`.
- `LocaleSwitcherCustom` cambia de idioma reemplazando el primer segmento de la URL.

### Contenido: todo sale de los diccionarios
- **Todo el texto del sitio** (presentación, sobre mí, experiencia, stack, proyectos, contacto, navegación, meta SEO) está en `dictionaries/es.json` y `dictionaries/en.json`. Para cambiar contenido se editan esos JSON, no los componentes.
- Ambos JSON deben tener **exactamente la misma forma**: el tipo del `dict` se infiere del JSON (`Awaited<ReturnType<typeof getDictionary>>`), así que una divergencia rompe tipos.
- Muchos campos contienen HTML (`<strong>`, `<span>`) y se renderizan con `dangerouslySetInnerHTML`. Usa `<strong>` con moderación: solo cifras y conceptos clave.
- `experience.jobs[].description` es un **array** de logros (se pinta como lista). Los proyectos/experiencia referencian tecnologías por clave (`"nextjs"`, `"react"`...).
- Al editar los JSON por script, conserva `ensure_ascii=False` e indentación de 2 espacios.

### Mapas de configuración
Las claves usadas en los diccionarios deben existir en estos mapas (con su icono en `public/`):
- `components/stack/stack.config.ts` → `StackMap` (iconos en `public/stack/icons/`)
- `components/common/tag/tags.config.ts` → `TagMap` (color + icono en `public/tagIcons/`)
- `components/common/icon/icon.config.ts` → `IconMap` (iconos de `@deemlol/next-icons` para CTAs)

### SEO
- `seo-config.ts`: `SITE_URL` y `localeUrl(locale)` (es sin prefijo, en con `/en`). Úsalos en vez de hardcodear URLs.
- `app/[lang]/layout.tsx` → `generateMetadata`: canonical, hreflang (+ `x-default`), Open Graph, Twitter y verificación de Google; además inyecta JSON-LD `Person`. Título/descripción vienen de `portfolio.meta` del diccionario.
- `public/robots.txt` es estático y apunta a `/sitemap.xml`.

### Nuevas páginas
- Crear en `app/[lang]/<ruta>/page.tsx`, validar `hasLocale(lang)` → `notFound()` y cargar textos con `getDictionary` (claves nuevas en **ambos** JSON).
- El marco (header sticky + `DivisorCustom` + `main` + footer) está en `app/[lang]/page.tsx`, no en el layout. Para una página nueva, **extraerlo a un componente compartido** antes que duplicarlo.
- `generateMetadata` del layout pone el canonical de la home: cada página nueva necesita su propio `generateMetadata` con canonical/hreflang de su ruta (`localeUrl(locale) + "/ruta"`), y hay que añadirla a `app/sitemap.ts`.
- La navegación usa anclas `#id`; desde otra página deben ser `/#id` (`HeaderNav.scrollToElement` ya soporta `/#`).

### Estilos
Tailwind 4 configurado vía `@theme` en `app/[lang]/globals.css` (no hay `tailwind.config`). Tokens: `background`, `primary`, `accent`, y el breakpoint/ancho `main` (70rem), usado como `main:` y `max-w-main`.

## Sistema de diseño (respetarlo en cualquier cambio o página nueva)

Estética retro/papel: fondo beige, tinta marrón oscura, acento mostaza, bordes gruesos y **esquinas rectas**. No introducir colores, sombras suaves, gradientes, esquinas redondeadas ni librerías de UI nuevas; reutilizar los componentes de `components/common/`.

- **Paleta**: solo `bg-background` (#C9C4AC), `text/border-primary` (#39321B) y `accent` (#C69639), con opacidades (`bg-accent/10`, `bg-primary/10`). Nada de grises ni colores de Tailwind por defecto.
- **Marco de página**: header/main/footer con `max-w-main mx-2 main:mx-auto border-l-3 border-r-3 border-primary p-4 main:p-8`, separados por `DivisorCustom` (línea `bg-primary` de 3px). `globals.css` añade una textura de cuadrícula sutil vía `::before`; no la elimines.
- **Secciones**: wrapper `<div id="<ancla-en-español>" className="relative py-8">`, cabecera con `TitleCustom as="h2"` (fuente manuscrita Handlee sobre bloque `accent`, a veces rotada ±12°) + flecha decorativa SVG propia de la sección (`public/<seccion>/arrow.svg`, `alt="" aria-hidden`), y contenido que empieza con `mt-18 sm:mt-24`. Solo hay un `h1` (en Presentación).
- **Tarjetas/cajas**: `border-4 border-primary p-2 bg-accent/10 transition-all duration-300 hover:border-accent hover:rounded hover:bg-primary/10 hover:scale-105` (ver Stack y Contacto).
- **Botones**: `CTACustom` (`bg-accent border-2 border-primary font-bold`, hover invierte a `bg-primary text-accent`). **Enlaces de texto**: `LinkCustom` (subrayado `accent` animado). **Badges**: `TagCustom`, o `bg-accent border-2 border-primary text-sm font-bold px-2 py-1`.
- **Imágenes**: `next/image`, en `.webp`, enmarcadas con `border-4 border-primary` (excepto la foto de perfil, redonda).
- **Énfasis**: `<strong>` en el texto; `<span>` dentro de `h2`/`h3` pinta un subrayado `accent` al 30% de altura (definido en `globals.css`).
- **Listas**: viñeta cuadrada `accent` con borde `primary` (ver `Experience.tsx`).
- **Texto**: cuerpo `text-lg`; títulos `text-2xl sm:text-4xl main:text-5xl`.
- **Responsive**: mobile-first con `sm:`, `md:` y `main:`. Comprobar siempre a ~390px y en escritorio.

### Assets
El CV se sirve desde `public/pdf/alejandro_poveda_bisquert_cv.pdf` y es la fuente de verdad para el contenido profesional del portfolio.

## Convenciones
- Commits en español con estilo conventional (`feat(seo): ...`, `chore(perfil): ...`). Se trabaja directamente sobre `main`.
