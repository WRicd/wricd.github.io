// Technical reports structured around Problem -> Approach -> Results -> Limitations.
// Every metric, file digest, and boundary statement maps directly to verified workspace artifacts.
const B = (zh, en) => ({ zh, en });
const image = (file, zh, en) => ({ src: `assets/images/cases/${file}`, caption: B(zh, en) });
const section = (id, title, body, extra = {}) => ({ id, title: B(...title), body: body.map(([zh, en]) => B(zh, en)), ...extra });

export const caseStudies = {
  'shield-rl': {
    cover: B('静态网格机制示意：前置安全掩码在动作执行前的介入位置。', 'Mechanism diagram: where proactive safety masking intervenes prior to action execution.'),
    sections: [
      section('problem', ['1. 问题定义与研究动机', '1. Problem & Motivation'], [
        ['深度强化学习在安全关键控制任务中常通过学习式神经监督器（Neural Safety Monitor）过滤危险动作。然而平均分类准确率无法提供不变式级别的安全边界：当奖励梯度持续把策略推向高回报的障碍物边缘时，极低比例的误报安全（False-Safe）仍会被高频触发并导致违规。', 'Deep RL policies in safety-critical control often rely on learned neural monitors to filter unsafe actions. Yet high average accuracy does not guarantee forward invariance: when reward optimization drives the policy along obstacle boundaries, even sub-percent false-safe errors are visited repeatedly and cause violations.']
      ]),
      section('approach', ['2. 方法设计与核心决策', '2. Approach & Key Design Decisions'], [
        ['统一无概率最大不动点求解器：将完全可观测安全博弈（AAAI-18）与部分可观测 POMDP 信念支持图可达-规避合成（AAAI-23）统一归约为纯 Python/NumPy 函数式最大不动点（Greatest Fixed-Point）算子，仅依赖转移支持集在秒级完成合成并附带不动点闭包断言，免除外部模型检验器依赖。', 'Unified probability-free greatest fixed-point synthesis: Reduced both fully observable safety games (AAAI-18) and POMDP belief-support reach-avoid synthesis (AAAI-23) to a pure Python/NumPy greatest fixed-point operator over transition supports, completing synthesis in seconds with fixed-point closure assertions and zero external model-checker dependencies.'],
        ['三处前置 −∞ 掩码与双更新信用分配：在候选动作集、Logit/Q 值 argmax 选择与 ε-探索采样三处同步注入 −∞ 安全掩码，并分离干预信用分配——干预惩罚仅更新原不安全提议动作，被替代执行的安全动作保留真实环境回报，避免策略价值函数扭曲。下方交互沙盒对比了三种安全层在障碍边界格的决策差异。', 'Tri-stage proactive −∞ masking and dual-update credit assignment: Injected −∞ action masks across candidate sets, logit/Q-value argmax, and ε-exploration while applying intervention penalties strictly to the unsafe proposed action rather than corrupting the executed safe fallback. Compare the three modes at an obstacle boundary state below.']
      ], { widget: 'shield' }),
      section('results', ['3. 保真度阶梯审计与多环境实验结果', '3. Fidelity-Ladder Audit & Multi-Environment Results'], [
        ['以精确不动点盾牌为真值开展全状态-动作对穷举静态审计与在策略访问加权动态审计：在 9×9（1,400 对）与 15×9（29,568 对）网格中，神经监督器误报安全率虽低至 0.43% 与 0.79%，但全部误报安全状态 100% 集中于障碍物邻接边界。', 'Exhaustive static and on-policy visitation-weighted audits against exact shields show that neural monitors achieve low false-safe rates—0.43% in 9×9 (1,400 pairs) and 0.79% in 15×9 (29,568 pairs)—yet 100% of false-safe states sit directly on obstacle-adjacent boundaries.'],
        ['跨 4 类环境通过 89 项不变式与性质测试：水箱控制违规率由无盾基线的 79.7%–92.1% 降至 0.0%（神经监督器在 1,188 对状态-动作上零误差模仿精确盾牌）；POMDP 网格（8 种子 × 500 幕）常开信念支持盾牌实现 0 碰撞（无盾基线 1,325 次，平滑退出 67 次优于骤停 204 次）；连续简化驾驶前瞻屏蔽将碰撞率由 81.1% 压降至 3.1%（回报由 37.5 升至 118.1）。', 'Verified by 89 property tests across 4 environments: water-tank violations drop from 79.7%–92.1% to 0.0% (with exact neural imitation across all 1,188 pairs); POMDP belief-support shielding reaches 0 collisions across 8 seeds × 500 episodes (vs. 1,325 unshielded; smooth switch-off 67 vs. abrupt 204); continuous simplified driving lookahead shielding reduces crashes from 81.1% to 3.1% (lifting return from 37.5 to 118.1).']
      ], {
        metrics: B([['0.43% / 0.79%', '网格神经误报安全率'], ['100%', '误报集中于障碍边界'], ['0.0%', '水箱违规率（基线 79.7–92.1%）'], ['89', 'pytest 性质测试通过']], [['0.43% / 0.79%', 'Grid neural false-safe rate'], ['100%', 'False-safes at boundaries'], ['0.0%', 'Water-tank violations'], ['89', 'Property tests passed']]),
        images: [
          image('shield-fidelity.png', 'R1 保真度阶梯审计：访问加权误报安全质量与每万步违规次数的单调关系。', 'R1 fidelity audit: visitation-weighted false-safe mass versus violations per 10,000 steps.'),
          image('shield-driving-crashes.webp', '连续简化自动驾驶跨种子对比（均值 ± 95% CI）：碰撞率由 81.1% 降至 3.1%。', 'Simplified continuous driving across seeds (mean ± 95% CI): crashes drop from 81.1% to 3.1%.')
        ]
      }),
      section('limitations', ['4. 工程与方法边界', '4. Engineering & Methodological Boundaries'], [
        ['零违规保证建立在已知环境转移范围与精确信念更新的前提之上，且离散状态不动点迭代受状态空间规模限制；在连续简化驾驶中，由于前瞻屏蔽采用有限步近似运动学模型，仍存在 3.1% 的残余碰撞。下一步拟结合连续状态空间可达集过近似以减小模型近似误差。', 'Zero-violation guarantees rely on a known transition-support model and accurate belief updates, while tabular fixed-point iteration is bounded by discrete state-space size; in continuous driving, finite-step kinematic approximation leaves 3.1% residual crashes, motivating continuous reachability over-approximation next.']
      ])
    ],
    sources: B(['核心代码与测试：shield_synthesis/（统一最大不动点求解器）、analysis/r1_fidelity_analysis.py 及 89 项 pytest 性质测试套件。'], ['Implementation & audit: shield_synthesis/ (greatest fixed-point solver), analysis/r1_fidelity_analysis.py, and 89-test pytest property suite.'])
  },

  'ad-tabfusion': {
    cover: B('TADPOLE/ADNI 受试者级时间切分（1,215 / 260 / 262 人）与验证集冻结评估流程。', 'Subject-level temporal split (1,215 / 260 / 262 subjects) and validation-frozen evaluation pipeline on TADPOLE/ADNI.'),
    sections: [
      section('problem', ['1. 问题定义与防泄漏准则', '1. Problem & Leakage-Prevention Protocol'], [
        ['纵向阿尔茨海默病（TADPOLE / ADNI）临床表包含同一受试者的多次随访。若按单次访视随机划分或先在全表调参，受试者个体基线与未来轨迹会跨集合泄漏；同时临床辅助决策需要校准后的可靠概率以拒绝高不确定性预测。', 'Longitudinal Alzheimer’s tables (TADPOLE/ADNI) contain repeated visits per patient. Random visit-level splits or post-hoc threshold tuning leak patient trajectories across splits, while clinical decision support requires calibrated probabilities capable of abstaining on uncertain cases.']
      ]),
      section('approach', ['2. 方法设计与验证冻结决策', '2. Approach & Validation-Frozen Design'], [
        ['受试者级时间隔离切分：按每位受试者首次有效就诊日期排序切分为训练集 1,215 人（70%）、验证集 260 人（15%）与锁定时间测试集 262 人（15%，其中 232 位可配对受试者构成 893 对纵向随访转移），确保同一受试者绝不跨集合且未来随访绝不进入特征。', 'Subject-isolated chronological split: Ordered subjects by first eligible visit into Train 1,215 (70%), Validation 260 (15%), and Locked Temporal Test 262 subjects (15%, comprising 893 longitudinal transition pairs across 232 paired subjects), preventing subject overlap and future-visit feature leakage.'],
        ['转移感知建模与单次锁定评估：显式联合当前基线诊断状态与 6–60 个月连续预测时间跨度；模型族选择、等渗回归校准器（Isotonic Regression）及选择性拒识置信度阈值（τ = 0.7431）全部在验证集确定并冻结后，对锁定测试集仅执行一次评估，同时扩展了 CUDA XGBoost、PyTorch MLP / FT-Transformer 与只读审计看板。', 'Transition-aware modeling & frozen calibration: Jointly modeled baseline diagnosis and 6–60 month continuous forecast horizons; froze model selection, isotonic calibrator, and selective abstention threshold (τ = 0.7431) on validation before a single locked-test run, alongside CUDA XGBoost, PyTorch MLP/FT-Transformer, and a read-only audit dashboard.']
      ]),
      section('results', ['3. 实验结果与消融分析', '3. Experimental Results & Ablations'], [
        ['转移输入验证消融与锁定测试表现：在验证集上，Macro F1 由纯静态特征的 0.645 升至加入基线诊断的 0.810，叠加预测时间跨度后达 0.820（合计 +0.175 F1，与锁定测试严格分开汇报）。在一次性锁定时间测试集上取得 Macro F1 0.881、ROC-AUC OvR 0.958；24 个月（n = 53）与 36 个月（n = 44）MCI-to-AD 转化预测 ROC-AUC 分别达 0.797 与 0.804。', 'Validation ablations & locked-test scores: On validation, Macro F1 rose from 0.645 (static features) to 0.810 (+ baseline diagnosis) and 0.820 (+ forecast horizon, +0.175 F1 total, reported separately from test). One-shot locked testing achieved Macro F1 0.881 and ROC-AUC OvR 0.958, with 24-month (n = 53) and 36-month (n = 44) MCI-to-AD conversion ROC-AUC of 0.797 and 0.804.'],
        ['概率校准与选择性拒识：等渗校准将锁定测试集 Log Loss 由 0.373 降至 0.352、期望校准误差（ECE）由 0.047 降至 0.039；应用验证集冻结阈值 τ = 0.7431 后，在保留 81.1% 测试对（724 / 893）的同时将保留子集 Macro F1 提升至 0.926（错误率降至 7.3%）。', 'Calibration & selective abstention: Isotonic calibration reduced locked-test Log Loss from 0.373 to 0.352 and ECE from 0.047 to 0.039. Applying frozen τ = 0.7431 retained 81.1% of test pairs (724 / 893) and raised retained Macro F1 to 0.926 (7.3% error rate).']
      ], {
        metrics: B([['0.881', '锁定测试 Macro F1'], ['0.958', '锁定测试 ROC-AUC OvR'], ['0.039', '校准后 ECE（原 0.047）'], ['0.926 @ 81.1%', '选择性拒识 Macro F1']], [['0.881', 'Locked-test Macro F1'], ['0.958', 'Locked-test ROC-AUC OvR'], ['0.039', 'Calibrated ECE (from 0.047)'], ['0.926 @ 81.1%', 'Selective Macro F1']]),
        images: [
          image('ad-ablation.png', '验证集转移输入消融（+0.175 Macro F1）。', 'Validation transition-input ablation (+0.175 Macro F1).'),
          image('ad-horizons.png', '锁定时间测试：6–60 个月预测跨度下的转化表现与样本规模。', 'Locked temporal test: conversion metrics alongside sample size across 6–60 month horizons.'),
          image('ad-coverage.png', '锁定时间测试风险—覆盖率曲线（冻结阈值 τ = 0.7431）。', 'Locked-test risk–coverage curve under validation-frozen threshold τ = 0.7431.')
        ]
      }),
      section('limitations', ['4. 工程与方法边界', '4. Engineering & Methodological Boundaries'], [
        ['当前评估基于 ADNI 单一队列内的受试者时间隔离切分，尚未在独立外部医疗机构数据上开展跨中心验证；此外 48 个月远期 MCI 转化窗口满足随访时长要求的样本量较少（n = 22），统计检验力有限（随访时长不足的负样本按删失处理）。', 'Evaluation relies on chronological subject isolation within a single cohort (ADNI) without external multi-center validation, and the 48-month MCI conversion window contains a limited eligible sample (n = 22) once insufficient follow-up durations are censored.']
      ])
    ],
    sources: B(['切分代码与冻结结果：src/phase_d/temporal_split.py、outputs/reports/phase_d_final_report.md、transition_model_results.csv 与 selective_prediction.csv。'], ['Split code & frozen outputs: src/phase_d/temporal_split.py, outputs/reports/phase_d_final_report.md, transition_model_results.csv, and selective_prediction.csv.'])
  },

  ts2r: {
    cover: B('NASA B0005 第 168 周期分窗遥测回溯与跨电芯实验概览。', 'NASA B0005 cycle-168 sliding-window telemetry traceability and cross-cell evaluation overview.'),
    sections: [
      section('problem', ['1. 问题定义与标签泄漏风险', '1. Problem & Label-Leakage Control'], [
        ['将多通道传感器时序转化为自然语言报告虽有助于人工审阅，但在下游风险预测中存在两项常见混淆：一是生成的诊断语句直接泄漏容量或健康状态（SOH）阈值；二是缺乏同参数规模下的匹配消融来验证“文本分支是否比纯数值遥测多提供预测增益”。', 'Translating multi-channel sensor series into natural-language reports aids human inspection, yet downstream risk evaluation often suffers from two confounds: diagnostic sentences leaking capacity/SOH labels, and missing width-matched ablations testing whether text adds predictive value over raw numbers.']
      ]),
      section('approach', ['2. 50 点滑窗回溯映射与跨电芯因果协议', '2. Windowed Traceable Mapping & Cross-Cell Protocol'], [
        ['无结论逐句回溯生成：对 NASA B0005、B0006、B0007 三块锂电池共 504 个放电周期按 50 采样点滑窗提取局部均值、标准差、极值、斜率与相对时间位置，生成每句均可回指实测采样区间与触发规则的双语报告（如 B0005 第 168 周期 1874.4–2336.4 秒窗口最高温度达 40.23 °C），并在预测输入中彻底剥离诊断结论段、容量与 SOH。', 'Conclusion-free traceable reporting: Segmented 504 discharge cycles across NASA cells B0005, B0006, and B0007 into 50-sample windows to map local trends, extrema, and timing into sentence-traceable bilingual reports (e.g., B0005 cycle 168 reaching 40.23 °C in samples 200–249, 1874.4–2336.4 s), stripping all diagnostic conclusions, capacity, and SOH from prediction inputs.'],
        ['双向跨电芯划分与同规格消融：构建 63 维纯遥测因果特征（21 维当前 V/I/T 统计量及前 3/5 周期差分）并执行机读泄漏审计；在“前两块训练、第三块测试”及其反向对调共 2 个跨电芯划分 × 未来 1、5、10 周期共 3 个风险时域（6 组配置）下，分别评估单独训练模型与保持网络宽度/优化超参一致的时域感知自适应门控（g_k = σ(W[z_n, z_r, e_k])）消融。', 'Bidirectional cross-cell splits & matched ablation: Constructed 63 causal V/I/T features with automated leakage checks across 2 cross-cell splits × 3 forecast horizons (next 1, 5, 10 cycles = 6 settings), comparing separately trained unimodal baselines against width-matched Horizon-Aware Adaptive Semantic Gating (g_k = σ(W[z_n, z_r, e_k])) with and without the report branch.']
      ], {
        images: [image('ts2r-signal.png', 'NASA B0005 第 168 放电周期电压与温度双通道实测曲线（按 50 采样点分窗回溯语句触发区间）。', 'Measured voltage and temperature telemetry for NASA B0005 cycle 168 segmented into 50-sample traceable report windows.')]
      }),
      section('results', ['3. 单独训练对照与匹配融合消融结果（含负结果汇报）', '3. Standalone Comparison vs. Matched Fusion Ablation'], [
        ['单独训练对比：仅用去诊断报告的模型在 5/6 组跨电芯×时域配置中测试 F1 高于 63 维纯数值基线（唯一例外为 B0007 测试集上的 5 周期预测：报告模型 F1 0.761 vs. 数值基线 0.775）。由于报告文本编码了窗口局部统计量与时间位置，该对比不能将优势单独归因于语言表征。', 'Separately trained models: The conclusion-free report-only model achieved higher test F1 than the 63-feature numeric baseline in 5/6 settings (exception: 5-cycle forecast on B0007, 0.761 vs. 0.775). Because reports encode windowed statistics and timing, this difference cannot be attributed solely to natural-language phrasing.'],
        ['同规格匹配融合消融（负结果）：保持网络宽度、训练样本与优化设置完全一致，对比完整自适应门控模型与移除报告分支版本。加入报告分支后，0/6 组配置 F1 提高，六组 F1 均下降 2.37 至 13.50 个百分点（例如 B0007 单周期预测 F1 由 0.674 降至 0.539），表明小样本跨电芯分布偏移下额外文本分支加剧了融合决策阈值失配。', 'Width-matched fusion ablation (negative result): Holding network width, training samples, and optimizer settings fixed, adding the report branch to the adaptive-gating model improved F1 in 0/6 settings—lowering F1 by 2.37 to 13.50 percentage points across all six comparisons (e.g., 0.674 → 0.539 on B0007 1-cycle)—indicating threshold miscalibration from extra multimodal parameters under small-sample cross-cell shift.']
      ], {
        metrics: B([['5 / 6', '单独训练报告 F1 > 纯数值基线'], ['0 / 6', '同规格融合加入报告后 F1 提升'], ['504', 'NASA 放电周期（3 电芯）']], [['5 / 6', 'Standalone report F1 > numeric baseline'], ['0 / 6', 'Matched fusion F1 gain from reports'], ['504', 'Discharge cycles across 3 cells']]),
        images: [
          image('ts2r-standalone.svg', '单独训练对照：两个独立训练模型在 6 组跨电芯×时域配置上的测试集 F1。', 'Standalone comparison: test F1 of separately trained report-only and numeric-only models across 6 settings.'),
          image('ts2r-matched-ablation.svg', '匹配消融：移除报告分支（左）与保留报告分支（右）的同规格模型测试集 F1 及差值。', 'Matched ablation: test F1 without (left) and with (right) the report branch under identical model capacity.')
        ]
      }),
      section('limitations', ['4. 工程与方法边界', '4. Engineering & Methodological Boundaries'], [
        ['实验数据取自同批次、同化学体系的 3 块 NASA 锂电池（B0005/B0006/B0007，共 504 个放电周期，单固定随机种子评估），同一电芯相邻周期间存在时序自相关；跨批次电芯队列（如 MATR 数据集）泛化与多随机种子统计显著性检验有待进一步补充。', 'Experiments cover three same-chemistry NASA cells (B0005/B0006/B0007, 504 cycles under a single fixed seed) with temporal autocorrelation across adjacent cycles; validation on larger multi-batch cohorts (e.g., MATR) and multi-seed significance testing remain future work.']
      ])
    ],
    sources: B(['实验日志与消融表：results/final_experiment_summary.md、nasa_report.md、adaptive_results.csv、adaptive_ablation.csv 与 matched_ablation_deltas.csv。'], ['Audit summaries & CSVs: results/final_experiment_summary.md, nasa_report.md, adaptive_results.csv, adaptive_ablation.csv, and matched_ablation_deltas.csv.'])
  },

  undelivered: {
    cover: B('《未达之书》主入口与原生 WebGL2 苏州河河口三维纸墨走廊（外白渡桥钢桁架与邮政大楼钟楼视线锚点）。', 'UNDELIVERED entry view over the native WebGL2 Suzhou Creek 3D paper-ink corridor (Waibaidu Bridge truss and Shanghai Postal Building clock tower).'),
    sections: [
      section('problem', ['1. 问题定义与设计目标', '1. Problem & Design Scope'], [
        ['面向城市建筑遗产的交互叙事与档案核验系统面临三项核心问题：如何引导参与者在真实街区构件与数字归档之间核对被省略的空间细节；如何在允许随时回退重选的同时不覆盖既有调查记录，并在团队协作中同时保留公共共识与个人异议；以及如何在接入大模型辅助整理记录时，杜绝引用尚未获取的线索或凭空编造事实。', 'Archive-verification systems for urban architectural heritage face three core challenges: grounding digital archive checks in physical on-site cues, supporting branching replay without overwriting prior investigative states while preserving both team consensus and individual dissent, and preventing LLM-assisted notes from citing uncollected clues or fabricating claims.']
      ]),
      section('approach', ['2. 系统架构：虚实联动机制、只读快照双层结局与原生 WebGL2 管线', '2. Architecture: Hybrid Mechanisms, Snapshot Finale & Native WebGL2'], [
        ['虚实联动解谜与只读快照双层结局：沿苏州河八桥六段将实地构件观察与纸质路书结合，构建折页对位、时序调度与单笔路径绘制三类交互核验机制；底层以只读快照树管理状态分叉，回退试读时自动保留原调查分支并对比字段级差异，终局分离“团队公共决议”与“个人独立信件”两层产出。在接入开源大模型生成交接记录时，由服务端代理隔离密钥并强制校验已获取证据白名单（ALLOWED_EVIDENCE_CITATIONS），拦截任何越权或虚构引用。下方交互图例可检验已获取证据约束与只读快照双层结局机制。', 'Physical-digital mechanisms & read-only snapshot finale: Coupled on-site architectural cues along Suzhou Creek with printed roadbooks across folding-alignment, timeline-scheduling, and single-stroke route puzzles. State branching operates over read-only snapshots so counterfactual replay never mutates prior branches, culminating in a two-layer finale separating team consensus records from personal letters. Server-proxied LLM notes are validated against collected-evidence whitelists (ALLOWED_EVIDENCE_CITATIONS) to block premature or fabricated citations. Use the interactive inspector below to test both mechanisms.'],
        ['零依赖原生 WebGL2 纸墨三维管线与软件绘制回退：不引入 Three.js 等外部图形库，直接基于原生 WebGL2 实现隐藏线深度消隐、折痕描边、水平河面实时倒影及二进制 GLB 模型解析器，承载沿河 8 座桥、4,580 栋建筑与 4 座独立地标模型；通过预对齐建筑锚点与视线透视，实现由实地影像向同视角三维建筑模型的平滑过渡（约 2.35 秒轮廓交接），并在无硬件加速或开启减少动态效果的环境下提供二维软件绘制回退视图。', 'Zero-dependency native WebGL2 paper-ink pipeline & software fallback: Built a standalone WebGL2 renderer (hidden-line depth pass, crease outlines, planar river reflections, and a binary GLB parser) spanning 8 bridges, 4,580 buildings, and 4 landmark models. Pre-aligned architectural anchors enable smooth ~2.35 s same-viewpoint transitions from field imagery into 3D models, backed by a software-rendered fallback view when GPU acceleration is unavailable or reduced motion is requested.']
      ], {
        widget: 'undelivered',
        images: [
          image('undelivered-landmark-post.webp', '原生 WebGL2 二进制 GLB 地标校样：上海邮政大楼（24,276 三角面）纸媒墨线渲染与现场实拍对照。', 'Native WebGL2 binary GLB landmark sheet: Shanghai Postal Building (24,276 triangles) in paper-ink line mode paired with on-site photography.'),
          image('undelivered-corridor-3d.webp', '原生 WebGL2 苏州河八桥三维走廊（P-01 邮政大楼与四川路桥机位）：隐藏线深度消隐与水平河面实时倒影。', 'Native WebGL2 eight-bridge corridor (P-01 Postal Building & Sichuan Road Bridge viewpoint) with hidden-line depth pass and planar river reflections.')
        ]
      }),
      section('results', ['3. 虚实解谜界面、双层结局与自动化不变量验证', '3. Hybrid Puzzle Views, Two-Layer Finale & Automated Verification'], [
        ['完成苏州河沿线两批实地采样与校准，接入 65 张实地影像与 11 张对照加工图版（裁切、换桥与净面对照），配合 8 座桥、4,580 栋建筑体块与 4 座重点地标模型，贯通从展信登记、实地认路、多角色线索互核到双层结局落印的主线流程。', 'Integrated 65 field photographs and 11 controlled comparison plates (cropped, bridge-swapped, and cleaned variants) alongside 8 bridges, 4,580 building masses, and 4 landmark models across the Suzhou Creek route from letter opening and on-site wayfinding to two-layer finale signing.'],
        ['围绕旧存档只读兼容、未获取证据隔离、快照分叉不变量、服务端接口边界与三维场景状态切换构建自动化回归套件，全系统通过 58 项 node --test 端到端与不变量自动化测试。', 'Verified read-only legacy save compatibility, uncollected-evidence isolation, snapshot branching invariants, server route boundaries, and 3D stage transitions across 58 automated node --test cases.']
      ], {
        metrics: B([['58 项', '端到端与不变量自动化测试'], ['8 桥 / 4 地标', '同视角实拍转三维场景'], ['65 + 11', '实地影像与对照加工图版']], [['58', 'Automated invariant & E2E tests'], ['8 bridges / 4 landmarks', 'Same-viewpoint photo-to-3D scenes'], ['65 + 11', 'Field photos & comparison plates']]),
        images: [
          image('undelivered-puzzle-slips.webp', '折页与滑片对位机制（《岸上的孩子》）：结合现场五块鸟牌朝向推窗核对字格。', 'Sliding-window & folding alignment puzzle: matching five on-site bird plaques across movable cipher columns.'),
          image('undelivered-puzzle-route.webp', '单笔路径绘制机制（《河面上有两道墨痕》）：跨四座桥梁生成可寄达的一笔邮戳路径。', 'Single-stroke route puzzle: tracing a continuous postmark path across four Suzhou Creek bridges.'),
          image('undelivered-puzzle-camera.webp', '空间站位与取景核对（《把相机放回河岸》）：校准乍浦路桥转角塔楼与相机视线关系。', 'Spatial viewpoint calibration: aligning Zhapu Road Bridge corner tower bearings against archival framing.')
        ]
      }),
      section('finale-gallery', ['4. 实地影像互核与“团队 + 个人”双层结局', '4. On-Site Clue Verification & Team-and-Personal Two-Layer Finale'], [
        ['终局将协作契约与个体观察解耦：第一层生成带纯矢量路径朱印的团队公共决议卷宗（支持达成共识或明确并列保留同伴分歧），第二层独立保存包含沿河折痕脚印与个人邮戳的回信手记。', 'The finale decouples collective decisions from personal reflection: Layer 1 records the team consensus or explicitly retained dissent under a vector SVG seal, while Layer 2 independently preserves the player’s personal letter, riverside footprint fold, and custom postmark.']
      ], {
        images: [
          image('undelivered-field-check.webp', '四行仓库现场观察与留存影像比对（《两个 2.2》高度记录溯源）。', 'Sihang Warehouse on-site observation vs. archival photograph check (disambiguating two merged 2.2 m markers).'),
          image('undelivered-finale-team.webp', '双层结局第一层：团队公共决议卷宗与纯路径朱印签署（以《隐名》分层脱敏决议为例）。', 'Two-layer finale (Layer 1): team public record signed with a vector SVG seal (layered anonymization resolution).'),
          image('undelivered-finale-letter.webp', '双层结局第二层：个人独立信件，保留沿河折痕脚印、城址摘录与自绘单笔邮戳。', 'Two-layer finale (Layer 2): personal letter preserving riverside footprint folds and the player’s single-stroke postmark.')
        ]
      }),
      section('limitations', ['5. 工程边界', '5. Engineering Boundaries'], [
        ['多客户端同时接入服务端时的连接稳定性与内存占用尚待进一步测试；实地影像向三维模型的过渡基于预设机位对齐（部分地标镜头仍需结合现场实景微调），个性化支线内容亦在持续打磨更新。', 'Connection stability and server memory usage under concurrent multi-client sessions await further testing; transitions from field imagery to 3D models rely on pre-aligned camera viewpoints (with select landmark views still undergoing on-site fine-tuning), and personalized side routes continue to be refined.']
      ])
    ],
    sources: B(['核心模块：DESIGN.md、docs/开发计划.md、prototype/package.json、corridor-stage.mjs（原生 WebGL2 管线）、llm-relay-adapter.mjs 与 history.mjs。'], ['Core modules: DESIGN.md, docs/开发计划.md, prototype/package.json, corridor-stage.mjs (native WebGL2 pipeline), llm-relay-adapter.mjs, and history.mjs.'])
  },

  'deed-visualization': {
    cover: B('在线部署版三维梦境星系俯视截图；下方序章、阅读器与尾声截图取自同一代码库本地构建。', 'Top-down view from the deployed build; prologue, reader, and epilogue captures come from the same codebase.'),
    sections: [
      section('problem', ['1. 问题定义与数据/渲染瓶颈', '1. Problem & Data/Rendering Bottlenecks'], [
        ['DEED 睡眠梦境与脑电原始档案包含 464 份梦境文本报告与 533 份原始 MATLAB 脑电文件，两者间存在编号多候选歧义与缺失映射；同时在浏览器端若为每份报告创建独立网格并在首屏同步加载 Three.js 与全量 JSON，会造成高昂 Draw Call 开销与阅读首屏阻塞。', 'The raw DEED dream-and-EEG archive spans 464 dream texts and 533 MATLAB EEG files with ambiguous multi-candidate joins and missing records; naively spawning per-report meshes and eagerly loading Three.js + full JSON blocks initial reading and inflates draw calls.']
      ]),
      section('approach', ['2. 工程设计：原始关联保留、单 Draw Call 实例化与渐进加载', '2. Engineering Approach: Raw Linkage Preservation & Instanced WebGL'], [
        ['原始关联状态保留管线：在 Python 数据导入管线（data_pipeline.py）中按原始元数据核对文本与脑电文件编号，不修改原始观测值亦不插补缺失脑电指标，输出带 SHA-256 源摘要的 data_audit.json，在前端分别呈现唯一匹配、多候选歧义与未匹配三类记录。', 'Raw linkage preservation pipeline: Built Python ingestion (data_pipeline.py) outputting SHA-256-audited records (data_audit.json) without modifying raw observations or imputing missing EEG metrics, surfacing unique matches, multi-candidate records, and unmatched entries distinctly in the UI.'],
        ['单 InstancedMesh 实例化重构与 3.8% 轻量渐进首屏：将全部 464 个梦境节点合并为单一 InstancedMesh 配合自定义 GLSL 着色器实现独立脉动与精确 Raycaster 拾取，全部关系连线合并为单一 LineSegments（移动端全屏阅读时自动停止渲染循环降至 0 绘制）；同时剥离无框架首屏引导脚本（bootstrap.js），将首屏脚本体积由 599.83 kB 压降至 23.78 kB（3.8%），仅在进入末章时按需异步加载 Three.js，并集成 Okabe–Ito 色弱安全调色板。', 'Single-InstancedMesh batching & 3.8% progressive entry: Batched all 464 report nodes into one InstancedMesh with custom GLSL attributes and report-accurate raycasting plus a single LineSegments object (sleeping at 0 draws during full-screen mobile reading); isolated a framework-free bootstrap cutting initial JS from 599.83 kB to 23.78 kB (3.8%) before lazy-loading Three.js, paired with an Okabe–Ito colorblind-safe palette.']
      ], {
        images: [
          image('deedscape-prelude.png', '无框架轻量首屏：仅加载 23.78 kB 引导脚本即可连续阅读六章双语序章。', 'Framework-free 23.78 kB progressive entry rendering the continuous six-chapter prologue before loading WebGL.'),
          image('deedscape-reader.png', '报告阅读器：展示原文、显式场次/情绪/视频关系路径与可展开的数据溯源状态。', 'Report reader displaying full text, explicit session/emotion/video paths, and expandable provenance metadata.')
        ]
      }),
      section('results', ['3. 溯源统计、渲染开销与自动化测试结果', '3. Provenance Counts, Rendering Budget & Verification'], [
        ['全量核定 464 份源报告（454 种去重文本、68 个源编号）与 533 份 MAT 脑电文件：透明呈现 405 条唯一推断匹配、39 条多候选歧义与 20 条未匹配记录（后 59 份报告以统一标准尺寸完整保留阅读，不伪造脑电数值）。', 'Audited all 464 source reports (454 distinct texts, 68 source IDs) against 533 MAT files: 405 unique inferred matches, 39 ambiguous candidates, and 20 unmatched reports (all 59 retained as readable standard-sized nodes without synthetic EEG numbers).'],
        ['桌面端包含后处理（UnrealBloomPass）在内全场景稳定控制在每帧 18 次绘制调用，移动端阅读与尾声态降至 0 绘制；通过构建期静态依赖图审计、SHA-256 序章一致性检查、66 项 JS 自动化检查及 13 项 Python 数据导入测试，并以静态 ES Modules 部署上线。', 'Desktop full-scene rendering (including bloom post-processing) holds steady at 18 draw calls/frame with 0-draw mobile reading sleep; verified by build-time dependency-graph audits, SHA-256 prelude checks, 66 JS automated tests, and 13 Python ingestion tests, deployed online as a zero-CDN static build.']
      ], {
        metrics: B([['3.8%', '首屏入口脚本占比（23.78 kB）'], ['18', '桌面全场景每帧 Draw Calls'], ['405 / 39 / 20', '唯一 / 歧义 / 未匹配记录'], ['66 + 13', 'JS 与 Python 自动化测试']], [['3.8%', 'Initial JS footprint (23.78 kB)'], ['18', 'Desktop draw calls / frame'], ['405 / 39 / 20', 'Unique / ambiguous / unmatched'], ['66 + 13', 'JS & Python automated tests']]),
        images: [image('deedscape-ending.png', '双语尾声视图：阅读状态保持且环境音频独立淡出。', 'Bilingual epilogue view preserving tab-local reading history with independent audio fade-out.')]
      }),
      section('limitations', ['4. 工程边界', '4. Engineering Boundaries'], [
        ['进入三维章节时需一次性请求全量档案 JSON，尚未改为分片按需加载；节点空间坐标按预设螺旋轨道排布（以脑电信号方差映射节点尺寸），未引入高维特征降维聚类，且暂缺 WebGL 上下文丢失时的纯文本索引回退视图（原始数据中的 68 个源编号亦不直接等同于已核实的独立受试者人数）。', 'Entering the 3D chapter loads the full archive JSON in a single request without paginated streaming; node coordinates follow a preset spiral track (with radius encoding EEG signal variance) without feature-embedding clustering, and a plain-text index fallback on WebGL context loss is not yet implemented (nor are the 68 raw source IDs treated as verified distinct participants).']
      ])
    ],
    sources: B(['核心代码与审计：data_pipeline.py、dream-field.js（InstancedMesh + GLSL）、bootstrap.js、docs/DATA_PROVENANCE.md 及 tests/run-tests.mjs。'], ['Core modules & audit: data_pipeline.py, dream-field.js (InstancedMesh + GLSL), bootstrap.js, docs/DATA_PROVENANCE.md, and tests/run-tests.mjs.'])
  },

  'academic-dandelion': {
    cover: B('同济版合作网络快照离线匿名渲染图（基于 igraph 布局坐标绘制，隐去学者姓名；含 3,310 个节点与 12,073 条无向合作边）。', 'Offline anonymized rendering of the Tongji collaboration snapshot from igraph coordinates (3,310 nodes, 12,073 undirected edges; names omitted).'),
    sections: [
      section('problem', ['1. 问题定义与工程背景', '1. Problem & Institutional Context'], [
        ['高校跨院系学术成果平台需串联论文、专著、专利、奖项、项目五类异构数据，支持按姓名/拼音、院系与年份快速定位学者并追踪合作拓扑。在全校规模稀疏合作图中，低度数节点（Degree < 5）在标准力导向算法下极易向画布外围离散飞散，破坏院系学科聚类结构。', 'University research portals must unify five heterogeneous output types—papers, books, patents, awards, and projects—under low-latency name/pinyin search and 3D network exploration. In sparse institutional graphs, low-degree nodes (degree < 5) drift to the outer periphery under standard force-directed layout, obscuring faculty clusters.']
      ]),
      section('approach', ['2. 虚拟边引导力导向布局、球冠映射与多索引检索架构', '2. Virtual-Edge Layout, 3D Crown Mapping & Search Stack'], [
        ['低度数虚拟边预引导 igraph 管线：在后端（network_workunit.py / network_new.py）针对度数小于 5 的学者按同院系/学科临时注入零权重虚拟边引导空间聚拢，执行 10,000 轮 igraph graphopt 力导向迭代收敛后再剔除全部虚拟边，从而在保持真实合作边拓扑精确性的同时恢复宏观学科聚类可读性。', 'Virtual-edge-guided igraph layout: Injected temporary zero-weight intra-faculty virtual edges for low-degree nodes (degree < 5) prior to running 10,000 igraph graphopt iterations, stripping all virtual edges post-convergence so macro-level disciplinary clusters remain legible while preserving true collaboration links.'],
        ['三维“蒲公英”球冠极角映射与全栈检索接口：在微观个体视图将学者历年五类成果映射为三维球面极角坐标（nw_3d.js）；后端整合 MySQL 持久化存储、Elasticsearch 六索引全文/拼音同步检索与 Redis 热点缓存，通过 Flask API 驱动 React + Three.js + @antv/g2 多维筛选与镜头聚焦联动。本人参与同济 iDVxLab 版本的 igraph 布局管线、数据清洗、Flask/ES/Redis 接口与前端图谱交互开发。', '3D spherical-crown polar mapping & 6-index search: Mapped individual longitudinal outputs onto 3D spherical polar coordinates (nw_3d.js) backed by MySQL, six-index Elasticsearch full-text/pinyin search, Redis hot caching, and Flask APIs serving React + Three.js + @antv/g2. My scope covered the Tongji igraph layout pipeline, data cleaning, Flask/ES/Redis endpoints, and 3D graph interaction.']
      ]),
      section('results', ['3. 数据规模与部署形态', '3. Catalog Scale & Deployment'], [
        ['同济版学者名录（all_teachers.json）收录 3,545 份学者档案及五类异构学术成果；封面所使用的独立合作网络快照（network_workunit.json）包含 3,310 个学者节点与 12,073 条无向合作边，其中 2,615 个节点至少包含一条合作边、695 个为孤立节点。系统已完成公网部署访问；港科大版基于独立院校数据维护教授检索、论文专利管理与统计视图（未计入上述同济版统计数字）。', 'The Tongji scholar catalog (all_teachers.json) indexes 3,545 profiles across five output types; the separate collaboration snapshot rendered on the cover (network_workunit.json) contains 3,310 nodes and 12,073 undirected edges (2,615 connected nodes and 695 isolated nodes). The platform is publicly deployed; a separate HKUST edition maintains its own faculty data and is excluded from Tongji counts.']
      ], {
        metrics: B([['3,545', '同济版学者档案总数'], ['3,310', '合作网络快照节点数'], ['12,073', '无向合作边数'], ['6', 'Elasticsearch 同步检索索引']], [['3,545', 'Tongji scholar profiles'], ['3,310', 'Snapshot graph nodes'], ['12,073', 'Undirected collaboration edges'], ['6', 'Elasticsearch indices']])
      }),
      section('limitations', ['4. 工程边界', '4. Engineering Boundaries'], [
        ['虚拟边力导向布局在服务端以离线批处理方式生成静态坐标快照（network_workunit.json），名录增量更新时需重新执行批处理管线，尚不支持在线流式增量重排；快照中 695 个无合作边的孤立节点仅依靠同院系虚拟边确定聚类位置。为保护学者隐私，本页仅展示隐去姓名的离线拓扑快照与聚合统计数字。', 'Virtual-edge force-directed coordinates are generated offline via server batch jobs into static snapshots (network_workunit.json) rather than incremental streaming re-layout on catalog updates; 695 zero-edge isolated nodes rely solely on intra-faculty virtual edges for cluster placement. Only anonymized topology snapshots and aggregate counts are shown here.']
      ])
    ],
    sources: B(['同济版来源：all_teachers.json、backend/static/network_workunit.json、network_workunit.py、network_new.py 与 frontend/my-app/src/nw_3d.js；港科大版范围参考 api_routes.py。'], ['Tongji sources: all_teachers.json, backend/static/network_workunit.json, network_workunit.py, network_new.py, and frontend/my-app/src/nw_3d.js; HKUST scope from api_routes.py.'])
  },

  vidi: {
    cover: B('由 Vidi Rust 生成器（generate_badge）根据三条示例网球训练记录离线导出的三枚标准款三维丝带徽章。', 'Three standard-style 3D ribbon badges exported offline from Vidi’s Rust generator (generate_badge) across three synthetic tennis sessions.'),
    sections: [
      section('problem', ['1. 问题定义与跨端约束', '1. Problem & Client Constraints'], [
        ['面向个人运动记录的本地跨端应用（Windows / Android）需要将多维网球训练指标转化为具有收藏区分度的三维生成图形，同时满足两项工程约束：一是零外部加密/图形库依赖且同一输入跨设备 100% 确定性复现；二是矢量投影输出的面片数量必须严格受控，防止长时间高拍数训练导致前端 SVG 节点膨胀卡顿。', 'Cross-platform local sports clients (Windows / Android) mapping multi-metric tennis sessions into generative 3D artwork must satisfy two engineering constraints: zero external crypto/geometry crate bloat with bit-exact cross-device reproducibility, and bounded SVG polygon counts regardless of session duration or shot volume.']
      ]),
      section('approach', ['2. 纯 Rust SHA-256 固定种子、球面参数丝带与面片预算量化', '2. Zero-Dependency Rust SHA-256 & 7,800-Panel Ribbon Engine'], [
        ['手写 SHA-256 固定种子与多维运动映射：在 Rust 后端（src-tauri/src/badge.rs）零外部依赖实现 SHA-256 摘要算法，将时间戳、训练时长、总拍数、平均球速、平均轨迹顶点高度、峰值心率及色调/装饰选项编码为固定种子。拍数参与控制丝带条数并在超过 1,200 拍时将环绕球面的轨道环由 1 条增至 2 条；时长控制主丝带宽度；轨迹顶点高度调节 S 形球面曲线起伏幅度；平均球速与峰值心率共同决定三维相机水平偏航（Yaw）与俯仰角（Pitch）。', 'Standalone SHA-256 seeding & metric mapping: Implemented dependency-free SHA-256 in Rust (src-tauri/src/badge.rs) to hash timestamp, duration, shot count, average speed, average apex height, peak heart rate, and style options into a repeatable seed. Shot count scales strand count and adds a second orbital ring above 1,200 shots; duration sets primary ribbon width; apex height modulates spherical S-curve amplitude; speed and peak heart rate drive 3D camera yaw and pitch.'],
        ['Painter Z-深度排序与 7,800 面片预算压缩：三个公开入口均调用 generate_parametric_3d_badge 构建球面多层条带网格，经三维欧拉旋转、透视投影、Painter 算法由远及近深度排序与 HSL 镜面光影着色后，以 7,800 个面片（GENERATED_PANEL_BUDGET = 7800）为目标上限执行自适应几何合并与坐标精度量化，交由 Tauri v2 + React 前端渲染 SVG。单次训练同步生成标准（Standard）、炫彩（Iridescent）与黑曜（Obsidian）三款候选供用户择一保存在本地并按款式筛选。', 'Painter Z-sorting & 7,800-panel quantization: All three entry functions invoke generate_parametric_3d_badge to construct spherical S-ribbon meshes, applying 3D Euler rotation, perspective projection, back-to-front Painter depth sorting, HSL specular shading, and adaptive panel compaction/quantization capped at GENERATED_PANEL_BUDGET = 7,800 panels for React SVG rendering. Each submitted session generates standard, iridescent, and obsidian candidates simultaneously for local selection and filtering.']
      ]),
      section('results', ['3. 三组控制时间戳样例输出对比', '3. Controlled-Timestamp Output Comparison'], [
        ['固定同一时间戳（1794441600000）、色调（classic）与球场装饰（court），离线调用 Rust generate_badge 导出以下三组合成训练记录的标准款 SVG：随着拍数由 400 → 1,200 → 1,800 拍递增，第 3 枚徽章在 >1,200 拍阈值处增生出第二条环绕轨道，同时丝带密度、起伏幅度与相机观测角随多项指标协同变化。应用已通过 Tauri v2 构建 Windows 桌面端（.exe）与 Android 签名安装包（.apk）原型。', 'Holding timestamp (1794441600000), palette (classic), and overlay (court) constant, offline Rust exports across three synthetic sessions demonstrate deterministic structural progression: as shots rise from 400 → 1,200 → 1,800, Session 3 crosses the >1,200-shot threshold to spawn a second orbital ring while strand width, bends, and camera angles shift with co-varying metrics. Packaged via Tauri v2 into Windows (.exe) and signed Android (.apk) prototypes.']
      ], {
        metrics: B([['7,800', 'Rust 目标面片压缩预算'], ['> 1,200 拍', '双轨道环触发阈值'], ['3 款', '每次训练同步生成候选（标准/炫彩/黑曜）']], [['7,800', 'Target SVG panel budget'], ['> 1,200 shots', 'Dual-orbit ring threshold'], ['3 styles', 'Candidates per session (Std / Irid / Obs)']]),
        images: [
          image('vidi-01.svg', '样例 1：30 分钟 · 400 拍 · 均速 45 km/h · 顶点 1.5 m · 峰值心率 120 bpm → 1 条轨道环。', 'Session 1: 30 min · 400 shots · 45 km/h · 1.5 m apex · 120 bpm → 1 orbital ring.'),
          image('vidi-02.svg', '样例 2：60 分钟 · 1,200 拍 · 均速 65 km/h · 顶点 1.8 m · 峰值心率 155 bpm → 1 条轨道环。', 'Session 2: 60 min · 1,200 shots · 65 km/h · 1.8 m apex · 155 bpm → 1 orbital ring.'),
          image('vidi-03.svg', '样例 3：90 分钟 · 1,800 拍 · 均速 95 km/h · 顶点 2.2 m · 峰值心率 175 bpm → 2 条轨道环。', 'Session 3: 90 min · 1,800 shots · 95 km/h · 2.2 m apex · 175 bpm → 2 orbital rings.')
        ]
      }),
      section('limitations', ['4. 工程边界', '4. Engineering Boundaries'], [
        ['Rust 软渲染管线采用面片级画家算法由远及近排序输出二维 SVG（上限 7,800 面片），不含逐像素深度缓冲（Z-buffer），在高曲率丝带紧密交叠处存在面片级遮挡近似；当前客户端为创新项目原型，基于本地记录离线生成，尚未接入穿戴设备实时蓝牙数据流（上方三组离线示例同时改变五项输入以呈现视觉跨度）。', 'The Rust software renderer outputs 2D SVG via per-panel back-to-front Painter sorting (7,800-panel cap) without a per-pixel Z-buffer, introducing polygon-level occlusion approximation where high-curvature ribbons intersect; built as an unlaunched prototype logging sessions locally without live BLE wearable streaming (the three synthetic examples above co-vary five metrics to illustrate visual range).']
      ])
    ],
    sources: B(['核心源码：src-tauri/src/badge.rs（手写 SHA-256 与 generate_parametric_3d_badge）及 src/main.tsx（三款候选预览、SVG 绘制与本地收藏筛选）。'], ['Source files: src-tauri/src/badge.rs (standalone SHA-256 and generate_parametric_3d_badge) and src/main.tsx (three-style preview, SVG rendering, and local collection).'])
  },

  'unity-game': {
    cover: B('实机录屏宣传片与关卡画面截取自 Unity 3D 可执行原型 Aftermath（Rainbow-at-Times-Ebb）。', 'Gameplay video and level captures recorded directly from the playable Unity 3D prototype Aftermath (Rainbow-at-Times-Ebb).'),
    sections: [
      section('problem', ['1. 问题定义：知识讲解割裂与三维空间交互边界', '1. Problem: Exposition–Play Split & 3D Spatial Edge Cases'], [
        ['传统科普严肃游戏常将科学原理置入独立于核心玩法的外挂文本面板或问答弹窗，使空间探索与物理理解相互割裂；与此同时，在三维多机关耦合关卡中，多开关并联控制的重力区域在玩家与实体交替踩踏时易出现状态复位竞态，且当检查点转至相机背面（screenPos.z < 0）时，常规透视除法会使屏幕边缘方向标识翻转至相反一侧。', 'Educational games frequently isolate scientific concepts inside external text pop-ups detached from core gameplay. At the engineering level, coupling multiple switches to shared 3D gravity zones introduces premature-reset races under overlapping triggers, while targets behind the camera plane (screenPos.z < 0) invert perspective coordinates and flip screen-edge wayfinding indicators to the wrong side of the HUD.']
      ]),
      section('approach', ['2. 核心机制：力学隐喻、引用计数力场与背面投影修正', '2. Mechanics-as-Metaphor, Reference-Counted Zones & z < 0 Projection'], [
        ['具身物理耦合与引用计数防竞态：依据“力学即隐喻”与三层工业废墟空间叙事，将局部重力翻转（PlayerGravityReceiver 中基于 Quaternion.FromToRotation 与 Quaternion.Slerp 的平滑姿态旋转）、距离衰减磁吸/排斥力场（MagneticWallCC：suctionSpeed / max(0.5·d, 0.5)）及 0.5 秒延迟复位压板（PressurePlate：releaseDelay = 0.5f）组合为三维空间谜题，并在 GravityZone 中以整数引用计数（_activeSwitchCount）替代布尔直接赋值，确保任一并联开关处于激活态时维持反重力场（upwardForce = 30f）。', 'Embodied coupled physics & reference-counted triggers: Translated gravitational relations into playable spatial puzzles across three-layer industrial ruins—combining smooth Quaternion.Slerp orientation inversion (PlayerGravityReceiver), distance-falloff magnetic walls (MagneticWallCC: suctionSpeed / max(0.5·d, 0.5)), and 0.5 s debounced pressure plates (PressurePlate). GravityZone replaces boolean overrides with an integer reference counter (_activeSwitchCount) so overlapping switches never reset gravity prematurely while at least one trigger remains active.'],
        ['相机背面（z < 0）镜像投影修正：在 ScreenEdgeGuide.cs 中，当 WorldToScreenPoint 转换得到的 screenPos.z < 0 时，先对屏幕坐标执行宽高镜像翻转（x = Screen.width − x, y = Screen.height − y），再裁剪至距边缘 padding = 40px 的安全框并叠加正弦呼吸透明度，消除转身时引导光点的 180° 反向跳变。下方交互实验台可直接拖动目标方位或切换双开关验证这两项 C# 机制。', 'Behind-camera (z < 0) mirror projection fix: In ScreenEdgeGuide.cs, whenever WorldToScreenPoint yields screenPos.z < 0, screen coordinates are mirrored across viewport dimensions (x = Screen.width − x, y = Screen.height − y) prior to clamping against the padding = 40px safe frame, eliminating 180° indicator inversion when turning away from checkpoints. Use the interactive C# mechanism inspector below to test both behaviors.']
      ], { widget: 'aftermath' }),
      section('results', ['3. 关卡交付、敌人状态机与叙事内生档案', '3. Playable 3D Levels, Phantom FSM & Diegetic Archives'], [
        ['完成 4 个完整可游玩的 Unity 3D 核心关卡搭建，协同实现“量子幽灵”距离侦测追踪与异常能量块吸收销毁有限状态机（PhantomAI / PhantomChase，配合动画互斥锁将追击行为转化为空间引诱谜题）；独立构建防重复多节点检查点持久化存档架构（GameManager）、ScriptableObject 数据驱动的内生天文科研档案图鉴（WikiManager）以及自定义 HLSL 三维噪声流光着色器。', 'Delivered 4 playable Unity 3D levels integrating a Quantum Phantom detection-and-absorption FSM (PhantomAI / PhantomChase, turning enemy pursuit into an anomaly-luring puzzle), deduplicated multi-node checkpoint persistence (GameManager), ScriptableObject-driven diegetic astronomy research archives (WikiManager), and custom HLSL 3D noise shaders.']
      ], {
        metrics: B([['4 个', '可游玩 Unity 3D 核心关卡'], ['z < 0', '背面投影宽高镜像修正'], ['0.5 s', '压板离板防抖缓冲窗口']], [['4', 'Playable Unity 3D levels'], ['z < 0', 'Behind-camera mirror fix'], ['0.5 s', 'Pressure-plate release debounce']])
      }),
      section('limitations', ['4. 工程边界', '4. Engineering Boundaries'], [
        ['反重力推力与距离衰减磁吸力场通过 CharacterController.Move 逐帧运动学位移叠加实现，且重力方向翻转限定于世界垂直轴（Vector3.up / down），未扩展至任意曲面法向行走与刚体动量传递。', 'Anti-gravity lift and distance-falloff magnetic pull are superposed kinematically per frame via CharacterController.Move, with gravity inversion restricted to the world vertical axis (Vector3.up / down) rather than arbitrary surface-normal walking or rigid-body momentum transfer.']
      ])
    ],
    sources: B(['Unity C# 核心脚本（Rainbow-at-Times-Ebb/Assets/Scripts/）：ScreenEdgeGuide.cs、GravityControlZone.cs、PlayerGravityReceiver.cs、DevicePull.cs、PressurePlate.cs、PhantomAI.cs 与 GameManager.cs。'], ['Unity C# scripts (Rainbow-at-Times-Ebb/Assets/Scripts/): ScreenEdgeGuide.cs, GravityControlZone.cs, PlayerGravityReceiver.cs, DevicePull.cs, PressurePlate.cs, PhantomAI.cs, and GameManager.cs.'])
  }
};
