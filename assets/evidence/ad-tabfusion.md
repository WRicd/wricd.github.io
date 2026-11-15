# AD-TabFusion — 来源说明 / Source notes

整理 / Compiled: 2026-11-12

梯度提升冻结基线；D1/D2 按受试者首次有效日期作 70/15/15 时间划分。测试 232 位受试者、893 对记录，Macro F1 0.8813447344。验证集冻结阈值保留 724 对，覆盖 0.81075027996，F1 0.92559594645。D4 为探索性事后回放。 / Frozen gradient-boosting baseline; subject-isolated temporal test. The selective score is for retained pairs only. D4 is post-hoc replay, not independent confirmation. Aggregate research results, not clinical guidance.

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
