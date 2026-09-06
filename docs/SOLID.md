# Principios SOLID en AWS SBG UNAM

Analisis del repositorio y acciones tomadas. Referencia para futuros cambios.

---

## S — Single Responsibility

Cada modulo debe tener una razon clara para cambiar.

### Corregido

| Antes | Despues |
|-------|---------|
| URLs del menu en `SiteCardNav.tsx` | `lib/site/nav-config.ts` |
| Redes sociales en `SiteFooter.tsx` | `lib/site/footer-config.ts` |
| Scroll lock inline en `SiteLoader.tsx` | `lib/hooks/useBodyScrollLock.ts` |
| Estilos mezclados solo en learn | `lib/ui/styles.ts` (capa compartida) |
| UI de quiz duplicada | `components/learn/QuizUi.tsx` |

### Pendiente (aceptable o futuro)

| Archivo | Razon |
|---------|-------|
| `PixelBlast.tsx` (~768 lineas) | Monolito WebGL: escena Three.js + shader + input. Separar en hook + renderer seria refactor grande; documentado como deuda. |
| `mock-course.ts` (~465 lineas) | Mezcla datos y accessors; mitigado con `course-repository.ts` como fachada. Separar en `data/` es opcional. |
| `features-section-demo-3.tsx` (~324 lineas) | Varios sub-componentes inline; URLs centralizadas en `lib/home/constants.ts` y `lib/nosotros/assets.ts`. |

---

## O — Open/Closed

Abierto a extension, cerrado a modificacion.

### Corregido

- **Tipos de leccion**: `lib/learn/lesson-registry.tsx` con `renderLessonContent()`. Agregar tipo nuevo = registrar componente, no editar la pagina de leccion.

### Recomendacion futura

- Registry similar para tarjetas del bento home si crece el numero de bloques.
- Plugin map para `LessonTypeBadge` colores si aparecen tipos nuevos.

---

## L — Liskov Substitution

Implementaciones deben ser intercambiables sin romper consumidores.

### Corregido

- `CourseRepository` define contrato que `mockCourseRepository` cumple. Cualquier implementacion API debe devolver tipos de `lib/learn/types.ts`.

### Verificacion

Al crear `apiCourseRepository`, probar que todas las paginas en `app/aprender/` funcionan sin cambios de import.

---

## I — Interface Segregation

Interfaces pequenas y especificas.

### Estado actual

- `CourseRepository` agrupa operaciones de curso relacionadas (cohesion alta). Aceptable para este dominio.
- `CardNavItem` / `CardNavLink` en `CardNav.tsx` son interfaces minimas para el nav.

### Evitar

No anadir metodos admin/auth a `CourseRepository`; crear interfaces separadas si el backend crece.

---

## D — Dependency Inversion

Modulos de alto nivel no deben depender de implementaciones concretas.

### Corregido

| Antes | Despues |
|-------|---------|
| Paginas importan `mock-course.ts` directamente | Paginas importan `courseRepository` |
| Nosotros importaba estilos desde `lib/learn/styles` | Estilos en `lib/ui/styles.ts` |

### Punto de extension

```typescript
// lib/learn/api-course-repository.ts (futuro)
export const apiCourseRepository: CourseRepository = {
  getCourseMeta: async () => fetch(...),
  // ...
};
```

Asignar en `course-repository.ts`:

```typescript
export const courseRepository: CourseRepository = apiCourseRepository;
```

---

## Resumen de refactors aplicados en esta iteracion

1. `lib/ui/styles.ts` — estilos compartidos (DIP entre features).
2. `lib/learn/course-repository.ts` — abstraccion de datos (DIP).
3. `lib/learn/lesson-registry.tsx` — registro extensible de lecciones (OCP).
4. `components/learn/QuizUi.tsx` — UI compartida quiz/simulacro (SRP + DRY).
5. `lib/site/nav-config.ts` y `footer-config.ts` — configuracion separada (SRP).
6. `lib/hooks/useBodyScrollLock.ts` — efecto aislado (SRP).
7. `lib/nosotros/assets.ts` — fuente unica de paths de imagenes (DRY).
8. `lib/home/constants.ts` — URLs externas de home centralizadas.

---

## Checklist antes de merge

- [ ] Paginas usan `courseRepository`, no `mock-course` directamente.
- [ ] Nuevo tipo de leccion registrado en `lesson-registry.tsx`.
- [ ] Estilos importados desde `lib/ui/styles.ts`.
- [ ] URLs de menu/footer en archivos de config, no en componentes visuales.
- [ ] Fotos nuevas agregadas solo en `lib/nosotros/assets.ts`.
