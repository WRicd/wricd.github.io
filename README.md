# wricd.github.io

Richard Wang 的个人作品集主页——静态站点，Three.js 星空交互，模块化数据驱动。

## 技术栈

| 层 | 技术 |
|---|---|
| 语言 | Vanilla JS (ES6 Modules) + HTML5 + CSS3 |
| 3D 渲染 | Three.js r150.1（CDN 引入） |
| 组件 | 原生 Custom Element (`<site-header>`) |
| 构建 | 无（纯静态，直出） |
| 部署 | GitHub Pages（`main` 分支根目录） |

外部依赖仅 Three.js 一个 CDN 脚本。

## 项目结构

```
├── index.html                     # 主页：Three.js 星空 + 精选/次级项目 + 侧边栏
├── css/style.css                  # 全局样式（暗色主题，CSS 自定义属性）
├── js/
│   ├── main.js                    # 主页入口：协调数据、星空、UI
│   ├── projects.json              # 项目数据源（8 个项目，唯一真实来源）
│   ├── project.json               # 遗留兼容文件，指向 projects.json
│   ├── core/
│   │   ├── dataService.js         # 数据获取层（带缓存），提供 getProjects / getFeaturedProjects 等
│   │   ├── starfield.js           # Three.js 星场：星系粒子、项目星点、相机控制
│   │   └── ui.js                  # UI 渲染：项目卡片、详情、侧边栏、悬浮提示
│   └── components/
│       └── site-header.js         # 自定义元素：四页共享导航栏，自动识别当前页面
├── projects/
│   ├── index.html                 # 项目列表页（网格布局，数据驱动）
│   └── template.html              # 项目详情页（?id= 查询参数）
├── about/index.html               # 关于页雏形
├── resume/index.html              # 简历占位页
└── assets/
    ├── images/                    # 8 张项目封面占位图
    ├── models/robot.gltf          # 占位 3D 模型
    ├── audio/                     # 预留
    ├── videos/                    # 预留
    └── textures/                  # 预留
```

## 项目数据字段

`js/projects.json` 每条包含：

| 字段 | 说明 |
|---|---|
| `id` | 唯一标识（用作 URL slug） |
| `name` | 项目名称 |
| `category` | 分类标签 |
| `short_desc` | 一句话简介 |
| `full_desc` | 详细描述 |
| `role` | 我的职责 |
| `results` | 关键成果 |
| `img` | 封面图路径 |
| `video` | 演示视频路径（可选） |
| `page` | 详情页 URL |
| `tags` | 技术标签数组 |
| `repo` / `demo` | GitHub 仓库 / 在线演示（可选） |
| `featured` | 是否精选（控制首页位置） |
| `detail` | 是否启用详情模板页 |
| `color` / `orbit` / `distance` / `height` | Three.js 星点参数 |
| `imageTheme` | 封面色调主题 |

## 架构要点

- **数据驱动**：`projects.json` 是唯一真实来源，三页各自 fetch 消费
- **3D 渐进增强**：`starfield.js` 为装饰层，Three.js 加载失败时自动降级（`body.three-unavailable`）
- **模块化解耦**：`dataService` / `starfield` / `ui` / `site-header` 各自独立
- **语义化 & 可访问性**：`<main>` / `<nav>` / `<aside>` 等结构标签，ARIA 属性，键盘支持
- **暗色主题**：纯 CSS 自定义属性 + 玻璃拟态效果

## 本地预览

```bash
# 任意静态文件服务器
npx serve .
# 或
python -m http.server 8080
# 或
npx http-server .
```
