# Especificación: TanStack Query y validación Zod

## Objetivo

Sustituir la gestión manual de estado asíncrono de los hooks de Series por
TanStack Query y preparar la validación de datos externos con Zod, manteniendo
por ahora los servicios mock y el comportamiento visual existente.

## Alcance

Incluido:

- Instalación y configuración de TanStack Query.
- Integración de `QueryClientProvider` en los providers de la aplicación.
- Configuración compartida para caché, stale time y reintentos.
- Instalación y configuración de Zod.
- Schemas para los datos de Series y sus respuestas mock.
- Validación de datos en la frontera del servicio, antes de llegar a hooks.
- Migración de `useSeriesSearch` y `useSeriesDetail` a `useQuery`.
- Conservación del contrato público actual de los hooks.
- Conservación de fixtures, debounce y estados visuales actuales.

Fuera de alcance:

- Conexión con Laravel o los endpoints reales.
- Cambios visuales o de diseño.
- Paginación del servidor.
- Mutaciones, invalidaciones de escritura o actualización optimista.
- Tests end-to-end.

## Decisiones técnicas

### Flujo de datos

La validación seguirá la frontera definida en la spec de Storybook:

```text
mock/service → schema.safeParse() → DTO del frontend → TanStack Query → páginas
```

Los schemas no se expondrán a las páginas ni a los componentes visuales. Los
tipos consumidos por la UI seguirán siendo los tipos propios de `modules/series`.

### TanStack Query

Se creará un `QueryClient` compartido en la infraestructura de la aplicación y
se incorporará a `AppProviders`, junto con el router existente.

Las queries tendrán claves estables por recurso:

- búsqueda: consulta normalizada;
- detalle: identificador de la serie.

La búsqueda no se ejecutará para una consulta vacía. El debounce existente se
mantendrá antes de habilitar la query. Los hooks conservarán `data`,
`isLoading`, `error` y `retry` para no obligar a cambiar las páginas.

### Zod

Se crearán schemas para:

- imagen;
- serie de TV externa;
- resultado individual de búsqueda;
- lista de resultados de búsqueda;
- detalle de serie.

Los campos opcionales y valores nulos del fixture deberán estar contemplados.
Una respuesta inválida producirá un error controlado y será tratada como error
de la query.

## Criterios de aceptación

- Existe la rama `003-tanstack-query-zod`, derivada de `main`.
- La aplicación monta `QueryClientProvider` sin romper el router.
- Los hooks de búsqueda y detalle usan TanStack Query, no `useEffect` ni
  `useState` para gestionar la petición.
- Las respuestas mock se validan con Zod antes de mapearse a tipos de UI.
- Las claves de query diferencian correctamente cada búsqueda y detalle.
- La consulta vacía no dispara el servicio.
- El reintento manual conserva el comportamiento actual.
- Los estados de carga, error, vacío e inexistente siguen funcionando.
- `npm run lint`, `npm run build` y las comprobaciones existentes pasan.
- No se realizan peticiones HTTP reales en esta spec.
