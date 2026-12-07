# ShieldRL — 来源说明 / Source notes

整理 / Compiled: 2026-12-07

统一完全可观测安全博弈（AAAI-18）与 POMDP 信念支持图合成（AAAI-23）为纯 Python/NumPy 无概率最大不动点求解器（附闭包断言），三处前置注入 −∞ 安全掩码并实现双更新信用分配。以精确盾牌为真值开展穷举与在策略审计：9×9 / 15×9 网格神经监督器误报安全率 0.43% / 0.79% 且 100% 集中于障碍边界；跨 4 类环境通过 89 项性质测试，水箱违规率 79.7%–92.1%→0.0%、简化驾驶碰撞率 81.1%→3.1%、POMDP（8 种子×500 幕）常开屏蔽 0 碰撞。精确盾牌保证严格依赖所给转移支持模型与信念跟踪假设。 / Unified probability-free greatest fixed-point shield solver for fully observable games and POMDP belief supports with proactive −∞ masking and dual-update credit assignment. Neural false-safe rates: 0.43% / 0.79% (100% at obstacle boundaries); 89 property tests across 4 environments; water-tank 0.0% violations, driving 81.1%→3.1% crashes, POMDP 0 collisions (8 seeds × 500 episodes). Formal guarantees hold within the supplied transition-support model.

## 本地依据 / Local source references

- `ShieldRL/PROJECT_REPORT.md`
  SHA-256: `10007b31c5fcdb337c5b0f4f07031a1876ef04ba4a10c9268b9a89a130986e63`
- `ShieldRL/analysis/r1_fidelity_analysis.py`
  SHA-256: `2e68ec21c5291b207a2e8f933230e58ddb2d54d93475a480fd349a7ff4bb27cd`

本页为作品集材料说明，不发布原始参与者数据。 / Portfolio source notes; no raw participant-level data is included.
