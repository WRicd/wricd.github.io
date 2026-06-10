# 个人作品集网站架构与视觉体验优化方案

本项目是一个静态作品集网站，基于 HTML、CSS 和 Vanilla JavaScript（搭载 Three.js 制作星空交互特效）构建。
本方案旨在对现有的项目架构进行大幅度优化，提升代码的模块化度、可维护性，同时注入更具未来感、更精致的交互式 3D 视觉体验，使其真正达到“惊艳”与“Premium”的设计标准。

## 架构与性能瓶颈分析

1. **核心逻辑混杂在单一大文件中**：
   - 现有的 `js/main.js` 包含所有职责：Three.js 渲染、星群交互、粒子生成、数据获取、DOM 拼接（Featured/Secondary 项目卡片）、侧边栏控制及视口响应。随着逻辑复杂度增加，这个文件极难扩展和维护。
2. **HTML 全局导航代码冗余**：
   - 主页、关于页、项目页、详情页、简历页（共 5 个 HTML 文件）中均硬编码了完全相同的 `<header class="site-header">` 结构。链接路径（如 `index.html` 与 `../index.html`）需要手动根据目录深度调整。一旦导航栏内容调整，需要修改 5 个文件，极易出错。
3. **3D 粒子视觉效果较为单一（方形粒子）**：
   - Three.js 的背景星空使用了默认的 `PointsMaterial`，在绝大多数现代浏览器中会渲染为硬性方形像素点，缺乏星辰的柔和感与微光闪烁的层次。
4. **交互反馈不够连贯**：
   - 交互星体在 3D 空间内没有名称指示，用户需要“盲猜”并悬停才能知晓项目名称；
   - 点击星体弹出侧边栏时，3D 相机保持静止，没有镜头推移，缺乏沉浸式交互的深度反馈（Cinematic Focus）。
5. **数据存取未抽象**：
   - 首页和项目列表页均自行编写了 `fetch` 逻辑来拉取 JSON，没有统一的数据缓存与接口提供器。

---

## 优化建议与架构调整方案

### 1. 模块化 JavaScript (ES Modules)

利用原生 ES Modules（在 HTML 中通过 `type="module"` 引入）将 `js/main.js` 拆分为职责分明的核心子模块，存放在 `js/core/` 下：

- **`js/core/dataService.js` (数据存取层)**
  - 封装全局 `fetch('js/projects.json')` 逻辑。
  - 缓存已拉取的数据，避免在多处切换或多组件实例化时重复请求。
  - 提供干净的 API 方法：`getProjects()`, `getFeaturedProjects()`, `getSecondaryProjects()`, `getProjectById(id)`。
- **`js/core/starfield.js` (3D 引擎层)**
  - 专门负责 Three.js 场景初始化、粒子星云（Galaxy）生成、交互项目星体（Project Stars）生成。
  - 封装渲染循环、视口调整事件、光线投射器（Raycaster）检测。
  - 新增：**相机渐变动画（Camera Tweening）**，当用户点击星体时，相机平滑推进至对应视角；关闭侧边栏时相机退回全局概览。
  - 新增：**鼠标视差联动（Parallax）**，使星云随着鼠标移动产生平滑的物理惯性位移。
- **`js/core/ui.js` (页面交互与渲染层)**
  - 负责主页 Featured 列表、Secondary 列表的 DOM 绘制。
  - 控制 Sidebar（侧边栏）的显隐、数据填充与无障碍属性（ARIA）更新。
  - 控制 Tooltip (悬浮提示框) 的位置与内容。
- **`js/main.js` (应用引导入口)**
  - 作为控制中心，引入 `dataService`，初始化 `starfield` 与 `ui` 模块，完成各模块间的事件桥接（例如：星体被点击时，通知 UI 弹出侧边栏并通知相机进行追踪动画）。

### 2. 统一导航组件 (Site Header Web Component)

设计一个自定义 Web 组件 `<site-header>`（或引入 `js/components/site-header.js`），在页面加载时动态渲染网站头部：
- **智能路径解析**：自动检测当前页面所在的层级（如根目录、`/projects/` 目录或 `/about/` 目录），动态重构 `href` 路径，完全避免手动硬编码 `../`。
- **活动态高亮 (Active Link)**：根据当前浏览器 `window.location.pathname` 自动为当前选中的导航项添加 `.active` 类。
- **一处修改，全站同步**：将整个网站的头部结构和导航收口在一个文件内，代码精简度与可维护性提升 500%。

