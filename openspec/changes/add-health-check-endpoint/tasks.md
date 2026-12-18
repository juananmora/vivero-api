# Tasks

Slug: add-health-check-endpoint
Iteración: iter-1

Basado en el [[adlc-prd]] (Proposal: Endpoint de salud GET /health) y los [[adlc-criterios]]
(Criterios de aceptación: health-check): el endpoint `GET /health` ya está implementado en
`src/server.js` y cubierto por el test `health and version` de `test/server.test.js`, así que
este plan se limita a verificar el comportamiento existente y a formalizar su documentación
OpenSpec, sin tocar código de aplicación (cambio mínimo y acotado, RNF-01).

## 1. Verificación del comportamiento existente

- [ ] 1.1 Confirmar que `GET /health` responde status 200 y cuerpo exacto `{"status":"ok"}` (RF-01)
  - Verificación: `npm test` — pasa el test `health and version` en `test/server.test.js`; ver `reports/junit.xml`
- [ ] 1.2 Confirmar que el cambio no toca nada fuera de alcance (RNF-01)
  - Verificación: `git diff --stat` del cambio solo afecta a `openspec/` (este plan y, tras archivar, `openspec/specs/health-check/spec.md`); no hay diff en `src/plants.js`, `src/server.js` ni `openspec/specs/plant-catalog-api/spec.md`

## 2. Documentación de la capability

- [ ] 2.1 Validar el delta de `openspec/changes/add-health-check-endpoint/specs/health-check/spec.md` (RF-01, RNF-01)
  - Verificación: `openspec validate add-health-check-endpoint --strict` → `Change 'add-health-check-endpoint' is valid`

## 3. Verificación de integración

- [ ] 3.1 Ejecutar la suite completa y confirmar que la cobertura se mantiene (RF-01, RNF-01)
  - Verificación: `npm test` — 4/4 tests OK, cobertura de líneas/ramas/funciones ≥ 80 % en `src/server.js` y `src/plants.js` (ver `reports/lcov.info`)

## Workflow follow-up

- Archivar el cambio en `openspec/specs/health-check/spec.md` antes de la pull request.
