# TVMaze App

Frontend React + TypeScript para buscar series y consultar su detalle.

## Estado actual

La aplicación utiliza un servicio mock local. Todavía no realiza peticiones a
Laravel ni a TVMaze; la integración HTTP se implementará en una fase posterior.

## Desarrollo

```bash
npm install
npm run dev
```

La aplicación está disponible en la URL que indique Vite.

## Comandos

```bash
npm run lint          # ESLint con reglas type-aware
npm run format        # Formatear el proyecto
npm run format:check  # Comprobar formato
npm run build         # Compilar y generar producción
```

La instalación configura `githooks/pre-commit` para ejecutar lint y comprobar
el formato antes de cada commit.

## Rutas

- `/` y `/series`: búsqueda de series.
- `/series/:id`: detalle de una serie.
- Cualquier otra ruta: página de no encontrado.

## Estructura

```text
src/
├── app/                 # composición, providers y routing
├── components/          # primitives, feedback y layouts compartidos
├── modules/series/      # componentes, hooks, servicio mock y tipos
├── pages/               # pantallas asociadas a rutas
├── hooks/               # hooks transversales
├── lib/                 # infraestructura compartida
├── utils/               # utilidades transversales
├── config/              # configuración de entorno
└── styles/              # estilos globales
```

El módulo `series` expone sus hooks y tipos desde `modules/series/index.ts`.
Las páginas no conocen los fixtures ni acceden directamente al servicio mock.
