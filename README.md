# TVMaze App

Frontend React + TypeScript para buscar series y consultar su detalle.

## Desarrollo

El frontend consume el backend Laravel de `tvmaze-api`, que debe estar
arrancado antes de iniciar la aplicación.

1. Configura la URL del backend:

   ```bash
   cp .env.example .env.local
   ```

2. Instala dependencias y arranca Vite:

```bash
npm install
npm run dev
```

La aplicación está disponible en la URL que indique Vite, normalmente
`http://localhost:5173`.

Si has configurado `tvmaze.local` en `/etc/hosts` y quieres que Vite muestre
ese dominio, cambia `VITE_DEV_HOST` en `.env.local`:

```dotenv
VITE_DEV_HOST=tvmaze.local
```

Después ejecuta el mismo `npm run dev`. La aplicación estará disponible en
`http://tvmaze.local:5173`. Si no defines la variable, Vite usa `localhost`.

### URL del backend

`.env.local` define `VITE_API_URL`. Puedes usar el backend mediante
`localhost`:

```dotenv
VITE_API_URL=http://localhost:8000/api
```

O mediante el dominio local opcional `tvmaze.local`:

```bash
sudo sh -c "echo '127.0.0.1 tvmaze.local' >> /etc/hosts"
```

```dotenv
VITE_API_URL=http://tvmaze.local:8000/api
```

El puerto debe coincidir con `FORWARD_APP_PORT` configurado en el backend. Por
ejemplo, con la configuración anterior la API está disponible en
`http://tvmaze.local:8000/api`.

## Comandos

```bash
npm run lint          # ESLint con reglas type-aware
npm run format        # Formatear el proyecto
npm run format:check  # Comprobar formato
npm run build         # Compilar y generar producción
npm run test:unit     # Ejecutar los tests funcionales mínimos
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
resultados permiten elegir `5`, `10` o `20` series por página, usando `5` por
defecto, y avanzar o retroceder desde los controles superior e inferior del
listado.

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

Para abrir el catálogo de componentes en desarrollo:

```bash
npm run storybook
```

Storybook estará disponible en [http://127.0.0.1:6006](http://127.0.0.1:6006)
(equivalente a `http://localhost:6006`). Para generar una versión estática:

```bash
npm run build-storybook
```

Las stories están colocadas junto a los componentes y cubren los primitives
globales de `components/ui`, los estados de `components/feedback` y los
componentes del módulo `series`. Storybook permite revisar visualmente estados
completos, vacíos, errores, fallbacks y paginación sin depender de una pantalla
concreta.
