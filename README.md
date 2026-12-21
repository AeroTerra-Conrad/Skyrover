# AeroTerra · Skyrover 双语展示官网

## 本地运行

需要 Node.js 22.12 或更新版本。

```sh
npm ci
npx playwright install chromium
npm run dev
```

访问终端显示的地址。运行 `npm run validate` 可执行类型检查、静态构建和浏览器测试。静态产物位于 `dist/`。

## 内容维护

- `src/content/site.ts` 维护中英文文案、导航和页面路径。
- `src/assets/skyrover-flight-preview.png` 与 `skyrover-ground-preview.png` 为当前 CAD 设计预览。正式渲染图完成并确认可公开后，可替换图片并同步更新说明。
- `src/content/media.ts` 用于填写已确认的公开视频地址和咨询邮箱。空值显示待确认提示。
- `src/styles/site.css` 维护浅灰白与淡紫色视觉样式。

根路径始终进入英文首页，可通过语言入口切换中文。网站包含产品、亮点、应用场景、参数、关于和联系页面。
