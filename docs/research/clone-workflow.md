# 网站克隆工作流

参考项目：https://github.com/JCodesMore/ai-website-cloner-template

当前项目不是直接迁移到该模板，而是在 Vite + React 项目中采用它的克隆流程：

1. 目标捕捉
   - 参考站点：`https://www.bpco.kr/`
   - 录屏样本：`C:\Users\TUF\Videos\格式工厂\格式工厂 屏幕录像20260421_210554.mp4`
   - 本地关键帧：`E:\opc1\video-frame-*.png`
   - 当前复核截图：`E:\opc1\after-*.png`

2. 页面拓扑
   - Loading：黑底、居中进度、底部大写说明。
   - Home Hero：灰白纸面、固定信息栏、胶囊导航、巨型户外广告墙。
   - Principle：大留白、浅色巨字、漂浮 3D 圆环感元素、少量说明文字。
   - Mission：幽灵大字、金属质感抽象物、右下叙事文字。
   - Projects：极大留白、中央项目图、左右轻量标签。
   - Contact/Say Hi：浅灰场景、超大淡字、进入表单入口。

3. 交互规格
   - 页面加载必须先出现黑色 loading 幕布。
   - 鼠标滚轮向下应触发整屏吸附滚动。
   - 首屏广告墙跟随滚动放大并上移。
   - 导航固定在顶部，保持小字号信息栏和中心胶囊菜单。
   - 鼠标悬浮需要有自定义光标反馈。
   - 路由切换使用黑色擦除转场。

4. 实现策略
   - 不复制参考站源码和素材。
   - 用 CSS/React 自建视觉结构，保持内容为“钱塘 AI 生态谷”。
   - 每一轮修改后运行 `npm run build`。
   - 每一轮重要 UI 修改后用 Chrome headless 截图复核。

5. QA 截图
   - Loading：`E:\opc1\after-loading-2.png`
   - 首页：`E:\opc1\after-home-video-pass-2.png`
   - 移动端：首页 `E:\opc1\after-mobile-home.png`
