# 组件映射

## 全局

- `src/App.jsx`
  - 负责 loading 幕布、路由擦除、滚动进度、横向滚轮轨道、锚点滚动。

- `src/components/Navbar.jsx`
  - 负责固定顶部信息栏和胶囊导航。
  - 当前主导航与参考视频对齐为：`HOME / PROJECTS / CONTACT`。

- `src/components/CursorHalo.jsx`
  - 负责自定义光标点和光标环。

- `src/components/StarryBackground.jsx`
  - 当前不再使用宇宙星空，而是输出纸面噪声、扫描纹理和背景层。

- `src/styles/global.css`
  - 当前承载主要的 BPCO 风格复刻层：
    - loading 幕布；
    - 首页 3D 广告墙；
    - 整屏滚动吸附；
    - principle / mission / project / say hi 段落；
    - 子页黑白纸面视觉。

## 首页

- `src/pages/Home.jsx`
  - `bp-hero`：首屏灰白场景和巨型广告墙。
  - `bp-principles`：principle 整屏段。
  - `bp-mission`：mission 整屏段。
  - `bp-project-scene`：project 整屏段。
  - `bp-sayhi`：contact/say hi 整屏段。

## 子页

- `src/pages/HubSection.jsx`
  - 对应参考站 `PROJECTS` 入口。

- `src/pages/JoinForm.jsx`
  - 对应参考站 `CONTACT` 入口。

- `src/pages/ToolkitSection.jsx`
  - 当前保留为钱塘 AI 的生态能力页，可通过内容入口进入。

- `src/pages/ArkSpaceSection.jsx`
  - 当前保留为 ARK-SPACE 虚拟空间功能页，可通过首页 Mission 段进入。
