# wricd.github.io

Richard Wang 的个人作品集主页——静态站点，Three.js 星空交互，模块化数据驱动。
视觉遵循 `DESIGN/DESIGN.md`（"prismatic light through obsidian"）：骨白文字 + 黑曜石画布的单色系统，
无渐变、无阴影、无填充按钮；星空是全站唯一的色彩来源（棱镜红 / 青 / 绿）。

## 技术栈

| 层 | 技术 |
|---|---|
| 语言 | Vanilla JS (ES6 Modules) + HTML5 + CSS3 |
| 3D 渲染 | Three.js r150.1（自托管于 `vendor/three.min.js`） |
| 组件 | 原生 Custom Element (`<site-header>`) |
| 构建 | 无（纯静态，直出） |
| 部署 | GitHub Pages（`main` 分支根目录） |

无外部 CDN 依赖：Three.js 随站点自托管（`vendor/`，MIT 许可见 `vendor/three.LICENSE`）。

## 项目结构

```
├── index.html                     # 中文主页：Three.js 星空 + 精选项目 + 侧边栏
├── 404.html                       # GitHub Pages 404 页（双语）
├── robots.txt / sitemap.xml       # 搜索收录（暂用 wricd.github.io，换域名时同步更新）
├── DESIGN/
│   └── DESIGN.md                  # 唯一样式规范：色彩、字阶、间距、组件、Do/Don't
├── css/style.css                  # 全局样式（实现 DESIGN.md，含无障碍适配与打印样式）
├── js/
│   ├── main.js                    # 主页入口：协调数据、星空、UI
│   ├── project-detail.js          # 中英文详情入口：处理无效 ID 和加载失败
│   ├── projects.json              # 项目索引、首页顺序与摘要（含 en 局部化字段）
│   ├── case-studies.js            # 七个项目的中英文长案例、图注与来源说明
│   ├── case-renderer.js           # 长案例目录、章节、图表与来源链接
│   ├── case-widgets.js            # 来信、盾牌、信号区间与徽章样例交互
│   ├── core/
│   │   ├── dataService.js         # 数据获取层（带缓存）+ toRootPath 深度感知路径解析
│   │   ├── starfield.js           # Three.js 星场：骨白星群 + 棱镜 RGB 点缀，支持 prefers-reduced-motion
│   │   └── ui.js                  # UI 渲染：卡片、详情、侧边栏、悬浮提示（中英文自适应）
│   └── components/
│       └── site-header.js         # 自定义元素：共享导航栏 + 中英文切换（详情页保留 ?id）+ 共享页脚 <site-footer>
├── projects/
│   ├── index.html                 # 项目列表页（数据驱动）
│   └── template.html              # 项目详情页（?id= 查询参数）
├── about/index.html               # 关于页
├── resume/index.html              # 简历页
├── en/                            # 英文站（home / projects / about / resume + 详情模板）
├── css/cases.css                  # 首页精选布局、长案例与交互样例样式
├── scripts/                      # 预览、数据检查、站点地图与素材准备
├── vendor/three.min.js            # 自托管 Three.js r150.1
```

## 设计系统要点（DESIGN/DESIGN.md）

- **色彩**：`#fffdf9` 骨白（正文）/ `#101010` 黑曜石（画布）/ `#6f879c` 雾蓝（次级文字，仅用于黑曜石底）/ `#403f3f` 灰烬（发丝线边框）
- **棱镜三色** `#ff2a2a` `#2a7fff` `#2aff2a` 只存在于星空艺术层，绝不进入 UI
- **层级靠字号不靠字重**：全站 weight 400，标题以尺度取胜
- **圆角**：按钮/导航 5px · 卡片 15px · 标签 9999px
- **动效**：`cubic-bezier(0.52, 0.01, 0, 1)`，0.5s，只做 transform / color
- **刻意偏离规范之处**（以观看体验优先）：雾蓝只用于对比度 ≥4.5:1 的黑曜石底；字号用 rem 以尊重浏览器缩放；CJK 行高略松于 1.01；支持 `prefers-reduced-motion` 与打印（简历页）

## 项目数据字段

`js/projects.json` 每条包含：

