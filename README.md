# 钱塘 AI 生态谷

基于 Vite + React + Tailwind CSS 的前端项目。

当前方向：参考 `https://www.bpco.kr/` 的黑白纸面、巨幅户外广告墙、整屏滚轮叙事、loading 幕布和胶囊导航交互，内容保持为“钱塘 AI 生态谷”。

## 克隆工作流

参考项目：

- `https://github.com/JCodesMore/ai-website-cloner-template`

当前项目没有直接迁移为该模板，而是在现有 Vite React 项目中采用它的克隆流程：

- 目标站点侦察
- 录屏关键帧分析
- 页面拓扑记录
- 交互规格记录
- 组件映射
- 截图 QA

相关文档：

- `docs/research/clone-workflow.md`
- `docs/research/bpco-interaction-spec.md`
- `docs/research/component-map.md`

## 常用命令

```bash
npm install
npm run dev
npm run build
npm run preview
```

## 当前主要结构

```text
src/
├─ App.jsx
├─ main.jsx
├─ components/
│  ├─ CursorHalo.jsx
│  ├─ GlobalStyles.jsx
│  ├─ Navbar.jsx
│  └─ StarryBackground.jsx
├─ data/
├─ pages/
│  ├─ ArkSpaceSection.jsx
│  ├─ Home.jsx
│  ├─ HubSection.jsx
│  ├─ JoinForm.jsx
│  └─ ToolkitSection.jsx
└─ styles/
   └─ global.css
```

原始单文件源码备份在 `docs/legacy-source.txt`。
