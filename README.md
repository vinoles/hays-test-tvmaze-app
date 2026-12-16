# TVMaze App

Frontend React + TypeScript para buscar series y consultar su detalle.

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
npm run storybook     # Abrir el catálogo de componentes
npm run build-storybook # Generar Storybook estático
```

La instalación configura `githooks/pre-commit` para ejecutar lint y comprobar
el formato antes de cada commit.

## Rutas

- `/` y `/series`: búsqueda de series.
- `/series/:id`: detalle de una serie.
- Cualquier otra ruta: página de no encontrado.

La búsqueda se ejecuta automáticamente al escribir, con debounce. Los
resultados permiten elegir `5`, `10`, `20`, `50` o `100` series por página y
avanzar o retroceder desde los controles superior e inferior del listado.

## Estructura

```text
src/
├── app/                 # composición, providers y routing
├── components/          # primitives, feedback y layouts compartidos
├── modules/series/      # componentes, hooks, servicios y tipos
├── pages/               # NotFound y páginas del módulo series
│   └── series/           # index.tsx y detail.tsx
├── hooks/               # hooks transversales
├── lib/                 # infraestructura compartida
├── utils/               # utilidades transversales
├── config/              # configuración de entorno
└── styles/              # estilos globales
```

El módulo `series` expone sus hooks y tipos desde `modules/series/index.ts`.
Los imports internos usan el alias `@/` para apuntar a `src/`, por ejemplo:

```tsx
import { Badge } from '@/components/ui/Badge'
```

## Storybook

Las stories están colocadas junto a los componentes y cubren los primitives
globales de `components/ui`, los estados de `components/feedback` y los
componentes del módulo `series`. Storybook permite revisar visualmente estados
completos, vacíos, errores, fallbacks y paginación sin depender de una pantalla
concreta.