### 3. Premium 级别 3D 视觉与粒子重塑

- **Procedural Glow Texture (过程式发光粒子贴图)**：
  - 在 `starfield.js` 中，利用 Canvas 动态绘制一个从中心白光向外呈高斯衰减的“发光圆球”粒子贴图（Radial Gradient Texture）。
  - 将此贴图应用到 Three.js 的 `PointsMaterial`，从而将原本廉价的方形硬像素点转变为柔和、高雅、边缘半透明的真实璀璨星光。
- **3D 场景动态视差漂移 (Camera Parallax)**：
  - 监听鼠标移动，采用线性插值（`lerp`）算法，实现相机位置以极高平滑度（阻尼系数约为 0.05）在 X 和 Y 轴小范围偏移。这不仅会带来立体的 3D 层叠视差，更让整个画布富有呼吸感。
- **3D 标签指示器 (3D Sprite Labels)**：
  - 在项目星体的上方或右侧，利用 CanvasTexture 绘制极简、精致的项目英文标签，以半透明悬浮方式静止在 3D 空间。使用户在不悬停时也能一眼看清星图各节点对应的项目。
- **动态星轨与呼吸辉光**：
  - 给 Featured 项目星体增加微妙的膨胀/收缩呼吸动画，并在材质上添加发光属性（Emission/Glow），提高其在星云中的对比度。

---

## 拟修改与新增文件列表

```
PortfolioSite/
├── index.html                   # [MODIFY] 简化 Header 标签，引入 Web Component，优化入口 JS
├── css/
│   └── style.css                # [MODIFY] 添加 Web Component 样式，提升微交互动效，添加过渡动效
├── js/
│   ├── main.js                  # [MODIFY] 重写为引导脚本，桥接 Starfield 与 UI
│   ├── components/
│   │   └── site-header.js       # [NEW] 原生 Web Component 组件，生成自适应 Header 导航
│   └── core/
│       ├── dataService.js       # [NEW] 数据中心模块，管理 JSON 提取与加工
│       ├── starfield.js         # [NEW] 3D 星空引擎模块，封装 Three.js 及粒子系统
│       └── ui.js                # [NEW] 界面渲染与侧边栏、提示框状态控制器
├── about/
│   └── index.html               # [MODIFY] 引入 site-header 组件，清除冗余 DOM
├── resume/
│   └── index.html               # [MODIFY] 引入 site-header 组件，清除冗余 DOM
└── projects/
    ├── index.html               # [MODIFY] 引入 site-header 组件，清除冗余 DOM，使用 dataService
    └── template.html            # [MODIFY] 引入 site-header 组件，清除冗余 DOM，使用 dataService
```

---

## 验证与测试方案

### 自动与半自动测试 (Verification Plan)
1. **浏览器环境检查**：
   - 验证 Chrome、Firefox 和 Edge 上的控制台日志，确保没有 ES Modules 引用错误（`MIME Type` 或路径错误）。
   - 验证移动端响应式，确保在小屏幕下 3D 星空渲染帧率正常，相机没有产生超出裁剪平面的越界。
2. **多层级导航正确性测试**：
   - 依次访问 `index.html`、`about/index.html`、`resume/index.html` 以及 `projects/template.html?id=unity-game`，验证动态 Header 是否渲染成功，且点击各导航项均能正确跳转（无 404 或死链），同时 `.active` 状态类名绑定在当前页面导航上。
3. **数据层测试**：
   - 在控制台模拟调用 `dataService.getProjectById('tea-candy-app')`，验证返回结果与 `projects.json` 保持 100% 一致。
4. **Three.js 交互与性能检查**：
   - 检查星空背景中粒子是否变为精致的发光圆球。
   - 检查鼠标移动时星空整体的微弱视差漂移是否足够顺滑，有无掉帧卡顿。
   - 检查点击 Featured 项目星体时，相机是否触发缓动平滑推近（Focus），且侧边栏显示信息正确；关闭侧边栏时，相机是否缓动恢复原位（Reset）。
