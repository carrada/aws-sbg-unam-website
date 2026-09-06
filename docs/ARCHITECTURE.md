# Arquitectura del proyecto

## Vision general

Sitio estatico/marketing + demo interactiva de aprendizaje para AWS Student Builder Group UNAM. Next.js 15 App Router, sin backend propio en esta version.

```
                    +------------------+
                    |   app/layout     |
                    | Nav + Footer     |
                    +--------+---------+
                             |
         +-------------------+-------------------+
         |                   |                   |
    app/page.tsx      app/aprender/*      app/nosotros/*
         |                   |                   |
   HeroSection         courseRepository      NosotrosPageLayout
   FeaturesSection     lesson-registry       lib/nosotros/*
```

## Capas

| Capa | Responsabilidad |
|------|-----------------|
| `app/` | Rutas, metadata, composicion de paginas (delgadas) |
| `components/` | UI reutilizable y secciones visuales |
| `lib/` | Datos, contratos, configuracion, hooks, estilos |
| `public/` | Assets estaticos (imagenes, iconos, fuentes referenciadas) |
| `fonts/` | Fuentes Amazon Ember (binarios locales) |

## Server vs Client Components

- **Server (default)**: Paginas de modulo/leccion, paginas nosotros, layout.
- **Client (`"use client"`)**: Nav GSAP, loader, hero shader, quizzes, simulacros, flashcards, labs, galeria animada home.

Regla: mantener logica de datos en server cuando sea posible; estado interactivo en client components hijos.

## Datos

```
types.ts          <- contrato
mock-course.ts    <- implementacion mock (contenido + accessors)
course-repository.ts <- fachada inyectable (DIP)
       |
       v
  paginas app/aprender/*
```

Progreso de usuario: actualmente mock/hardcode. Punto de extension: implementar `CourseRepository` con API y persistencia.

## Tipografia

| Uso | Fuente | Variable CSS |
|-----|--------|--------------|
| Texto general | Amazon Ember Duospace | `--font-amazon-ember-duospace` |
| Titulos display | Amazon Ember Display | `--font-amazon-ember-display` |
| Menu | Amazon Ember | `--font-amazon-ember` |

## Estilos

Paleta principal (colores solidos, sin degradados en rutas internas):

- Fondo: `#151d25`
- Paneles: `#232f3e`
- Acentos: `#ff9900`, `#42b4ff`, `#03e582`, `#ff57ea`, `#ad5cff`
- Texto sobre oscuro: `#d1d5db`, `#97a6b5`

Tokens centralizados en `lib/ui/styles.ts`.

## Routing dinamico

```
/aprender/cloud-practitioner/[moduleSlug]/[lessonSlug]
```

`params` es `Promise<{}>` (Next.js 15). Siempre await antes de usar.

Guardias: `notFound()` cuando modulo no disponible o leccion inexistente.

## Assets

Rutas con espacios o caracteres especiales usan encoding URL en constantes (`lib/nosotros/assets.ts`). No hardcodear paths duplicados en componentes.

## Deploy

Vercel + GitHub. Build estatico/SSR segun configuracion Next por ruta. Sin variables de entorno obligatorias en la version actual.
