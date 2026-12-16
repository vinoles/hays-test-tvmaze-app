# Plan de implementación

## Fase 1: preparación

- Confirmar dependencias y estructura actual de providers, hooks y servicios.
- Revisar los tipos y fixtures existentes.
- Instalar TanStack Query y Zod.

## Fase 2: infraestructura

- Crear la configuración compartida del `QueryClient`.
- Integrar `QueryClientProvider` en `src/app/providers.tsx`.
- Definir la política inicial de caché, stale time y reintentos.

## Fase 3: validación de datos

- Crear los schemas Zod en la frontera de servicios.
- Validar las respuestas de búsqueda y detalle.
- Mapear los datos validados a los DTO/tipos usados por la UI.
- Cubrir respuestas inválidas con errores controlados.

## Fase 4: migración de hooks

- Migrar `useSeriesSearch` a `useQuery`.
- Migrar `useSeriesDetail` a `useQuery`.
- Mantener debounce, query habilitada, claves estables y reintento manual.
- Eliminar la gestión manual de efectos y estados de petición.

## Fase 5: verificación

- Ejecutar lint, build y formato.
- Verificar estados de búsqueda y detalle.
- Confirmar que no existen llamadas HTTP reales.
- Actualizar la documentación mínima si cambia la arquitectura.
