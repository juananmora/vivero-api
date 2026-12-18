# Proposal: Endpoint de salud GET /health

Slug: add-health-check-endpoint

## Why

El [[adlc-solicitud]] pide un endpoint `GET /health` que responda `{"status":"ok"}` con su test, como cambio mínimo y acotado para poder comprobar que `vivero-api` está viva (liveness check), sin tocar nada más del repositorio.

Al revisar el código (`src/server.js`, `test/server.test.js`) se confirma que el endpoint **ya existe**: `GET /health` devuelve 200 con `{"status":"ok"}`, y el test `health and version` en `test/server.test.js` ya lo verifica (`npm test` pasa en verde). El comportamiento pedido por la solicitud ya está implementado y probado; lo que falta es formalizarlo como capability documentada en `openspec/specs/`, que hoy solo cubre `plant-catalog-api`.

## What Changes

- RF-01: El API SHALL responder `GET /health` con status 200 y cuerpo exacto `{"status":"ok"}` (comportamiento ya implementado en `src/server.js`, verificado por el test existente en `test/server.test.js`; no requiere cambio de código).
- RNF-01: El endpoint SHALL quedar documentado como capability independiente en `openspec/specs/health-check/spec.md`, sin modificar `plant-catalog-api` ni ningún otro fichero del repositorio (cambio mínimo y acotado, según pide la solicitud).

## Capabilities

### New Capabilities

- `health-check`: liveness check de la API (`GET /health` → 200, `{"status":"ok"}`). El comportamiento ya está implementado; esta capability formaliza su contrato en la spec viva.

### Modified Capabilities

(ninguna — `plant-catalog-api` no cambia)

## Impact

- Código: ninguno. `src/server.js` ya implementa el endpoint y `test/server.test.js` ya lo cubre (test `health and version`); no se toca código de aplicación ni tests.
- Specs: se añade `openspec/specs/health-check/spec.md` (nueva capability) vía este cambio OpenSpec, sin tocar `openspec/specs/plant-catalog-api/spec.md`.
- Dependencias: ninguna nueva (Node 22, sin dependencias de runtime, como marca el `CLAUDE.md`).
- Usuarios/sistemas: cualquier sistema de monitorización u orquestación que haga liveness check contra `GET /health` queda con el contrato formalmente documentado.
- Tareas: la siguiente stage (plan/tasks) deberá limitarse a verificar la cobertura existente (`npm test`) y archivar la nueva capability; no hay implementación pendiente.

```yaml
requirements:
  - id: RF-01
    title: 'GET /health responde status ok'
    category: functional
    priority: must-have
    description: 'El API responde GET /health con status 200 y cuerpo exacto {"status":"ok"}.'
    acceptance_criteria:
      - 'Una petición GET a /health devuelve status 200'
      - 'El cuerpo de la respuesta es exactamente {"status":"ok"}'
      - 'El comportamiento ya está cubierto por el test health and version en test/server.test.js'
  - id: RNF-01
    title: 'Cambio mínimo y acotado'
    category: constraint
    priority: must-have
    description: 'El cambio no debe tocar ningún otro endpoint, configuración o dependencia del repositorio.'
    acceptance_criteria:
      - 'No se modifica src/plants.js ni openspec/specs/plant-catalog-api/spec.md'
      - 'No se añaden dependencias de runtime'
      - 'Solo se añade openspec/specs/health-check/spec.md como documentación de la capability'
```
