# Migrate from single-spa

Haploid implements the single-spa lifecycle contract, so existing `single-spa-vue` / `single-spa-react` wrappers keep working. The migration is mostly about the container.

## Lifecycle mapping

| single-spa                        | haploid                                |
| --------------------------------- | -------------------------------------- |
| `bootstrap` / `mount` / `unmount` | same names on `app.lifecycle.hooks`    |
| custom props update               | `update`                               |
| `unloadApplication`               | destroy/re-register the app (ADR-0010) |

## Replace the container

```ts
// single-spa
registerApplication({ name: "foo", app, activeWhen: "/foo", customProps });
start();
```

```ts
import { RouterContainer } from "haploid";

const container = new RouterContainer({ name: "root", root: "#app" });

container.registerApps([
  {
    name: "foo",
    entry: "https://cdn/foo.json",
    activeWhen: "/foo",
    lifecycle: app,
  },
]);

container.run();
```

Use `ManualContainer` with `activateApp(name)` when activation is driven by your own logic. Note that `AppAPI` intentionally does not expose `start`/`stop`/`unload`; those live on the internal `App` used by containers (see ADR-0007).

## What you gain

- **Multi-instance concurrent scheduling** instead of a single serial queue.
- **Async navigation cancelation** and **router dead-loop detection**.
- **Preload**, **keep-alive**, and per-stage **timeouts**.
- Richer entries: HTML / JSON(assetsMap) × `global` / `umd` / `esm` / `module`.

## Caveats

- `RouterContainer` patches `history.pushState/replaceState` and captures routing listeners; call `router.dispose()` before handing the host window over.
- Global-style scripts must assign a **new** property on the global object, same expectation as single-spa's global export type.
- Failed apps land in `SKIP_BECAUSE_BROKEN`, which refuses to restart; recover by re-registering (or retry loads through the `encounterLoadingSourceCodeFailure` hook, ADR-0010).
