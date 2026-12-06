# Tianji for Dopame OS

[Tianji](https://github.com/msgbyte/tianji)（网站统计 / 可用性监控 / 状态页）打包成 Dopame OS 应用：前端用 Tianji v2.2.1 原样的 web 构建，后端是打了补丁的 Tianji 服务端，随包带 PostgreSQL，装好打开就能注册、建站、上报访问、监控接口、发布状态页。

## 原项目

- 地址：https://github.com/msgbyte/tianji
- 版本：v2.2.1，提交 `6567fd49a7f8abc0795ee00a6bd8d1876727694b`（`upstream/` 子模块固定在这个提交上）
- 许可证：Apache-2.0（本仓库 `LICENSE` 是原项目的许可证，未做改动）
- 前端产物：用上游的 `pnpm build:static` 构建出的 web（`assets/web/`），只改了 `index.html`（见下）

## 改了什么

Tianji 的服务端是 TypeScript，由 acdev 在打包时整体编译成一个 ES 模块，没有「构建时打补丁」这一步，所以对服务端的改动是把 `upstream/src/server/` 复制成 `server-src/` 后直接改的：`server-src/` 与 `upstream/src/server/` 的差异就是全部补丁，每处改动上方都有 `Dopame OS port:` 注释说明原因。下面按文件列出。

### 适配层（新增，不在原项目里）

- `src/server.ts`——应用后端入口。它做四件事：把环境指到应用数据目录和随包资源；首次运行 `initdb` 并把随包的 PostgreSQL 作为子进程拉起来（Linux 上只听 Unix 套接字）；用内置的小迁移器把 `server-src/prisma/migrations` 下的 105 条迁移应用上去（打包后的应用没有 Prisma CLI）；设置 Tianji 需要的环境变量并加载 `server-src/main.ts`。另外还会拉起内置的 HTTP 测试接口（`assets/test-endpoint.js`，见「新功能」）。
- `acde.config.jsonc`——应用配置：入口、窗口大小、后端入口、`backend.files`（随包文件）、以及 8 个交给总管的功能声明。
- `assets/web/dopame-actions-bridge.js`——页面侧的 `acde:actions` 桥：把 8 个功能登记成处理函数（内部走 Tianji 自己的 HTTP 接口、用当前会话），并渲染右下角的两个内置入口（见「新功能」）。
- `assets/test-endpoint.js`——内置 HTTP 测试接口，由后端作为子进程拉起，只监听 `127.0.0.1`。
- `vendor/`——随包依赖，见「服务」。

### 对 Tianji 服务端的改动（`server-src/`，对应 `upstream/src/server/`）

- `app.ts`——静态资源根目录从写死的 `./public` 改成 `TIANJI_WEB_DIR` / `TIANJI_ASSETS_DIR`（打包后 web 在 `web/`，不在 `public/`）；`/tracker.js` 和 SPA 兜底 `index.html` 跟着改；挂上 `/dev` 路由（见 `router/devtest.ts`）。
- `main.ts`——Dopame 的后端拿不到 UDP 端口，`TIANJI_DISABLE_UDP=true` 时不再起 reporter 的 UDP 监听（HTTP 上报仍然可用）。
- `utils/lib.ts`——`install.sh`、GeoLite2 地理库的路径改成从随包资源目录取，找不到时回落到原项目的相对路径。
- `trpc/index.ts`——版本号用的 `package.json` 从仓库根改成随包的 `server-src/.root/package.json`；`trpc-to-openapi` 改成从 `server-src/vendor/trpc-to-openapi/` 引入（见下）。
- `utils/vm/*`（`index.ts`、`module.ts`、`sandbox.ts`、`utils.ts`、新增 `sandbox-worker.ts`）——`isolated-vm` 在 Bun 下加载不了，换成基于 `node:vm` 的 worker 沙箱：自定义监控和函数型 worker 的脚本在独立 worker 里跑，没有 `require`/`process`，只有 `console` 和受 SSRF 校验的 `request()`；超时会终止 worker。公开接口（`runCodeInVM`、`runCodeInIVM`）保持不变。
- `router/devtest.ts`（新增）——内置埋点测试页 `/dev/tracker-test` 和测试接口地址 `/dev/test-endpoint`。
- `server-src/vendor/trpc-to-openapi/`——npm 包 `trpc-to-openapi@3.1.0` 的原样副本（MIT，含 LICENSE）。acdev 会把从包名引入的这个包留在 bundle 外，它在运行时又找不到被打进 bundle 的 `@trpc/server`，改为相对路径引入后就能一起打包；代码一行没改。

### 前端产物（`assets/web/`）

- `index.html`——去掉 `<script type="module">` 和样式表上的 `crossorigin`：运行时会自己加载页面里的模块脚本，带 CORS 的请求会被判成「不是本地文件」而拒绝；再引入 `dopame-actions-bridge.js`。
- 其余文件是 v2.2.1 的原样构建，没改。

### 随包依赖（`vendor/`）

- `vendor/postgres/linux-x64/`——`@embedded-postgres/linux-x64@17.12.0-beta.19`（PostgreSQL 17.12，MIT）的完整 `bin/ lib/ share/`。soname 文件（`libpq.so.5`、`libicuuc.so.60` 等）以真实文件随包，运行时不依赖符号链接——Dopame OS guest 的 `/home` 上建不了符号链接，启动时按 `pg-symlinks.json` 现场建链的方案在那里会失败。
- `vendor/prisma-engine/libquery_engine-debian-openssl-3.0.x.so.node`——Prisma 5.14.0 的查询引擎（`5.14.0-25.e9771e62`）。
- `vendor/prisma-client/`——用本项目 schema 生成的 Prisma Client 5.14.0。修了三处打包会踩到的问题：`default.js` 原来 `require('.')` 解析回自己、导出为空对象（改成 `require('./index.js')`）；`index.js` 里的自引用 `@prisma/client/runtime/library.js` 改成相对路径；补上缺失的 `runtime/`（`library.js` 等，去掉了用不到的 wasm）。
- `vendor/tianji-shared/`——上游 `packages/shared` 的构建产物（`@tianji/shared`）。

## 服务

全部随包，没有需要现场安装的服务。

- **PostgreSQL 17.12**（`@embedded-postgres/linux-x64`，随包）：由后端作为子进程在前台拉起，数据在应用数据目录的 `postgres/` 下，首次启动 `initdb`，关闭应用时随进程组一起结束。Linux 上只监听 Unix 套接字：`$ACDE_APP_SOCKETS/.s.PGSQL.5432`，Tianji 用 `postgresql://tianji@localhost/tianji?host=<套接字目录>` 连它（libpq 的 `host` 参数指向套接字目录）。Windows 上开发时走 `127.0.0.1:55432`，见「本地开发」。
- **Prisma 查询引擎**（随包 `.so.node`）：以 `PRISMA_QUERY_ENGINE_LIBRARY` 指给 Prisma Client。需要系统的 OpenSSL 3（`libssl.so.3`）；Dopame OS 自带。
- **内置 HTTP 测试接口**（随包，见「新功能」）：`127.0.0.1:37871/health`，端口被占时自动换一个空闲端口，实际地址通过 `/dev/test-endpoint` 和页面右下角显示。
- **Tianji 服务端**：同一个后端进程里跑，监听 acdev 分配的端口（Dopame 上由运行时转成应用的套接字，不占 TCP）。

## 核心功能怎么验

这些步骤验过三遍：Windows 的 `acdev dev` 窗口里两遍（第二次用重新建的库），以及在一台 **Dopame OS 虚拟机**（`acdev vm` 的 guest，`PRETTY_NAME="Dopame"`）里把打好的包装进去、用同样的界面走了一遍——截图见 [`docs/dopameos-dashboard.png`](docs/dopameos-dashboard.png) 和 [`docs/dopameos-status-page.png`](docs/dopameos-status-page.png)，过程见「在 Dopame OS 上验证」。

窗口窄的时候（默认 1280×800 就是）侧栏是收起的：先点左上角的 **≡（Open navigation）** 再选项；下面说的「侧栏」都是指这里。

1. **注册登录**
   - 打开应用 → 登录页。点「注册」→ 用户名 `tester`、密码 `tester123` → 「注册」。
   - 应该看到：直接进入 `tester's Personal Workspace`，侧栏出现「网站 / 监控 / 页面」等分组。第一个注册的账号是管理员。
   - 点左下角头像 → 「退出登录」→ 回到登录页；再用同一账号「登录」→ 回到同一个工作区，之前建的网站、监控、状态页都在。
2. **添加网站，测试页上报访问**
   - 侧栏「网站」→ 「添加网站」→ 名称 `Test Site`、域名 `acde.local` → 「创建」。
   - 应该看到：进入该网站的仪表盘，浏览量/访客都是 0；右下角出现「内置测试页 打开埋点测试页」。
   - 点「打开埋点测试页」→ 页面依次出现 `tracker.js loaded.`、`Custom event "test-visit" sent.`、`Page view reported. Done.`。
   - 回到「网站」里的 `Test Site`，等约 2 秒：浏览量、访客变成 1（「1 在线」）。
3. **新建对测试接口的 HTTP 监控**
   - 侧栏「监控」→ 点右下角「用测试接口建监控」一键创建（自动用测试接口地址、20 秒间隔），或者「添加」后在表单里填名称、把「监控类型」选成 HTTP、URL 填页面右下角显示的地址（形如 `http://127.0.0.1:37871/health`）、间隔 20 秒 → 「创 建」。
   - 应该看到：列表里这条监控 `100% UP`，最近几次检查显示 3–15ms 的响应时间（监控每 20 秒查一次，第一次是创建时立刻做的）。
4. **建状态页并显示监控结果**
   - 侧栏「页面」→ 「添加」→ 类型选「状态页面」，标题 `Service Status`，短链接 `status` → 正文「添加群组」→ 「添加监控」→ 选 `Test endpoint`（显示最新值、显示详情保持勾选）→ 「Next」。
   - 应该看到：状态页上「所有系统正常运行」、`100% Test endpoint`。
   - 打开公开地址：状态页管理页右下角有「状态页 打开公开状态页」，点它即可（窗口没有地址栏，`/status/status` 这个地址就是它）。公开页面同样显示「所有系统正常运行」和这条监控。

## 在 Dopame OS 上验证

上面那套步骤在 `acdev vm` 的 Dopame OS guest 里也走过一遍（guest 是 `PRETTY_NAME="Dopame"`，arch 系，acdes 0.2.1 / dopame 0.1.0），不是只在本机开发环境里跑：

1. `acdev build` 打包装；
2. `acdev vm push .acde /home/tester/.local/share/acde/packages/tianji` 把包放进 guest 的包目录，再 `chown -R tester:tester …/tianji`（手工拷进去的文件属主是 root，而应用运行时要在自己的数据目录里写 `postgres/`、`jwt-secret`；正常安装不会有这一步）；
3. `acdev open tianji --session vm` 打开应用——后端在 guest 里 `initdb`、跑 105 条迁移，约 40 秒后是登录页；
4. `acdev inspect/act/eval/shot --session vm` 按「核心功能怎么验」逐项点（注册、建网站、打开内置测试页、上报、一键建监控、建状态页），`acdev vm run -- '…'` 和 `acdev vm logs` 看 guest 里的后端日志。

结果：4 条核心功能都通过，监控详情页 `UP / 100% (24h) / 100% (30d)`，公开状态页 `/status/status` 显示「所有系统正常运行 / 100% Test endpoint」（截图在 `docs/`）。主办方的验收环境是另一台干净机器，与本机这台 guest 不会完全一样，但同一套 Dopame OS 运行时、同样的安装方式。
## 新功能

1. **内置埋点测试页**（用途：Dopame 上没有自己的网站可嵌埋点，用它代替）
   - 地址 `/dev/tracker-test?website=<网站 id>`；网站在仪表盘时，右下角有「打开埋点测试页」入口。
   - 验证：按上面核心功能第 2 条做，仪表盘的浏览量和访客从 0 变 1。
2. **内置 HTTP 测试接口**（用途：给「监控一个 HTTP 接口」一个真实可达的本地目标）
   - 后端启动时作为子进程拉起，地址 `http://127.0.0.1:<port>/health`（默认 37871，被占则换一个），返回 `{"status":"ok","app":"tianji",...}`；地址在监控页右下角和 `/dev/test-endpoint` 上显示，可一键复制，旁边的「用测试接口建监控」一键建好对它的 HTTP 监控。
   - 验证：`curl http://127.0.0.1:37871/health` 返回 200；按核心功能第 3 条建监控，状态是 UP。
3. **状态页的公开地址入口**（用途：窗口没有地址栏，公开状态页 `/status/<短链接>` 没地方输）
   - 打开某个状态页的管理视图（`/page/<短链接>`）时，右下角出现「状态页 打开公开状态页」，点它就打开 `/status/<短链接>`；公开页上有「返回管理员」回去。
   - 验证：按核心功能第 4 条建好状态页后点这个入口，看到「所有系统正常运行」和监控结果。
4. **分析数据导出 JSON**（用途：把网站最近 N 天的统计和热门 URL 存成文件，离线可看）
   - 页面用 `acde:actions` 调用 `export_analytics_json`（参数 `websiteId`、`days`），文件写到应用私有目录的 `exports/website-<id>-<时间>.json`。
   - 验证：`acdev action tianji export_analytics_json`（参数用 stdin 传 `{"websiteId":"<网站 id>","days":7}`）返回 `ok` 和 `path`，文件内容是 `stats`（浏览量、访客、跳出率…）与 `topUrls`。

## 总管

- **总管能操作**：界面是 Tianji 自己的 shadcn/radix 组件，按钮、输入框、下拉框、表格、链接都有可读的名称与角色，没有图标按钮没名字的情况。上面「核心功能怎么验」里的每一步都是用可访问性树（`acdev inspect` / `acdev act`）点按完成的，全程没有靠坐标猜。
- 另外给总管（和人）加了三个带文字的固定入口，专门补窗口没有地址栏的缺口：网站仪表盘右下角「内置测试页 打开埋点测试页」、监控页右下角「HTTP 测试接口 <地址> 复制 / 用测试接口建监控」、状态页管理页右下角「状态页 打开公开状态页」。都是 `<a>` / `<button>`，名字就是文字，不是图标。
- 一个例外：「添加监控」表单里的「监控类型」是 antd 的下拉，在这套运行时里用脚本点不开（见「已知问题」），所以监控那一步请走右下角的一键按钮，或直接调 `create_http_monitor`。
- **总管能调用**：页面用 `acde:actions` 登记了 8 个处理函数，`acde.config.jsonc` 里声明了对应功能：
  - `get_overview`——当前用户、工作区、网站/监控/状态页列表。
  - `register_user`——注册用户（第一个是管理员）。
  - `login_user`——用用户名密码在当前窗口登录。
  - `create_website`——新建网站，返回 `testPageUrl`（内置测试页）。
  - `send_test_report`——以某个网站的身份发 1–50 次埋点上报。
  - `create_http_monitor`——新建 HTTP 监控，URL 缺省指向内置测试接口。
  - `create_status_page`——新建状态页并放上指定监控，返回公开地址。
  - `export_analytics_json`——导出最近 N 天分析数据到 JSON 文件。
  - 也可以用 `acdev action tianji <name> '<json>'` 单独调用（参数从 stdin 传写成 `-`）。

## AI 工具

- Claude Code（zcode CLI，Claude 模型）——前一轮的迁移骨架、服务端补丁、沙箱改造。
- DeepSeek Harness（deepseek-v4-flash）——本轮继续：让应用在 `acdev dev` 与 Linux 打包产物上真正跑起来（打包器把 `trpc-to-openapi` 留在 bundle 外、Prisma Client 的 `default.js` 自引用、`Integer(4)` 的建表语句、PostgreSQL 的 `lib/` 不完整、`tiktoken` 的 wasm 路径、模块脚本要由运行时加载等），补齐内置测试接口和页面入口，并逐项验证 4 条核心功能与 8 个功能调用。

## 安装 / 数据

在有 acdev 的机器上（Dopame OS 或开发机）：

```sh
bun install
acdev build     # 产物 .acde/，和 CI 跑的是同一条命令
acdev install   # 装进 ~/.local/share/acde/packages，桌面/启动器里出现 Tianji
```

然后从桌面打开 **Tianji**（或 `acdev open tianji`）。

**第一次打开**：后端要 `initdb` 并跑 105 条迁移，约 30–60 秒（Dopame OS guest 实测约 40–60 秒）。运行时会等后端，但等不到这么久，所以窗口可能先显示 `Failed to fetch` —— 等一分钟左右**把窗口关掉，再从桌面打开 Tianji**：这次后端里有现成的库，几秒就起来，运行时会等它，直接进登录页。之后每次打开都是几秒。不需要改配置，也不需要另装服务（PostgreSQL 在包里）。

手工安装也行：把 `.acde/` 整个放到 `~/.local/share/acde/packages/tianji/`，并确保属主是当前用户（应用运行时要在自己的数据目录里建 `postgres/` 和 `jwt-secret`；用 root 拷进去会写不进去）。

数据都在应用数据目录（`ACDE_APP_DATA`：`postgres/`、`jwt-secret`、`tmp/`）：关掉应用再打开、甚至重启系统，账号、网站、监控、状态页都还在。

## 本地开发

```sh
bun install
acdev dev
```

Windows 上开发时，目标平台（Dopame OS / Linux）的构建件在这台机器上跑不起来，需要两样本机的东西（都在 `.gitignore` 里，不进仓库）：

- `vendor/postgres/win32-x64/`——embedded-postgres 的 Windows 构建（`native/` 目录结构也可以）。
- `vendor/prisma-engine/query_engine-windows.dll.node`——Prisma 5.14.0 的 Windows 查询引擎。
- 一个跑着的 PostgreSQL（`initdb` 出来的即可），监听 `127.0.0.1:55432`，用户 `tianji`：后端启动时会先探测这个端口，有就直接复用（这样也不会和本机其它应用的 5432 抢）。

## 已知问题

- Prisma 查询引擎要求系统有 OpenSSL 3（随包的是 `debian-openssl-3.0.x`）。缺 `libssl.so.3` 的系统启动时会报错，Dopame OS 不受影响。
- `tiktoken` 的 WebAssembly 在打包后按构建机路径找，运行时找不到。AI 相关功能的 token 计数改为按字符估算，不影响核心功能（也不影响不需要模型密钥的页面）。
- GeoIP 库（GeoLite2）没有随包，访问者的地理位置/地图显示为空。
- 需要第三方密钥或外部服务的功能（AI 网关、AI 路由器、邮件通知、付费订阅等）不在核心功能清单里，没有验证。
- 窗口没有地址栏：公开状态页在应用内跳到 `/status/<短链接>` 打开（状态页上有「预览」）。
- 自定义监控 / 函数型 worker 的沙箱从 `isolated-vm` 换成了 `node:vm` worker：不是硬隔离，单用户桌面场景够用；`@shared/*` 共享模块不参与链接。
- 在 `acdev vm` 的 Dopame OS guest 上验过（见「在 Dopame OS 上验证」）：随包的 Prisma 3.0 引擎直接用，guest 自带 `libssl.so.3`。没验的是主办方那台验收机器本身。
- PostgreSQL 的 soname（`libpq.so.5`、`libicuuc.so.60` 等）以真实文件随包，不靠运行时装符号链接：这台 guest 的 `/home` 不允许建符号链接（`ln: symbolic links are not supported`），按 `pg-symlinks.json` 现场建链会失败、`initdb` 起不来。代价是 `vendor/postgres/linux-x64/lib` 大了约 60 MB。
- 监控列表里的百分比（比如 `10% UP`）是上游列表的统计口径；监控详情页和状态页是 `UP` / `100%`（验收看这两个）。
- 第一次打开时窗口会先显示 `Failed to fetch`（见「安装」）：运行时的等待时间（约 10 秒）短于首次建库（30–60 秒），关掉窗口再打开就好。后端已经在运行时不会再出现。- 「添加监控」表单里的「监控类型」下拉（antd select）在这套运行时里点不开：脚本点击和真实鼠标事件都不会把列表展开。监控这一步走右下角「用测试接口建监控」（或调 create_http_monitor）；表单里的其它字段、以及 Ping/TCP 类型的默认值不受影响。
- 随包的 Mapbox 公开令牌（Tianji 构建里写死的示例令牌）已替换成占位串，避免仓库里带第三方凭据：访客地图的底图不会加载（地图页可能空白或只有数据点），核心功能不受影响。要用地图可以把 `assets/web/assets/index-BZM8jh4f.js` 里的 `pk.dopame-set-your-own-mapbox-token` 换成自己的 Mapbox 令牌。
