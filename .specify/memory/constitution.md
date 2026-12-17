# Constitution of vivero-api

1. **Spec first.** Every change starts in `specs/<nnn-name>/` with spec, plan and tasks.
2. **Test first.** New behaviour arrives with unit tests; `npm test` must pass and cover at least 80 % of the lines.
3. **No runtime dependencies.** Node's standard library and the browser's APIs are enough.
4. **Secure by default.** Escape what is rendered, validate what is received, never commit secrets.
5. **Small changes.** One feature per pull request; no unrelated refactors.
6. **Releases are immutable.** A version is a tag `vX.Y.Z`; deployments only install released versions.
