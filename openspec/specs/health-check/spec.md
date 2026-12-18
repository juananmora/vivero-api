# health-check Specification

## Purpose

`health-check` es la capability de liveness de `vivero-api`: expone un contrato HTTP mínimo y estable para que sistemas de monitorización u orquestación comprueben que el servicio está vivo.

## Requirements

### Requirement: RF-01 GET /health responde status ok

El API SHALL responder a `GET /health` con status 200 y cuerpo exacto `{"status":"ok"}`.

#### Scenario: AC-01 Petición de liveness exitosa

- **WHEN** un cliente hace `GET /health`
- **THEN** el API responde con status 200 y cuerpo exacto `{"status":"ok"}`
- Validación: `test/server.test.js` (test `health and version`), ejecutado con `npm test`

### Requirement: RNF-01 Cambio mínimo y acotado

El cambio SHALL limitarse a documentar el endpoint ya existente, sin modificar código de aplicación, otros endpoints, configuración o dependencias del repositorio.

#### Scenario: AC-02 No se afecta nada fuera del alcance

- **WHEN** se revisa el diff de este cambio
- **THEN** solo contiene ficheros de `openspec/` (este delta y, tras el archivado, `openspec/specs/health-check/spec.md`), sin tocar `src/plants.js`, `src/server.js`, `openspec/specs/plant-catalog-api/spec.md` ni añadir dependencias de runtime
- Validación: `git diff --stat` del cambio; `npm test` sigue en 4/4 tests con 100% de cobertura
