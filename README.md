# AeroTerra · Skyrover

面向精密制造园区和试点合作方的英中双语官网。根地址进入英文首页，切换语言时保留当前页面。主导航为 Home、About Us、Product 和 Business。旧版网址保留跳转。

## 运行与验证

使用 Node.js 24 和 npm。安装依赖后可用以下命令开发和验证。

```sh
npm ci
npx playwright install chromium
npm run dev
npm run validate
```

如已安装 Google Chrome，可用 `PLAYWRIGHT_CHANNEL=chrome npm run validate`。推送至 main 会触发仓库现有的 GitHub Pages 构建和发布流程。

## 维护

- Astro 静态入口在 `src/pages/[lang]/[...page].astro`，视图和双语文本在 `src/showcase/`，样式在 `src/styles/site.css`。
- `public/showcase/aircraft.js` 渲染经过拆件、减面和环境光遮蔽处理的模型。机罩、涂装、灯光、品牌贴花与场景为展示设计。三张场景底图由 OpenAI imagegen 生成，原型照片和 CAD 视频来自原站。原始 STL 和创新简报未放入发布包。
- 首页短片由浏览器实时渲染，可静音、暂停和定位。无 WebGL 时使用同一模型渲染的静态图。音效仅在用户开启后播放。
- 商务页在本地生成 UTF-8 文本意向书，当前未配置邮箱或数据接收端。访客信息不会提交到服务器。
