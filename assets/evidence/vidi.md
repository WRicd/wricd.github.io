# Vidi — 来源说明 / Source notes

整理 / Compiled 2026-12-12

本页的三枚徽章来自三条合成训练记录，均为标准款。用同一时间戳（1794441600000）、色调（classic）和装饰（court），调用 Rust 的 `generate_badge` 离线导出 SVG。三组记录同时改变多项数据。

The three examples are standard badges from three synthetic sessions. Each SVG was exported offline via Rust’s `generate_badge` with timestamp 1794441600000, tone `classic` and element `court`. Multiple training metrics vary together.

| 时长 / min | 拍数 / shots | 平均球速 / km/h | 平均轨迹顶点高度 / m | 峰值心率 / bpm | 轨道环 / orbits |
| --- | --- | --- | --- | --- | --- |
| 30 | 400 | 45 | 1.5 | 120 | 1 |
| 60 | 1200 | 65 | 1.8 | 155 | 1 |
| 90 | 1800 | 95 | 2.2 | 175 | 2 |

三个生成入口都调用 `generate_parametric_3d_badge`。SHA-256 种子控制可复现的变化。球面 S 形丝带经过投影与深度排序，以 7,800 个面片为压缩目标。拍数超过 1,200 时轨道环从一条增为两条。应用同时生成标准、炫彩和黑曜三种候选，用户选择一枚保存到本地。

All three entry points call `generate_parametric_3d_badge`. A SHA-256 seed makes variation repeatable. The generator projects S-shaped ribbons on a sphere, sorts by depth and targets a budget of 7,800 panels. A second orbital ring appears above 1,200 shots. The app presents standard, iridescent and obsidian candidates together and saves the selected one locally.

## 本地依据 / Local source references

- `Archive/Vidi/src-tauri/src/badge.rs`
  SHA-256: `1650d6665482e2b6df8e3ffa1977c8a697f43dfb2e3625971f513ecfcfa90c64`
- `Archive/Vidi/src/main.tsx`
  SHA-256: `fd98b5e92f3f4e16d450232c7887877ac875a273098e44fa3c77e8cafd76c844`

本页为作品集材料说明，不发布原始参与者数据。 / Portfolio source notes; no raw participant-level data is included.
