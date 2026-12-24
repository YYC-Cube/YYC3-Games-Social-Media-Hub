# YYC3-Games-Social-Media-Hub — YYC3-Games-Social-Media-Hub

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Games-Social-Media-Hub/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Games-Social-Media-Hub/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vitest](https://img.shields.io/badge/tested%20with-Vitest-6e9f18?logo=vitest&logoColor=white)](https://vitest.dev)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-83%25-brightgreen)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

Playroom — 游戏与社交聚合门户原型：数百款网页游戏（js13kGames 存档 + 官方热门游戏）的发现、搜索、分类与收藏管理，并集成 TikTok / Snapchat / YouTube 社交入口。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## Features

- **三大视图导航**：Discover（发现）/ All Games（全库）/ Favorites（收藏），侧边栏 + 移动端底部导航双布局
- **数百款游戏库**：`src/game-library.json` 内置 js13kGames 存档条目（标题/链接/封面），外加 Minecraft、Fortnite、Subway Surfers、Drive Mad、PAC-MAN、Candy Crush Saga、Roblox 官方入口
- **智能分类**：`guessCategory()` 基于标题关键词（race/puzzle/quest/fight 等）将游戏自动归入 Adventure / Action / Arcade / Racing / Puzzle / Indie 六类
- **搜索与收藏**：全库关键词搜索（游戏 + 社交入口联动过滤），收藏夹基于 localStorage（`readFavorites` / `toggleFavorite`）持久化
- **社交卡片**：TikTok / Snapchat / YouTube 侧边栏外链入口（`target="_blank" rel="noreferrer"`）
- **键盘快捷键与渐进加载**：键盘 shortcut 导航支持，列表按 `limit`（默认 36）分页渐进展示

## Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## Architecture

```mermaid
flowchart LR
    A["main.tsx"] --> B["App.tsx<br/>View 状态机"]
    B --> C["game-library.json<br/>js13k 存档游戏"]
    B --> D["official / popular<br/>官方热门游戏"]
    B --> E["SocialCards<br/>TikTok / Snapchat / YouTube"]
    B --> F["Favorites<br/>localStorage 持久化"]
```

| 模块 | 职责 |
| --- | --- |
| `src/main.tsx` | React 应用入口，挂载至 `#root` |
| `src/App.tsx` | 单文件原型：View 状态机、library 合成（official + roblox + archive）、guessCategory 分类器、GameCard / Artwork / SocialCards、收藏持久化 |
| `src/game-library.json` | js13kGames 游戏存档数据（title / href / image 三元组） |
| `src/index.css` | Tailwind CSS 4 全局样式 |
| `public/art/` | 游戏封面与 hero 图资（webp） |
| `tests/smoke.test.ts` | 基线冒烟测试：入口挂载点与包名校验 |

## Security / Privacy

- 纯前端静态原型：无后端、无账号体系、无网络上传；收藏数据仅存于浏览器 localStorage
- 外部游戏/社交链接均以 `rel="noreferrer"` 新标签打开，不传递引用信息
- 见 [SECURITY.md](SECURITY.md) 了解安全政策

## Documentation

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-games-social-media-hub/README.md) · [架构说明](./docs/yyc3-games-social-media-hub/yyc3-games-social-media-hub-架构说明.md) · [快速开始与构建测试](./docs/yyc3-games-social-media-hub/yyc3-games-social-media-hub-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-games-social-media-hub/yyc3-games-social-media-hub-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| Document | Description |
| --- | --- |
| [English](#english) | English README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community code of conduct |
| [SECURITY.md](SECURITY.md) | Security policy |

## License

MIT — see [LICENSE](LICENSE).

---

## 中文

# YYC3-Games-Social-Media-Hub

Playroom 游戏与社交聚合门户原型（YYC³ Family 成员）：以 React 19 + Vite 8 + Tailwind CSS 4 构建的深色主题门户，聚合数百款可直接游玩的网页游戏与常用社交应用入口。

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **视图导航**：Discover / All Games / Favorites 三视图，Discover 视图展示官方精选热门游戏（含 Roblox hero 卡片）；侧边栏含社交入口分组
- **游戏库数据**：`game-library.json` 提供 js13kGames 2025 存档（如 Cat Hop Cloud、Catto、Kuro Neko 等），与 Minecraft / Fortnite / Subway Surfers / Drive Mad / PAC-MAN / Candy Crush Saga 官方链接合并为全库
- **关键词分类器**：`guessCategory()` 用正则匹配标题中的 race / puzzle / quest / fight / pinball 等词根，将无分类数据自动归类
- **搜索体验**：搜索态下同时过滤游戏库与社交入口（`matchingSocials`），支持 All / Adventure / Action / Arcade / Racing / Puzzle / Indie 分类筛选
- **收藏系统**：localStorage 键持久化收藏列表，Favorites 视图只显示已收藏游戏，卡片支持收藏切换
- **加载优化**：初始展示 36 款（`limit` 状态渐进增加）；Artwork 组件带图片加载失败回退（`failed` 状态）

## 快速开始

```bash
pnpm install        # 安装依赖
pnpm run dev        # 本地开发服务器
pnpm exec tsc --noEmit  # 类型检查
pnpm run test       # Vitest 冒烟测试
pnpm run build      # 生产构建
```

## 架构

| 模块 | 职责 |
| --- | --- |
| `src/main.tsx` | React 应用入口，挂载至 index.html 的 `#root` |
| `src/App.tsx` | 原型核心：View 状态机、游戏库合成、分类器、收藏持久化 |
| `src/game-library.json` | js13kGames 存档数据 |
| `src/index.css` | Tailwind CSS 4 全局样式 |
| `public/art/` | 游戏封面图资 |
| `tests/smoke.test.ts` | 基线冒烟测试 |

## 安全与隐私

- 纯前端静态原型，无后端服务与账号体系
- 收藏数据仅存于浏览器 localStorage，不上传、不追踪
- 安全问题请遵循 [SECURITY.md](SECURITY.md) 私下报告，勿公开提 issue

## 许可证

MIT — 详见 [LICENSE](LICENSE)。

---

<a id="english"></a>

## English

# YYC3-Games-Social-Media-Hub

Playroom — a games & social hub prototype (YYC³ Family member): a dark-themed portal built with React 19 + Vite 8 + Tailwind CSS 4 that aggregates hundreds of instantly playable web games and social app entry points.

## Features

- **Three-view navigation**: Discover / All Games / Favorites, with sidebar and mobile bottom-nav layouts
- **Large game library**: `src/game-library.json` bundles the js13kGames archive (title/href/image), plus official entries for Minecraft, Fortnite, Subway Surfers, Drive Mad, PAC-MAN, Candy Crush Saga and Roblox
- **Smart categorization**: `guessCategory()` maps titles to Adventure / Action / Arcade / Racing / Puzzle / Indie via keyword regex
- **Search & favorites**: full-library keyword search (games + socials filtered together), favorites persisted via localStorage (`readFavorites` / `toggleFavorite`)
- **Social cards**: TikTok / Snapchat / YouTube sidebar links (`target="_blank" rel="noreferrer"`)
- **Keyboard shortcuts & progressive loading**: keyboard shortcut navigation, list paginated by `limit` (default 36)

## Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## Architecture

| Module | Responsibility |
| --- | --- |
| `src/main.tsx` | React entry, mounts to `#root` in index.html |
| `src/App.tsx` | Prototype core: View state machine, library composition, category guesser, GameCard / Artwork / SocialCards, favorites persistence |
| `src/game-library.json` | js13kGames archive data |
| `src/index.css` | Tailwind CSS 4 global styles |
| `public/art/` | Game cover and hero art (webp) |
| `tests/smoke.test.ts` | Baseline smoke test |

## Security / Privacy

- Static front-end prototype: no backend, no accounts, no network uploads; favorites live only in localStorage
- External links open in a new tab with `rel="noreferrer"`
- Follow [SECURITY.md](SECURITY.md) to report issues privately

## License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
