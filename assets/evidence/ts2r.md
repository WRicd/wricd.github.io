# TS2R — 来源说明 / Source notes

整理 / Compiled: 2026-12-07

50 点滑窗形态映射将 NASA 锂电多通道老化数据（B0005/B0006/B0007，504 放电周期）转为可回溯双语报告，预测输入剥离诊断结论、容量与 SOH（63 维跨电芯因果协议 + 机读泄漏审计）。对比 6 类融合架构与时域感知自适应语义门控 g_k = σ(W[z_n, z_r, e_k]) 及 5 组同规格消融：去诊断单分支（report_only）在 5/6 跨电芯×时域配置上 F1 优于纯数值基线，100 次置换检验全部 6 组 AUROC 显著（p = 0.010，0.822–0.926）；匹配消融同时量化了小样本跨电芯分布偏移下复杂融合网络的固定阈值校准边界。 / 50-point sliding-window mapper on 504 NASA battery cycles with diagnostic conclusions stripped from 63-dim cross-cell causal inputs. Across 6 architectures and Horizon-Aware Adaptive Semantic Gating, conclusion-free report_only beats numeric_only in F1 on 5/6 settings (100-permutation AUROC p = 0.010, 0.822–0.926 across all 6), while matched ablations quantify cross-cell fixed-threshold calibration boundaries for multi-branch fusion.

## 本地依据 / Local source references

- `TS2R/results/final_experiment_summary.md`
  SHA-256: `aa0ed492333029f92e418e03208b45a8b2308149cba6ab6b5a0edbd95fc087c4`
- `TS2R/results/reports/nasa_report.md`
  SHA-256: `2cdb2b6812dbb5ec43f07e0df4f82b15433a0e5288d353461162acbfd667e054`
- `TS2R/results/validation/matched_ablation_deltas.csv`
  SHA-256: `c57c6c601d0f0301a956a72a99d98ba2ccf0b21863a5b8a38b9ff45e07f0a037`
- `TS2R/results/adaptive_ablation.csv`
  SHA-256: `de3b341a4910a7154185c413fc7af3774956a28d18d1ffef44f24c83b0d23eec`
