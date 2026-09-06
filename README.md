# AWS Student Builder Group UNAM — Website

Sitio web oficial del AWS Student Builder Group de la UNAM.

## Stack

- Next.js 15 (App Router)
- React 19
- Tailwind CSS 4
- TypeScript
- GSAP, Three.js (efectos visuales)

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Documentacion

Manual completo del codigo y guia de interaccion por archivo:

- **[docs/MANUAL.md](./docs/MANUAL.md)** — manual de referencia (rutas, componentes, lib, flujos de trabajo)
- **[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)** — arquitectura y capas
- **[docs/SOLID.md](./docs/SOLID.md)** — principios SOLID, refactors y deuda tecnica

## Estructura principal

```
app/           Rutas Next.js
components/    UI (learn, nosotros, nav, hero)
lib/           Datos, estilos, config, hooks
public/        Assets estaticos
docs/          Documentacion del proyecto
```

## Deploy

Proyecto configurado para Vercel conectado al repositorio de GitHub.
