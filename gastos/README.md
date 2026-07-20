# Mis gastos

Aplicación web minimalista para registrar gastos **diarios, semanales y mensuales**.
No usa base de datos: todos los datos se guardan localmente en el navegador con
`localStorage`.

## Características

- Añadir gastos con descripción, importe, categoría y fecha.
- Resumen de totales de hoy, la semana y el mes.
- Vista filtrada por periodo (día / semana / mes).
- Gráfica de gastos por categoría.
- Eliminar gastos.
- Persistencia local sin backend ni servidor.

## Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Recharts

## Requisitos

- Node.js `>=22.12.0` (ver `.nvmrc`). Con nvm: `nvm use`.

## Inicio rápido (Windows)

Haz doble clic en `abrir-app.bat`. Instalará las dependencias la primera vez,
arrancará la app y la abrirá automáticamente en el navegador.

## Desarrollo

```bash
npm install
npm run dev
```

## Comandos

```bash
npm run dev      # servidor de desarrollo
npm run build    # build de producción (dist/)
npm run preview  # previsualizar el build
npm run lint     # linter (oxlint)
```

## Despliegue

Es una app estática. Tras `npm run build`, sirve la carpeta `dist/` en cualquier
hosting estático (Vercel, Netlify, GitHub Pages, etc.).
