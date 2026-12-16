# Tareas: TanStack Query y Zod

## Preparación

- [x] Confirmar rama derivada de `main` y estado limpio.
- [x] Revisar dependencias y contratos actuales de los hooks.
- [x] Revisar fixtures y casos de error existentes.

## Dependencias e infraestructura

- [x] Añadir TanStack Query.
- [x] Añadir Zod.
- [x] Crear y configurar el `QueryClient`.
- [x] Integrar `QueryClientProvider` en los providers.

## Schemas y servicios

- [x] Crear schemas Zod para imagen, serie, búsqueda y detalle.
- [x] Validar la respuesta mock de búsqueda.
- [x] Validar la respuesta mock de detalle.
- [x] Mantener la separación entre DTO de servicio y tipos de UI.
- [x] Gestionar respuestas inválidas como errores controlados.

## Hooks

- [x] Migrar `useSeriesSearch` a `useQuery`.
- [x] Migrar `useSeriesDetail` a `useQuery`.
- [x] Configurar claves de query estables.
- [x] Mantener debounce y deshabilitar consultas vacías.
- [x] Mantener el contrato `data`, `isLoading`, `error` y `retry`.

## Verificación

- [x] Verificar búsqueda, detalle, carga, error y vacío.
- [x] Verificar caché y separación entre consultas.
- [x] Confirmar que no se realizan peticiones HTTP reales.
- [x] Ejecutar lint.
- [x] Ejecutar comprobación de formato.
- [x] Ejecutar build de producción.
