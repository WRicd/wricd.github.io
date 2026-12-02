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

## 维护
- 修改简历或首屏后，重新导出 `assets/resume/*.pdf` 与 `assets/og/*.png`（本地 Edge 无头模式）。
- 页脚「最后更新」在 `js/components/site-header.js` 的 `LAST_UPDATED`。
