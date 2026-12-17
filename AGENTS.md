# vivero-api

REST API of the Vivero plant catalogue. Node 22, no dependencies.

- `npm test`: unit tests; writes `reports/junit.xml` and `reports/lcov.info`.
- `npm start`: serves on `PORT` (3000).
- Code in `src/`, tests in `test/*.test.js`.
- Spec Kit: `.specify/memory/constitution.md`, templates in `.specify/templates/`, one folder per feature in `specs/`.
- `scripts/deploy.sh` and `scripts/smoke-test.sh` are what the deployment pipelines run.
