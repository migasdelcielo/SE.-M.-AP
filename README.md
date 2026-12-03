# SE. M. AP. — Servicios Médicos Apóstoles

Sitio web informativo oficial de **SE. M. AP. (Servicios Médicos Apóstoles)**, clínica médica privada en Apóstoles, Misiones, Argentina.

## Stack tecnológico

- [Astro](https://astro.build) (TypeScript en modo estricto)
- [Tailwind CSS v4](https://tailwindcss.com) (`@tailwindcss/vite`)
- Íconos SVG inline sin JavaScript innecesario en el cliente

## Cómo correr el proyecto localmente

```bash
npm install
npm run dev
```

Luego abrí en tu navegador la URL local que muestre Astro (por defecto `http://localhost:4321`).

## Comandos disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm install` | Instala las dependencias del proyecto |
| `npm run dev` | Inicia el servidor de desarrollo local |
| `npm run build` | Compila el sitio estático de producción en `./dist/` |
| `npm run preview` | Previsualiza localmente el build de producción |

## Estructura principal

```text
src/
├── components/   # Navbar, Hero, Footer e Icon (SVG inline)
├── data/         # Datos editables centralizados (site.ts)
├── layouts/      # Layout principal con SEO local y Google Fonts
├── pages/        # Páginas de Astro (index.astro)
└── styles/       # Configuración de Tailwind CSS y paleta institucional
```
