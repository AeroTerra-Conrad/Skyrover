# 陆空双语展示官网

## 本地运行

需要 Node.js 22.12 或更新版本。

```sh
npm ci
npx playwright install chromium
npm run dev
```

访问终端显示的地址。生产验证使用 `npm run validate`，会运行 Astro 类型检查、静态构建和 Chromium 浏览器测试。静态文件生成在 `dist/`，可部署至支持目录索引的静态托管服务。

## 内容维护

- `src/content/site.ts` 集中维护双语文案与页面名称。
- `src/assets/` 中的 SVG 为明确标注的抽象示意占位图。替换前请确认素材可公开，并同步更新图片说明。
- `src/content/media.ts` 可填入已确认的公开视频地址和咨询邮箱。空值显示待确认提示。
- 公开参数和公司介绍确认后，可在 `src/layouts/Site.astro` 中替换对应占位内容。
- 原始 CAD 文件不应放入发布目录。

根路径首次访问进入中文首页。语言切换保留当前页面，选择存储在浏览器本地。
