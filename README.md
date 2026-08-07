# Portfolio — Luis Fernando Alonso Velazquez

Portafolio personal construido con **React + TypeScript + Vite + Tailwind CSS**, responsive para
mobile, tablet y desktop, con tema claro/oscuro.

## Uso

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # bundle de producción en dist/
npm run preview    # sirve dist/
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

## Contenido

Todo el contenido (experiencia, skills, proyectos, blog, redes) vive en
**`src/data/portfolio.ts`**, tipado por `src/types.ts`. No hace falta tocar los componentes para
actualizar el CV.

| Qué | Dónde |
| --- | --- |
| Foto | `public/profile.webp` + `public/profile.jpg` (fallback) |
| Imágenes de proyectos | `public/projects/` |
| Iconos SVG | `src/components/Icon.tsx` (mapa `IconName` → path) |
| Colores y tokens | `tailwind.config.js` y utilidades en `src/index.css` |

## Tema claro / oscuro

El tema se resuelve en `src/hooks/useTheme.ts` (clase `dark` en `<html>`, estrategia `darkMode:
'class'` de Tailwind) y se persiste en `localStorage`. Un script inline en `index.html` lo aplica
antes del primer paint para evitar parpadeo. Por defecto se usa oscuro salvo que el sistema
prefiera claro.

## Despliegue

`npm run build` genera un sitio estático en `dist/` listo para cualquier hosting (Vercel, Netlify,
Cloudflare Pages, un bucket…). Si el sitio no se sirve desde la raíz del dominio, indica el
subdirectorio con `VITE_BASE=/portfolio/ npm run build`.
