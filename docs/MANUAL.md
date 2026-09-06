# Manual del repositorio AWS SBG UNAM

Manual de referencia para interactuar con cada archivo del proyecto. Sin emojis. Idioma del sitio: espanol (`lang="es"`).

## Indice

1. [Como usar este manual](#como-usar-este-manual)
2. [Comandos basicos](#comandos-basicos)
3. [Mapa de rutas](#mapa-de-rutas)
4. [Capa `app/`](#capa-app)
5. [Capa `components/`](#capa-components)
6. [Capa `lib/`](#capa-lib)
7. [Archivos de configuracion raiz](#archivos-de-configuracion-raiz)
8. [Documentacion relacionada](#documentacion-relacionada)

---

## Como usar este manual

Cada entrada describe:

- **Proposito**: que hace el archivo.
- **Cuando editarlo**: casos de uso habituales.
- **Dependencias**: que importa o quien lo importa.
- **Interaccion**: pasos concretos para cambiar comportamiento sin romper el resto.

Para arquitectura global ver [ARCHITECTURE.md](./ARCHITECTURE.md). Para principios SOLID y refactors aplicados ver [SOLID.md](./SOLID.md).

---

## Comandos basicos

```bash
npm install          # Instalar dependencias
npm run dev          # Servidor de desarrollo (http://localhost:3000)
npm run build        # Build de produccion
npm run start        # Servir build
npm run lint         # ESLint
```

---

## Mapa de rutas

| Ruta | Archivo |
|------|---------|
| `/` | `app/page.tsx` |
| `/aprender` | `app/aprender/page.tsx` |
| `/aprender/cloud-practitioner` | `app/aprender/cloud-practitioner/page.tsx` |
| `/aprender/cloud-practitioner/[module]` | `app/aprender/cloud-practitioner/[moduleSlug]/page.tsx` |
| `/aprender/cloud-practitioner/[module]/[lesson]` | `app/aprender/cloud-practitioner/[moduleSlug]/[lessonSlug]/page.tsx` |
| `/aprender/cloud-practitioner/simulacro` | `app/aprender/cloud-practitioner/simulacro/page.tsx` |
| `/nosotros/quienes-somos` | `app/nosotros/quienes-somos/page.tsx` |
| `/nosotros/team-core-2026` | `app/nosotros/team-core-2026/page.tsx` |
| `/nosotros/aws-summit-2026` | `app/nosotros/aws-summit-2026/page.tsx` |

---

## Capa `app/`

### `app/layout.tsx`

**Proposito**: Layout raiz de Next.js. Carga fuentes, metadata SEO, navegacion (`SiteCardNav`), footer (`SiteFooter`) y loader inicial (`SiteLoader`).

**Cuando editarlo**: Cambiar titulo del sitio, favicon, Open Graph, o envolver todas las paginas con un provider global.

**Interaccion**:
- Metadata: editar objeto `metadata`.
- Fuentes: importar variables desde `app/fonts.ts` y aplicarlas en `<body className>`.
- No quitar `SiteCardNav` ni `SiteFooter` si quieres navegacion consistente.

---

### `app/page.tsx`

**Proposito**: Pagina de inicio. Renderiza `HeroSection` y la seccion `#nosotros` con el bento grid.

**Cuando editarlo**: Reordenar secciones de la home o agregar nuevas secciones globales.

**Interaccion**:
- Hero: editar `components/HeroSection.tsx`.
- Bento nosotros: editar `components/ui/features-section-demo-3.tsx`.

---

### `app/fonts.ts`

**Proposito**: Registra fuentes locales Amazon Ember, Duospace y Display via `next/font/local`.

**Cuando editarlo**: Agregar pesos tipograficos o cambiar rutas en `fonts/`.

**Exporta**: `amazonEmberDuospace`, `amazonEmberDisplay`, `amazonEmber` (default).

---

### `app/globals.css`

**Proposito**: Variables CSS globales, tema Tailwind v4, clase utilitaria `.font-display`.

**Cuando editarlo**: Cambiar colores base (`--background`, `--foreground`) o tokens de fuente.

---

### `app/aprender/page.tsx`

**Proposito**: Hub de aprendizaje con enlaces a CLF, Builder Center y AWS Training.

**Cuando editarlo**: Agregar nuevas rutas de cursos o tarjetas de recursos externos.

**Interaccion**: Usar tokens de `lib/ui/styles.ts` (`learnPanel`, `learnCardSolid`) para mantener colores solidos.

---

### `app/aprender/cloud-practitioner/page.tsx`

**Proposito**: Roadmap del curso CLF-C02. Client component con progreso mock y grid de modulos.

**Cuando editarlo**: Cambiar demo de progreso o layout del hub del curso.

**Interaccion**:
- Datos: consumir `courseRepository` (`lib/learn/course-repository.ts`), no `mock-course.ts` directamente.
- Tarjetas de modulo: `components/learn/ModuleRoadmapCard.tsx`.

---

### `app/aprender/cloud-practitioner/[moduleSlug]/page.tsx`

**Proposito**: Detalle de modulo con lista de lecciones. Server Component con `notFound()` si el modulo no existe o no esta disponible.

**Interaccion**:
- Cambiar disponibilidad de modulos en `lib/learn/mock-course.ts` (`status: "available" | "coming_soon"`).

---

### `app/aprender/cloud-practitioner/[moduleSlug]/[lessonSlug]/page.tsx`

**Proposito**: Pagina de leccion. Usa `courseRepository` para datos y `renderLessonContent()` para el UI segun tipo.

**Interaccion**:
- Agregar tipo de leccion nuevo: extender `lib/learn/types.ts`, contenido en `mock-course.ts`, registro en `lib/learn/lesson-registry.tsx`.
- No agregar mas `if (type === ...)` en esta pagina; usar el registro.

---

### `app/aprender/cloud-practitioner/simulacro/page.tsx`

**Proposito**: Pagina del simulador de examen CLF.

**Interaccion**: Preguntas y config en `CLF_EXAM` dentro de `mock-course.ts`. UI en `components/learn/ExamSimulator.tsx`.

---

### `app/nosotros/quienes-somos/page.tsx`

**Proposito**: Historia del grupo (Cloud Club -> SBG), galerias serverless y summit.

**Interaccion**: Textos en el propio archivo. Fotos en `lib/nosotros/assets.ts`.

---

### `app/nosotros/team-core-2026/page.tsx`

**Proposito**: Roster del equipo core (7 miembros placeholder).

**Interaccion**: Editar miembros en `lib/nosotros/team-core.ts`. UI de tarjeta en `components/nosotros/TeamMemberCard.tsx`.

---

### `app/nosotros/aws-summit-2026/page.tsx`

**Proposito**: Escenario mx-central-unam-ipn-1, posters oficiales y galeria completa del Summit.

**Interaccion**: Posters en `public/posters-summit/`. URLs en `lib/nosotros/assets.ts`.

---

## Capa `components/`

### Navegacion y shell global

| Archivo | Proposito | Como interactuar |
|---------|-----------|------------------|
| `CardNav.tsx` | Nav expandible animado con GSAP (componente generico) | Pasar `items`, colores y logo via props. No hardcodear URLs aqui. |
| `SiteCardNav.tsx` | Wrapper de marca para CardNav | Editar enlaces en `lib/site/nav-config.ts`, no aqui. |
| `CardNav.css` | Estilos del menu; fuente Amazon Ember | Ajustar layout responsive del nav. |
| `SiteFooter.tsx` | Footer global | Editar redes en `lib/site/footer-config.ts`. |
| `SiteFooter.css` | Estilos del footer | Colores de hover de iconos via `--icon-hover`. |
| `SiteLoader.tsx` | Overlay de carga inicial | Tiempos en constantes `MIN_DISPLAY_MS`, `MAX_DISPLAY_MS`. |
| `PathFinderLoader.tsx` | Animacion BFS 16x16 del loader | Props: `loop`, `onCycleComplete`, `pauseMs`. |

### Home y hero

| Archivo | Proposito | Como interactuar |
|---------|-----------|------------------|
| `HeroSection.tsx` | Hero pantalla completa con CTAs | Textos, enlaces, colores PixelBlast en props del shader. |
| `PixelBlast.tsx` | Fondo WebGL interactivo (Three.js) | Archivo grande; ver nota en SOLID.md. Paleta multicolor via props `colors`. |
| `PixelBlast.css` | Contenedor del canvas | |
| `ui/features-section-demo-3.tsx` | Bento grid seccion nosotros en home | URLs externas en `lib/home/constants.ts`. Fotos summit en `lib/nosotros/assets.ts`. |

### Aprender (`components/learn/`)

| Archivo | Proposito | Como interactuar |
|---------|-----------|------------------|
| `LearnPageLayout.tsx` | Wrapper `<main>` con ancho max configurable | Prop `maxWidth`: `"4xl"`, `"5xl"`, `"6xl"`. |
| `LearnUi.tsx` | Breadcrumb, barra de progreso, badge de tipo de leccion | Exporta `LearnBreadcrumb`, `LearnProgressBar`, `LessonTypeBadge`. |
| `LessonShell.tsx` | Cabecera de leccion + navegacion prev/next | Recibe `accentColor` del modulo. |
| `ModuleRoadmapCard.tsx` | Tarjeta de modulo en el roadmap | Enlace automatico si `status === "available"`. |
| `ReadingLesson.tsx` | Bloques de lectura + key takeaways | Contenido tipado en `ReadingLessonContent`. |
| `QuizLesson.tsx` | Quiz interactivo de una leccion | Usa `QuizUi.tsx`. Contenido en `QuizLessonContent`. |
| `ExamSimulator.tsx` | Simulacro timed multi-pregunta | Recibe `ExamConfig`. Comparte UI con `QuizUi.tsx`. |
| `LabLesson.tsx` | Checklist de pasos de lab | Estado local de pasos completados. |
| `FlashcardLesson.tsx` | Mazo de flashcards con flip | Contenido en `FlashcardsLessonContent`. |
| `QuizUi.tsx` | Botones de opcion y panel de resultado reutilizables | Importar desde QuizLesson y ExamSimulator. |

### Nosotros (`components/nosotros/`)

| Archivo | Proposito | Como interactuar |
|---------|-----------|------------------|
| `NosotrosPageLayout.tsx` | Shell de paginas nosotros: breadcrumb + header | Prop `accentColor` por pagina. |
| `NosotrosUi.tsx` | `ContentSection`, `SolidPanel`, `PhotoGrid`, `SummitPosters`, `MemberSocialLinks` | CSS en `nosotros.css`. |
| `TeamMemberCard.tsx` | Tarjeta de miembro con iniciales y redes | Datos desde `lib/nosotros/team-core.ts`. |
| `nosotros.css` | Hover solido de iconos sociales | |

---

## Capa `lib/`

### Utilidades y UI

| Archivo | Proposito | Como interactuar |
|---------|-----------|------------------|
| `lib/utils.ts` | Funcion `cn()` para clases Tailwind | Import universal en componentes. |
| `lib/ui/styles.ts` | Tokens de color y clases solidas compartidas | Fuente unica de estilos del sitio. Preferir sobre `lib/learn/styles.ts`. |
| `lib/learn/styles.ts` | Re-export legacy de `lib/ui/styles.ts` | Mantener por compatibilidad; nuevos imports usar `@/lib/ui/styles`. |

### Aprender — datos y contratos

| Archivo | Proposito | Como interactuar |
|---------|-----------|------------------|
| `lib/learn/types.ts` | Interfaces TypeScript del dominio curso/leccion/examen | Extender al conectar backend; mantener discriminated union en `LessonContent`. |
| `lib/learn/mock-course.ts` | Datos mock CLF + funciones `getModule`, `getLesson`, etc. | Solo contenido y accessors de bajo nivel. Paginas usan `courseRepository`. |
| `lib/learn/course-repository.ts` | Interfaz `CourseRepository` + implementacion mock | Sustituir `courseRepository` por fetch API sin tocar paginas. |
| `lib/learn/lesson-registry.tsx` | Mapa tipo de leccion -> componente React | Registrar nuevos tipos aqui (Open/Closed). |

### Nosotros — datos

| Archivo | Proposito | Como interactuar |
|---------|-----------|------------------|
| `lib/nosotros/assets.ts` | URLs de galerias, posters, serverless | Fuente unica; no duplicar paths en componentes. |
| `lib/nosotros/team-core.ts` | Tipos y datos placeholder del Team Core 2026 | Reemplazar nombres/descripciones/redes reales. |

### Sitio — configuracion

| Archivo | Proposito | Como interactuar |
|---------|-----------|------------------|
| `lib/site/nav-config.ts` | Items del menu y marca del nav | Editar enlaces del menu aqui. |
| `lib/site/footer-config.ts` | Enlaces de redes sociales del footer | |
| `lib/home/constants.ts` | URLs externas de la home (Meetup, YouTube, Builder) | |

### Hooks

| Archivo | Proposito | Como interactuar |
|---------|-----------|------------------|
| `lib/hooks/useBodyScrollLock.ts` | Bloquea scroll del body cuando `locked=true` | Usado por `SiteLoader`. Reutilizable en modales. |

---

## Archivos de configuracion raiz

| Archivo | Proposito |
|---------|-----------|
| `package.json` | Dependencias y scripts npm |
| `tsconfig.json` | Alias `@/*` -> raiz del proyecto |
| `next.config.ts` | Configuracion Next.js |
| `postcss.config.mjs` | PostCSS para Tailwind v4 |
| `eslint.config.mjs` | Reglas ESLint |
| `next-env.d.ts` | Tipos generados por Next (no editar manualmente) |

---

## Flujos de trabajo frecuentes

### Agregar un enlace al menu

1. Editar `lib/site/nav-config.ts` -> `SITE_NAV_ITEMS`.
2. Verificar ruta existente en `app/` o crear pagina nueva.

### Agregar una leccion CLF

1. Agregar resumen en `CLF_MODULES[].lessons` en `mock-course.ts`.
2. Agregar contenido en `LESSON_CONTENT["modulo/leccion"]`.
3. Si el tipo es nuevo, actualizar `types.ts` y `lesson-registry.tsx`.

### Conectar backend real

1. Implementar `CourseRepository` con fetch en nuevo archivo (ej. `api-course-repository.ts`).
2. Asignar `export const courseRepository = apiCourseRepository` en `course-repository.ts`.
3. Mantener respuestas compatibles con `lib/learn/types.ts`.

### Agregar foto a galeria Summit

1. Colocar archivo en `public/mx-central-unam-ipn-1 _ AWS Summit Mexico 2026/`.
2. Agregar URL en `SUMMIT_GALLERY` en `lib/nosotros/assets.ts`.

---

## Documentacion relacionada

- [ARCHITECTURE.md](./ARCHITECTURE.md) — capas, routing, datos, fuentes.
- [SOLID.md](./SOLID.md) — analisis SOLID, deuda tecnica restante, refactors aplicados.
