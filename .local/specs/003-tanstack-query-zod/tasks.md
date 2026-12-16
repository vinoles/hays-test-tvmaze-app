# Tareas: TanStack Query y Zod

## Preparación

- [ ] Confirmar rama derivada de `main` y estado limpio.
- [ ] Revisar dependencias y contratos actuales de los hooks.
- [ ] Revisar fixtures y casos de error existentes.

## Dependencias e infraestructura

- [ ] Añadir TanStack Query.
- [ ] Añadir Zod.
- [ ] Crear y configurar el `QueryClient`.
- [ ] Integrar `QueryClientProvider` en los providers.

## Schemas y servicios

- [ ] Crear schemas Zod para imagen, serie, búsqueda y detalle.
- [ ] Validar la respuesta mock de búsqueda.
- [ ] Validar la respuesta mock de detalle.
- [ ] Mantener la separación entre DTO de servicio y tipos de UI.
- [ ] Gestionar respuestas inválidas como errores controlados.

## Hooks

- [ ] Migrar `useSeriesSearch` a `useQuery`.
- [ ] Migrar `useSeriesDetail` a `useQuery`.
- [ ] Configurar claves de query estables.
- [ ] Mantener debounce y deshabilitar consultas vacías.
- [ ] Mantener el contrato `data`, `isLoading`, `error` y `retry`.

## Verificación

- [ ] Verificar búsqueda, detalle, carga, error y vacío.
- [ ] Verificar caché y separación entre consultas.
- [ ] Confirmar que no se realizan peticiones HTTP reales.
- [ ] Ejecutar lint.
- [ ] Ejecutar comprobación de formato.
- [ ] Ejecutar build de producción.