| 字段 | 说明 |
|---|---|
| `id` | 唯一标识（用作 URL slug） |
| `name` / `category` / `short_desc` / `full_desc` | 中文文案 |
| `en` | 英文局部化字段（name / category / short_desc / role / full_desc / results / tags），`/en/` 页面自动采用 |
| `role` / `results` | 我的职责 / 关键成果 |
| `img` / `video` | 封面图 / 演示视频路径（根相对，运行时按页面深度解析） |
| `gallery` | 可选成果图数组：`src`、`width`、`height`、`caption`、`source`、`en.caption`；与封面相同的图片只显示一次，图片可点开原图 |
| `gallery_title` / `gallery_note` | 可选图集标题与实验说明，可通过 `en` 提供英文文案 |
| `page` | 详情页 URL |
| `tags` | 技术标签数组 |
| `repo` / `demo` | 具体源码仓库 / 在线演示（可选）；未知仓库留空，不填写个人主页；demo 会显示在卡片、详情和星点侧栏 |
| `group` | 首页分组：`research`（研究与算法）/ `play`（游戏与交互叙事）/ `build`（工程与可视化） |
| `star` | 是否在首页星空中显示为项目星（并出现在 hero 的“预览项目星”按钮中） |
| `lead` / `secondary_img` | 分组内通栏首项（首个 lead 封面优先加载） / 可选原型叠图 |
| `case_study` | 对应 `case-studies.js` 中的长案例 |
| `entry_hash` / `cta` | 卡片直接进入的章节锚点 / 入口文案（`cta` 支持 `en`） |
| `demo_label` | 外部作品入口文案，支持 `en` |
| `placeholder` | `true` 表示保留空位，只需 `id`、`group`、`detail: false`；仅显示“待补充”，不生成星点、详情链接或站点地图条目 |
| `color` / `orbit` / `distance` / `height` | `star` 项目的 Three.js 星点参数（color 限棱镜三色或骨白） |

## 架构要点

- **数据驱动**：`projects.json` 管理项目索引与摘要，`case-studies.js` 管理长案例；两者通过稳定 ID 关联。`ui.js` 和案例渲染器按路径选用中英文
- **空状态**：无次级作品时隐藏“其他作品”；缺失或无效项目 ID 显示“项目不存在”，不回退到其他项目；加载失败单独提示
- **媒体与可读性**：详情图片保持原始比例；列表封面完整适配；灰蓝卡片上的次级文字使用骨白色，打印时跟随打印文字颜色
- **素材溯源**：既有素材记录见 `assets/images/project-media/SOURCES.md`；新案例的文件来源与 SHA-256 见 `assets/images/cases/manifest.json`，文档依据见 `assets/evidence/`。文案区分训练/验证/测试指标以及不同实验轮次
- **搜索抓取**：允许抓取有效项目详情，运行时更新项目描述、canonical 和双语链接；无效详情设置 `noindex`。静态托管的无效查询仍返回 HTTP 200
- **路径解析**：`toRootPath` 按 URL 深度生成 `../` 前缀，中英文任意层级页面共用同一份数据与渲染代码
- **3D 渐进增强**：`starfield.js` 为装饰层，Three.js 加载失败时自动降级（`body.three-unavailable`）；暂停且相机静止、或首屏滚出视口时停止渲染循环；hero 中的项目星按钮是键盘 / 触屏的替代入口
- **模块化解耦**：`dataService` / `starfield` / `ui` / `site-header` 各自独立
- **语义化 & 可访问性**：结构化标签 + ARIA、键盘支持、`:focus-visible`、`prefers-reduced-motion`、AA 对比度

## 本地预览

```bash
# 无需安装依赖，访问 http://127.0.0.1:8765/
node scripts/preview.mjs

# 检查项目、双语案例、章节入口、本地素材与站点地图
node scripts/check-portfolio.mjs
```

添加、移除项目或修改详情路径后，重新生成站点地图（不需要安装依赖）：

```bash
node scripts/generate-sitemap.mjs
```

默认域名为 `https://wricd.github.io/`。换域名时可传入新站点根地址，并同步修改 `robots.txt` 的 Sitemap 地址。

## 案例素材

运行站点只需仓库内的静态文件。重新导出素材时，脚本先检查同级项目目录，再检查同级的 `Archive/<项目名>`。同一项目在一次导出中使用同一个包含所需文件的目录。若两处都缺文件，脚本会列出缺失路径。

- `python scripts/prepare-case-media.py` 复制 11 张原始图，并调用 Vidi 的 Rust 生成器导出 3 枚标准款 SVG 徽章。需要 Python 3.10+、Node.js、Rust 和 `wasm32-wasip1` 目标。网页切换的是三条示例记录。
- `python scripts/prepare-ts2r-figure.py` 需要 Matplotlib。脚本核对同一轮审计 CSV 的分组、样本数和随机种子，生成单独训练和匹配消融两张图。
- 两条命令各自更新 `assets/images/cases/manifest.json` 中对应的来源路径和 SHA-256，保留其他条目。另行制作的 WebP 封面和截图随仓库保存。Dandelion 原始名录和图谱留在本地，网站仅展示匿名渲染图与统计数字。

网页简历与下载版 PDF（`assets/resume/`）分别维护，更新时需核对中英文内容。分享图位于 `assets/og/`。
