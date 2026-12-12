# TS2R — 来源说明 / Source notes

整理 / Compiled 2026-12-12

三块 NASA 电池（B0005、B0006、B0007）共 504 个放电周期。用前两块训练、第三块测试，再对调。每个方向预测未来 1、5、10 个周期内的风险。预测输入剔除诊断结论、容量和 SOH。

- 单独训练。仅用报告的模型在 5/6 组配置中 F1 高于纯数值模型。报告中包含局部统计量和时间位置，不能把差异单独归因于语言表达。
- 匹配消融。完整自适应门控模型与移除报告分支版本相比，0/6 组 F1 提高，六组均下降 2.37 至 13.50 个百分点。

本次只使用一个随机种子（20260811）。周期相关，预测区间重叠，未做显著性检验。历史置换实验属于另一套评估方案，见审计报告第 11 节，未纳入以上结果。

The 504 discharge cycles come from NASA cells B0005, B0006 and B0007. The first split trains on the first two cells and tests on the third. The reverse split swaps these groups. Forecasts cover the next 1, 5 or 10 cycles. Inputs exclude diagnoses, capacity and state of health.

- Separately trained models. Report-only F1 exceeded numeric-only F1 in 5/6 settings. Reports include window statistics and timing, so this comparison does not isolate the effect of language.
- Matched ablation. Adding the report branch improved F1 in 0/6 settings. F1 fell by 2.37 to 13.50 percentage points across the six comparisons.

One seed (20260811), correlated cycles and overlapping forecast windows limit interpretation. No significance test was performed. Section 11 of the audit excludes historical permutation experiments conducted under a different protocol.

## 本地依据 / Local source references

- `TS2R/results/final_experiment_summary.md`
  SHA-256: `aa0ed492333029f92e418e03208b45a8b2308149cba6ab6b5a0edbd95fc087c4`
- `TS2R/results/reports/nasa_report.md`
  SHA-256: `2cdb2b6812dbb5ec43f07e0df4f82b15433a0e5288d353461162acbfd667e054`
- `TS2R/results/validation/matched_ablation_deltas.csv`
  SHA-256: `c57c6c601d0f0301a956a72a99d98ba2ccf0b21863a5b8a38b9ff45e07f0a037`
- `TS2R/results/adaptive_results.csv`
  SHA-256: `f4184e153dbb5825af2623ef3d7282cc908f4d43658d0854a229681d3c18463d`
- `TS2R/results/adaptive_ablation.csv`
  SHA-256: `de3b341a4910a7154185c413fc7af3774956a28d18d1ffef44f24c83b0d23eec`
