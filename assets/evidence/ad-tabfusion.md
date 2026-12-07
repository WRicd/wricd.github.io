# AD-TabFusion — 来源说明 / Source notes

整理 / Compiled: 2026-12-07

TADPOLE/ADNI 受试者按首次有效访视日期执行 70/15/15 受试者级时间隔离：训练 1,215 人、验证 260 人、锁定测试 262 人（其中 232 位可配对受试者构成 893 对随访转移记录）。模型、等渗回归校准器与选择性拒识阈值（τ = 0.7431）均在验证集冻结。锁定测试 Macro F1 0.881、ROC-AUC OvR 0.958（同验证集转移消融增益 +0.175 F1）；24 / 36 月 MCI 转化 ROC-AUC 0.797 / 0.804；等渗校准 Log Loss 0.373→0.352、ECE 0.047→0.039；81.1% 覆盖率（724 对）下保留子集 Macro F1 0.926。扩展包含 CUDA XGBoost、PyTorch MLP/FT-Transformer 与只读审计看板；D4 标为事后探索性回放。 / Subject-isolated temporal split on TADPOLE/ADNI (Train 1,215 / Val 260 / Locked Test 262 subjects, 893 follow-up pairs across 232 paired subjects). Model, isotonic calibrator and selective threshold (τ = 0.7431) frozen on validation. Locked-test Macro F1 0.881, ROC-AUC OvR 0.958; selective Macro F1 0.926 at 81.1% coverage. D4 is post-hoc replay. Aggregate research metrics only.

## 本地依据 / Local source references

- `AD-TabFusion/outputs/reports/phase_d_final_report.md`
  SHA-256: `f9e2570656c223a88741b85e5e6f7cb397f2fde40c09a537074944b90125b468`
- `AD-TabFusion/outputs/phase_d/temporal_validation/transition_model_results.csv`
  SHA-256: `73c8675e77d8ec2ea1230eb4fd8b8603466469f046627a607cd738e0dbc2264d`
- `AD-TabFusion/outputs/phase_d/uncertainty/selective_prediction.csv`
  SHA-256: `8899be38f3f70cb757a09b7ed943bdae8622d994fe01a3966e20e1ae0b5e860a`
- `AD-TabFusion/src/phase_d/temporal_split.py`
  SHA-256: `134e985c421fc1af95298e76b0712b423744fb5a2d445e00bd7a8e2aa5474581`

本页为作品集材料说明，不发布原始参与者数据。 / Portfolio source notes; no raw participant-level data is included.
