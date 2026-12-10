# Skill Vault

个人已安装自定义 Skill 展示与检索网站，基于 **React 19 + Tailwind CSS v4 + Appica UI (`@appica/ui-react`)** 构建。

## 本地开发

```bash
pnpm install
pnpm dev
```

## 生产构建

```bash
npm run build
```

## 核对本地 Skill 差异

```bash
npm run sync
```

默认扫描 `~/.gemini/config/skills`（也可通过环境变量 `SKILLS_DIR=/your/path npm run sync` 指定目录）。

## Cloudflare Pages 部署配置

- **Framework preset**：`Vite`
- **Build command**：`npm run build`
- **Build output directory**：`dist`
- **Node.js version**：仓库根目录已包含 `.node-version`（`22`），自动满足 `@appica/ui-react` 所需的 Node `>= 20`。
