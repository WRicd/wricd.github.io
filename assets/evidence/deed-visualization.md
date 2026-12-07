# DeedScape — 来源说明 / Source notes

整理 / Compiled: 2026-12-07

面向 464 份源梦境报告（454 种去重文本、68 个源编号）与 533 份原始 MAT 脑电文件的无损溯源管线，透明呈现 405 条唯一推断匹配、39 条歧义与 20 条未匹配边界。采用 InstancedMesh + 自定义 GLSL 着色器与单一 LineSegments 重构三维星系，桌面全场景稳定每帧 18 次绘制调用、移动端全屏阅读自动休眠（0 绘制）；无框架首屏渐进按需加载将首屏入口脚本压至初版内存的 3.8%（599.83 kB → 23.78 kB，含静态依赖图审计与 SHA-256 校验），集成 Okabe–Ito 色弱安全调色板与显式关系阅读路径，通过 66 项自动化检查。 / Lossless provenance across 464 dream reports and 533 MAT EEG files (405 unique inferred matches, 39 ambiguous, 20 unmatched). InstancedMesh + custom GLSL + single LineSegments at 18 draw calls/frame on desktop (0-draw mobile sleep); progressive entry cut to 3.8% (599.83 kB → 23.78 kB); Okabe–Ito palette; 66 automated checks passed.

## 本地依据 / Local source references

- `DeedScape/docs/DATA_PROVENANCE.md`
  SHA-256: `53cd0ea1336b3c13693107060c6adcbc90a3ab5074f8b1803d869b98ff90212a`
- `DeedScape/docs/DEVELOPMENT_STATUS.md`
  SHA-256: `11172302f0d36e4e00c9cc62a7d2a91a7a1675654dbbc256fcddfc8fc30156d9`
- `DeedScape/ending-journey.js`
  SHA-256: `515b842560f6c02946436ef754893447805940fe1adc6fce3bd2c88990b65a66`

本页为作品集材料说明，不发布原始参与者数据。 / Portfolio source notes; no raw participant-level data is included.
