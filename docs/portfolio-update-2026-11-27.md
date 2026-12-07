# 作品集优化 · 2026-11-27

面向：博士申请 · 算法岗 · 游戏岗。毕业时间 2027.06。

## 内容
- 首屏：名字 + 核心论点「让模型实验可以被阅读，也可以被检验」；技术标签精简为 Python / PyTorch / Unity·C# / Three.js。
- 首页按方向分组：研究与算法（AD-TabFusion 通栏、ShieldRL、TS2R）· 游戏与交互叙事（未达之书 通栏、Aftermath、DeedScape）· 工程与可视化（Dandelion、Vidi）。Aftermath 取消隐藏。
- 「现在探索」压到 3 条：安全强化学习 · 游戏 AI 与智能体 · 可信的模型评估。
- 卡片 `results` 改为先写成果，限定说明留在长案例「材料与范围」。未达之书按开发计划 0.20 更新进展。
- 简历（中英）：删除「专业技能」「学术成果」；新增 AD-TabFusion、TS2R、未达之书、Vidi（与 Dandelion 并列）；Dandelion 删除未经确认的性能表述；全站统一学校邮箱，网页不再公开手机号；提供 PDF 下载。
- 关于页（中英）：删除预印本，按三条主线重写。
- Aftermath：接入实机宣传视频（转码为 720p H.264 `+faststart`，原 73 MB 母带本地忽略保留）、片头封面与 4 张实机截图图集。
- 《未达之书》：同步至 0.21 原型进展，补充前端原型演示台、P-01 桌面实拍核对、P-03 移动端证据工作台、八桥六段矢量沿河图、终章朱印修复附单及 HCI 实验日志抽屉截图。

## 交互与性能
- 星点标签显示项目名；透明大命中球；hero「预览项目星」按钮作为键盘 / 触屏入口。
- 星空：宽屏右移避开标题；手机下移并降低不透明度；暂停或滚出首屏时停止渲染；手机 pixelRatio 1。
- 「暂停动画」滚出首屏后隐藏（手机端随 hero 滚动）。
- 案例目录桌面端吸顶 + 滚动高亮当前章节。
- Three.js 自托管；侧栏不再预加载大图；首个通栏封面 eager + fetchpriority=high。
- dandelion.png 1.9 MB → WebP 205 KB；Vidi 卡片 886 KB SVG → WebP 76 KB；删除 5 张未引用图片。

## SEO 与分享
- favicon / apple-touch-icon（由 logo 生成）；Open Graph / Twitter 卡片与中英分享图；绝对 canonical / hreflang；首页 JSON-LD Person；全站页脚。

## 日期依据（请确认）
- AD-TabFusion 2026.07–08：仓库提交记录。
- TS2R 2026.08–09：项目文件创建 / 修改时间。
- 未达之书 2026.10–至今：项目文件时间与开发计划（中期 2027.01）。

## 2026-12-07 简历同步更新
- 确认并确保全站无「专业技能」与「学生工作」板块（清理 `css/style.css` 中残留 `.skills-*` 样式）；移除根目录 `self_intro.txt`。
- 修复中英文简历页 PDF 下载链接，指向最新 `assets/resume/resume.pdf` 与 `assets/resume/resume_en.pdf`。
- 同步教育背景（人工智能 – 视觉传达设计双学士，GPA 4.4/5.0，Rank 4，CET-4 648 / CET-6 584，9 门核心课）、研究兴趣（可信机器学习、多模态可控生成、人机交互与信息可视化、实时图形与 3D 交互）与 3 项学术成果（ProgUDA、It Takes Two、Embodied Metaphor）。
- 按最新简历与源码核验汇总更新全部项目信息、长案例、流程图与证据说明：
  - **ShieldRL**：无概率最大不动点求解器、三处 −∞ 前置安全掩码、保真度阶梯审计（0.43% / 0.79% 误报安全率 100% 集中于障碍边界）及 4 类环境 89 项性质测试定量结果。
  - **UNDELIVERED**：同步 Interactive Editorial V2.0 原型截图，补充原生 WebGL2 三维水墨与动态河面破墨倒影引擎（`UND3`）、证据 ID 白名单 LLM 异步接力护栏及 2×2（26 项指标）效应量统计管线。
  - **AD-TabFusion**：统一受试者级时间隔离口径（1,215 / 260 / 262 人，893 对转移记录），更新 `ad-timeline.svg`，补齐 ROC-AUC 0.958、等渗校准（ECE 0.047→0.039）、冻结阈值 τ = 0.7431（81.1% 覆盖率下 Macro F1 0.926）及 CUDA XGBoost / PyTorch FT-Transformer 扩展。
  - **TS2R**：分层呈现去诊断单分支在 5/6 跨电芯配置优于数值基线（100 次置换检验 AUROC *p* = 0.010）与自适应门控融合的小样本跨电芯阈值校准边界。
  - **DeedScape**：补齐 533 份 MAT 无损溯源、`InstancedMesh` + 自定义 GLSL 单 Draw Call 重构（桌面 18 Draw Calls/帧、移动端休眠 0 绘制）、首屏入口压至 3.8%、Okabe–Ito 调色板与 66 项自动检查。
  - **Aftermath**：全站统一修正为 Unity **3D 场景**动作解谜科普游戏、**主开发者**，补齐 4 个核心关卡、多开关反重力/非线性磁力场/质量天平/量子幽灵 FSM、防重多节点存档、3D-to-2D 边缘引导器（z < 0 镜像修正）与 3D 噪声流光 Shader。
  - **Academic Dandelion & Vidi**：保留于首页「工程与可视化」与项目列表，同步 3,545 学者 `igraph` 虚拟边布局与 Rust 零依赖 SHA-256 + Gosper/Morton 分形空间曲线细节。

## 维护
- 修改简历或首屏后，重新导出 `assets/resume/*.pdf` 与 `assets/og/*.png`（本地 Edge 无头模式）。
- 页脚「最后更新」在 `js/components/site-header.js` 的 `LAST_UPDATED`。
