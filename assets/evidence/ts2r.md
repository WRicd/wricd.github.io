# TS2R — 来源说明 / Source notes

整理 / Compiled: 2026-11-12

B0005 示例为第 168 个放电周期，图横轴分钟，报告时间区间为秒。未来风险实验使用三个电池、单固定种子、两方向与三时域；匹配消融报告支路六组 F1 差均负。展示报告的诊断段不是预测输入。 / B0005 example: discharge cycle 168. Plot in minutes; intervals in seconds. Three batteries, one seed, two directions and three horizons. Report-branch gains are negative in all six matched ablations. Display diagnosis is excluded from predictive inputs.

## 本地依据 / Local source references

- `TS2R/results/final_experiment_summary.md`
  SHA-256: `aa0ed492333029f92e418e03208b45a8b2308149cba6ab6b5a0edbd95fc087c4`
- `TS2R/results/reports/nasa_report.md`
  SHA-256: `2cdb2b6812dbb5ec43f07e0df4f82b15433a0e5288d353461162acbfd667e054`
- `TS2R/results/nasa_diagnosis.json`
  SHA-256: `0bd5d303fefaa14ffb3827b31dba889685f2a7c7dcd695b44f18dacbba778269`

## 匹配消融图 / Matched ablation figure

`scripts/prepare-ts2r-figure.py` 从当前审计 CSV 绘制六组对照，不重跑模型。 / Six settings plotted directly from the current audit CSVs; no model rerun.

- `TS2R/results/validation/matched_ablation_deltas.csv`
  SHA-256: `c57c6c601d0f0301a956a72a99d98ba2ccf0b21863a5b8a38b9ff45e07f0a037`
- `TS2R/results/adaptive_ablation.csv`
  SHA-256: `de3b341a4910a7154185c413fc7af3774956a28d18d1ffef44f24c83b0d23eec`

两种划分共涉及三块电池，六组设置不是六次独立重复；未进行显著性检验。 / Three batteries across two directions; six settings are not six independent replications. No significance test.
