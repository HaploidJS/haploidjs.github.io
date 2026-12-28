# 从 single-spa 迁移

Haploid 实现了 single-spa 的生命周期契约，现有的 `single-spa-vue` / `single-spa-react` 包装可以继续复用。迁移工作主要集中在容器层。

## 生命周期映射

| single-spa                        | haploid                          |
| --------------------------------- | -------------------------------- |
| `bootstrap` / `mount` / `unmount` | `app.lifecycle.hooks` 上同名钩子 |
| custom props 更新                 | `update`                         |
| `unloadApplication`               | 销毁后重新注册（见 ADR-0010）    |

## 替换容器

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

激活逻辑由自己掌控时使用 `ManualContainer` 的 `activateApp(name)`。注意 `AppAPI` 刻意不暴露 `start`/`stop`/`unload`，这些方法位于容器使用的内部 `App` 上（见 ADR-0007）。

## 获得的增强

- **多实例并发调度**，不再是单队列串行。
- **异步导航取消**与**路由死循环检测**。
- **预加载**、**保活**与分阶段**超时**。
- 更丰富的入口：HTML / JSON(assetsMap) × `global` / `umd` / `esm` / `module`。

## 注意事项

- `RouterContainer` 会劫持 `history.pushState/replaceState` 并捕获路由监听器；宿主窗口易主前调用 `router.dispose()`。
- global 类型脚本需要在全局对象上**新增**属性，与 single-spa global 导出类型的预期一致。
- 失败的应用会进入 `SKIP_BECAUSE_BROKEN` 且拒绝再次启动；通过重新注册恢复，或使用 `encounterLoadingSourceCodeFailure` 钩子重试加载（见 ADR-0010）。
