// Curated from local source documents and synchronized with 2026-12 resume & audit artifacts.
const B = (zh, en) => ({ zh, en });
const image = (file, zh, en) => ({ src: `assets/images/cases/${file}`, caption: B(zh, en) });
const section = (id, title, body, extra = {}) => ({ id, title: B(...title), body: body.map(([zh, en]) => B(zh, en)), ...extra });

export const caseStudies = {
  undelivered: {
    question: B('一张现场照片，怎样改变一条判断？', 'How can one field photograph change a claim?'),
    cover: B('苏州河邮政建筑实拍；案例中的原型画面为虚构调查界面（Interactive Editorial V2.0）。', 'Field photograph of the postal building by Suzhou Creek. Prototype screens depict a fictional investigation (Interactive Editorial V2.0).'),
    sections: [
      section('letter', ['01 / 一封尚未寄出的信', '01 / A letter not yet sent'], [
        ['来信要求修复一个失效地址，却没有要求玩家先相信它。开场把“2046 数字档案可能出错”变成一个可以用“2026 苏州河实景踏勘”去核验的行动问题。下面是原型的虚构来信摘录，以及用于演示与受控实验的 V2.0 前端原型工作台。', 'The letter asks for a broken address to be repaired without asking the reader to trust its account. The opening turns a questionable 2046 digital record into an actionable problem verified through 2026 Suzhou Creek field observations. Below are a fictional excerpt and the V2.0 frontend bench used for demos and controlled studies.']
      ], {
        widget: 'letter',
        images: [image('undelivered-showcase.webp', 'V2.0 前端原型工作台｜支持切换双人交接 × 含实拍（C1）、单人双视角（C3）、纯文本对照（C4）与核验练习室，右侧为 390×844 实时可交互视口。', 'V2.0 frontend prototype bench | Switches between paired handover + field photos (C1), solo dual-role (C3), text-only baseline (C4) and the verification lab alongside a live 390×844 viewport.')]
      }),
      section('field-chain', ['02 / 看见、标记，再限定说法', '02 / Observe, mark, then limit the claim'], [
        ['全流程包含 25 张经 SHA-256 校验的实景任务图。以不会泄露主线答案的旁页“这把尺量的是什么”为例：修复者在实拍上标出用途牌面；审校者区分照片直接可见的内容与尚不能证明的推论。', 'Across the route, 25 SHA-256-verified field tasks anchor claims to physical evidence. In a spoiler-light side task (“What does this scale measure?”), the restorer marks its label while the reviewer separates visible fact from unsupported inference.'],
        ['牌面支持“通航净高标尺”。它没有给出河底位置，因此不能直接推出当天水深。调查以一条修订后的有限判断收束，再回到主线。', 'The sign identifies a navigation-clearance gauge. Because it does not locate the riverbed, its reading cannot establish water depth. A bounded, revised claim closes the task and returns the player to the main route.']
      ], {
        images: [
          image('undelivered-clearance.jpg', '实地观察｜2026-11-03；图中标尺测量对象为通航净高。', 'Field observation | 2026-11-03. The gauge concerns navigational clearance.'),
          image('undelivered-p01-desktop.webp', '前端原型｜P-01 桌面视图：邮政建筑实拍、四川路桥导视与桥头铜浮雕方位对照。', 'Frontend prototype | P-01 desktop view pairing postal-building photos, bridge signage and bronze-relief orientation checks.')
        ],
        steps: B(['观察照片', '修复者标记', '审校者限定依据', '交换与修订', '保留判断或分歧'], ['Observe', 'Restorer marks', 'Reviewer checks scope', 'Exchange and revise', 'Retain a claim or disagreement'])
      }),
      section('two-roles', ['03 / 非对称双角色与无损反事实分支树', '03 / Asymmetric dual roles and lossless counterfactual replay'], [
        ['修复者侧重重建关联与修复草案，审校者侧重来源独立性与权限边界核对。两位角色先保留各自的材料和三态判断（支持／冲突／尚不能证明），再交换摘录、提出质疑、共同合印或保留分歧推进。', 'The restorer focuses on reconstructing links and repair drafts, while the reviewer audits source independence and authority boundaries. Each role tags excerpts as supporting, conflicting or insufficient before exchanging materials, challenging claims, co-sealing or retaining disagreement.'],
        ['底层采用不可变状态快照分支树串联材料、行动与判断：玩家可从任意关键行动前另起反事实试读并对比字段级差异，后续证据不会污染更早分支，亦可随时无损返回原调查记录。', 'An immutable snapshot branch tree links materials, actions and claims: players can branch from before any key action for counterfactual replay with field-level diffing, without leaking future evidence into earlier branches or overwriting the original run.']
      ], {
        images: [
          image('undelivered-evidence-desk.webp', 'V2.0 前端原型｜P-03 证据工作台：针对待核对说法标注“支持／冲突／尚不能证明”三态关系；档案属于虚构材料。', 'V2.0 frontend prototype | P-03 evidence desk: tagging excerpts as supporting, conflicting or insufficient against a target claim. Archives are fictional.'),
          image('undelivered-history.png', '前端原型｜基于不可变快照分支树的因果回看与无损反事实试读。', 'Frontend prototype | Causal history and lossless counterfactual branch replay on an immutable snapshot tree.')
        ]
      }),
      section('route', ['04 / 八桥六段路线与原生 WebGL2 水墨空间层', '04 / Eight-bridge route and native WebGL2 ink-wash engine'], [
        ['西藏路桥 → 浙江路桥 → 福建路桥 → 山西路桥 → 河南路桥 → 四川路桥／邮政 → 乍浦路桥 → 外白渡桥 → 外滩源。空间表现层零第三方依赖编写原生 WebGL2 三维建筑水墨消隐（深度通道 + 折痕描边通道）与动态河面实时平面破墨倒影引擎，采用自研紧凑二进制几何封装格式（UND3）在 2026 人文手卷视角与 2046 空间基准网格间平滑切换。', 'From Tibet Road Bridge to Waibaidu Bridge and Rockbund, an eight-bridge route links memory, architecture and ecology. Its spatial layer is a zero-dependency native WebGL2 3D architectural ink-wash (hidden-line depth + crease-edge passes) and real-time planar river-reflection engine backed by a custom compact binary geometry format (UND3), transitioning smoothly between a 2026 handscroll view and a 2046 spatial reference grid.'],
        ['从开场、P01—P04 到四结局的完整闭环已接通，结局 C 输出对象级河岸空间修复附单并逐项回指证据。现场照片、虚构档案与独立演练分别标注，申请、受理、执行与公开保持严格区分。', 'The full loop from opening and P01–P04 to all four endings is connected, with Ending C generating an object-level spatial repair schedule tied back to evidence. Field photos, fictional archives and independent training remain explicitly distinguished.']
      ], {
        images: [
          image('undelivered-river-atlas.webp', 'V2.0 前端原型｜苏州河八桥六段矢量调查图与现场采样索引。', 'V2.0 frontend prototype | Eight-bridge Suzhou Creek interactive atlas and field-sampling index.'),
          image('undelivered-ending-seal.webp', 'V2.0 前端原型｜终章“重新编址”契约朱印与逐项回查依据的河岸空间修复附单。', 'V2.0 frontend prototype | Ending C “Re-addressing” seal and itemized riverside spatial repair schedule.')
        ]
      }),
      section('study-design', ['05 / LLM 证据白名单护栏与 2×2 HCI 实验套件', '05 / Evidence-whitelisted LLM relay and 2×2 HCI study suite'], [
        ['为支持跨时空异步接力，系统实现了兼容开源大模型的异步接力适配器，内置严格证据 ID 引用白名单与历史事实护栏，杜绝模型伪造未解锁档案或越界生成结论。', 'For asynchronous cross-session play, an open-source LLM relay adapter enforces strict evidence-ID citation whitelists and factual guardrails, preventing fabricated citations or premature spoilers.'],
        ['内建匿名 2×2 受控实验遥测（双人同设备交接 vs. 单人双视角 × 含实拍核验 vs. 纯文本对照），自动采集 4 大因变量家族共 26 项定量行为指标并导出 JSON / CSV，配套零依赖 Python 效应量统计管线（计算 Cohen’s d 与秩双列相关 r_rb），全系统通过 214 组自动化检查。', 'Built-in anonymous 2×2 controlled-study telemetry (paired handover vs. solo dual-role × field-photo verification vs. text-only) captures 26 quantitative behavioral metrics across 4 families into JSON/CSV, paired with a zero-dependency Python effect-size pipeline (Cohen’s d, rank-biserial r_rb) and verified by 214 automated test groups.']
      ], {
        metrics: B([['25','SHA-256 实景任务'],['2 × 2','受控实验条件'],['26','定量行为指标']], [['25','SHA-256 field tasks'],['2 × 2','Controlled study design'],['26','Behavioral metrics']]),
        images: [
          image('undelivered-async-relay.webp', 'V2.0 前端原型｜跨时空异步接力封存码（UND1）与受证据白名单约束的后任拆封核验。', 'V2.0 frontend prototype | Asynchronous relay code sealing (UND1) and evidence-guarded successor verification.'),
          image('undelivered-telemetry.webp', '前端原型｜2×2 HCI 实验会话配置与 JSON / CSV 行为指标导出抽屉（图中数值为本地走查示例，非真人被试数据）。', 'Frontend prototype | 2×2 HCI study-session drawer with JSON/CSV telemetry export (walkthrough values, not human-subject data).')
        ]
      })
    ],
    sources: B(['原生 WebGL2 引擎：corridor-stage.mjs（UND3 二进制格式）；LLM 护栏：llm-relay-adapter.mjs；实验统计：study-telemetry.mjs、analyze-study-logs.py。', '全量自动化检查（四大关卡套件 + 138 项 node --test / 214 组检查）通过；待开展真人被试受控实验。'], ['Native WebGL2 ink engine: corridor-stage.mjs (UND3 binary format); LLM guardrails: llm-relay-adapter.mjs; HCI telemetry: study-telemetry.mjs, analyze-study-logs.py.', 'All automated checks (4 stage suites + 138 node --test cases / 214 groups) pass; human-subject evaluation pending.'])
  },
  'deed-visualization': {
    question: B('先让人愿意读，再让空间值得探索。', 'Invite reading before inviting exploration.'),
    cover: B('在线版本的星系俯视截图；下文阅读与尾声画面来自本地开发版。', 'Top-down view from the online version. Reading and ending screenshots below are from the local build.'),
    sections: [
      section('reading-first', ['01 / 无框架渐进加载：先读序章，再按需唤醒 3D', '01 / Progressive loading: read first, wake 3D on demand'], [
        ['六章序章共用一个连续滚动页面，首屏仅加载无框架轻量序章入口（首屏入口脚本压缩至初版内存的 3.8%，由 599.83 kB 降至 23.78 kB，并经构建期静态依赖图审计与 SHA-256 一致性校验）；滚动至末章或主动进入时才按需加载 Three.js 与完整档案。', 'Six chapters share one scrolling document. A framework-free progressive entry cuts initial script footprint to 3.8% of initial memory (599.83 kB → 23.78 kB, backed by build-time dependency auditing and SHA-256 checks), deferring Three.js and the full archive until the reader enters the galaxy.']
      ], {
        metrics: B([['3.8%','首屏入口体积占比'],['18','桌面每帧 Draw Calls'],['66','自动化检查通过']], [['3.8%','Initial script footprint'],['18','Desktop draw calls / frame'],['66','Automated checks passed']]),
        images: [image('deedscape-prelude.png', '本地开发版｜轻量渐进加载的连续六章序章。', 'Local build | Progressive-loaded continuous six-chapter prologue.')]
      }),
      section('one-report', ['02 / 单 Draw Call 实例化星系与可访问阅读路径', '02 / Single draw-call instanced galaxy and accessible reading'], [
        ['464 份源报告（454 种去重文本）合并为单个 InstancedMesh 配合自定义 GLSL 顶点/片元着色器，所有关联连线合并为单一 LineSegments：桌面全场景（含后处理）稳定控制在每帧 18 次绘制调用，移动端进入全屏阅读或尾声时自动休眠（0 绘制）。', '464 source reports (454 distinct texts) are rendered via a single InstancedMesh with custom GLSL shaders and one LineSegments object—holding desktop rendering to 18 draw calls/frame (including post-processing) and sleeping at 0 draws during full-screen mobile reading.'],
        ['螺旋星系为人工编排的阅读空间，集成 Okabe–Ito 色弱安全调色板；阅读方向依据同场次、情绪、视频等显式关系组织，不使用脑电计算叙事相似度。', 'The spiral is an authored reading space using an Okabe–Ito colorblind-safe palette. Explicit reading paths follow session, emotion and video metadata rather than EEG-derived narrative similarity.']
      ], { images: [image('deedscape-reader.png', '本地开发版｜完整报告正文、显式关系阅读路径与可展开的记录依据。', 'Local build | Full report reader, explicit relationship paths and expandable provenance.')] }),
      section('missing-records', ['03 / 464 份报告与 533 份 MAT 文件的无损溯源边界', '03 / Lossless provenance across 464 reports and 533 MAT files'], [
        ['无损溯源管线对 464 份源报告与 533 份原始 MAT 脑电文件执行元数据推断匹配，向读者透明呈现 405 条唯一匹配、39 条多候选歧义与 20 条未匹配边界。后 59 份报告完整可读，绝不伪造 EEG 数值；68 个源编号亦不冒充 68 位独立受试者。', 'A lossless provenance pipeline across 464 dream reports and 533 raw MAT EEG files transparently surfaces 405 unique inferred matches, 39 ambiguous candidates and 20 unmatched records. Those 59 remain readable without fabricated EEG values, and 68 source IDs are not overstated as 68 verified participants.'],
        ['匹配节点尺度使用信号方差，不解释为梦境清晰度或情绪强度；界面示意波形亦不等同于原始脑电重建。', 'Matched-node scale reflects signal variance rather than dream vividness or emotional intensity, and illustrative waveforms are not raw EEG reconstructions.']
      ]),
      section('dawn', ['04 / 读完之后，抵达清晨', '04 / Arriving at dawn'], [
        ['精选路径串联三份相互独立的报告，译文、原文与编者过渡明确区分。全系统通过 66 项自动化检查（含 Raycaster 实例拾取、属性隔离、异步音频竞态与构建依赖审计）。', 'The curated journey links three independent reports while separating translation, source text and editorial transitions. All 66 automated checks—covering Raycaster instance picking, attribute isolation, audio race conditions and bundle dependency audits—pass.']
      ], { images: [image('deedscape-ending.png', '本地开发版｜清晨尾声。', 'Local build | Dawn epilogue.')] })
    ], sources: B(['data_pipeline.py；dream-field.js（InstancedMesh + GLSL）；bootstrap.js；DATA_PROVENANCE.md。', '66 项 JS 自动化检查与 13 项 Python 数据导入测试核对通过。'], ['data_pipeline.py; dream-field.js (InstancedMesh + GLSL); bootstrap.js; DATA_PROVENANCE.md.', 'Verified by 66 JS automated checks and 13 Python ingestion tests.'])
  },
  'ad-tabfusion': {
    question: B('怎样确认模型真的在预测未来？', 'How do we know the model predicts the future?'),
    cover: B('依据 Phase D 时间切分代码与冻结结果制作的验证与校准流程图；仅展示聚合研究指标。', 'Evaluation and calibration diagram derived from Phase D split code and frozen aggregate results.'),
    sections: [
      section('validation', ['01 / 防泄漏时间切分：在看测试集之前冻结全部选择', '01 / Leakage-free temporal split: freeze all choices before testing'], [
        ['面向 TADPOLE / ADNI 纵向多模态临床数据，按每位受试者首次有效就诊时间实施严格的受试者级隔离切分：训练集 1,215 人（70%）、验证集 260 人（15%）、锁定时间测试集 262 人（15%，其中 232 位可配对受试者构成 893 对纵向随访转移记录）。同一受试者绝不跨集合，未来随访绝不进入特征。', 'On longitudinal TADPOLE/ADNI clinical tables, subjects are ordered by first eligible visit under strict subject-level temporal isolation: Train 1,215 (70%), Validation 260 (15%) and Locked Test 262 subjects (15%, containing 893 longitudinal transition pairs across 232 paired subjects). No subject crosses splits and no future visit enters features.'],
        ['模型选择、等渗回归校准器与选择性拒识阈值（τ = 0.7431）全部在验证集上选定并冻结，锁定测试集仅做一次性评估：取得 Macro F1 0.881、ROC-AUC OvR 0.958。项目同时扩展了 CUDA XGBoost、PyTorch MLP / FT-Transformer 与双语只读审计看板。', 'Model family, isotonic calibrator and abstention threshold (τ = 0.7431) are selected and frozen on validation data before a single locked test, reaching Macro F1 0.881 and ROC-AUC OvR 0.958, with extensions for CUDA XGBoost, PyTorch MLP/FT-Transformer and a read-only audit dashboard.']
      ], { metrics: B([['0.881','锁定测试 Macro F1'],['0.958','ROC-AUC OvR'],['262 / 893','测试受试者 / 记录对']], [['0.881','Locked-test Macro F1'],['0.958','ROC-AUC OvR'],['262 / 893','Test subjects / pairs']]), images: [image('ad-timeline.svg', 'TADPOLE/ADNI 受试者级时间切分（1,215 / 260 / 262 人）与验证集冻结评估流程。', 'TADPOLE/ADNI subject-level temporal split (1,215 / 260 / 262 subjects) and validation-frozen evaluation pipeline.')] }),
      section('diagnosis', ['02 / 转移感知进展建模：基线诊断与时间跨度贡献了多少', '02 / Transition-aware modeling: what baseline state and horizon add'], [
        ['联合建模基线诊断状态与 6–60 个月连续预测跨度。同验证集消融显示：Macro F1 从纯静态特征的 0.645 提升至加入当前诊断的 0.810，叠加预测时间跨度后达 0.820（合计 +0.175 F1 验证消融增益）；验证消融与锁定测试指标严格分开报告。', 'Jointly modeling baseline diagnosis and 6–60 month continuous forecast horizons lifts validation Macro F1 from 0.645 (features only) to 0.810 (+ current diagnosis) and 0.820 (+ forecast horizon, a +0.175 F1 validation ablation gain), reported separately from locked-test scores.']
      ], { images: [image('ad-ablation.png', 'Phase D｜验证集转移输入消融（+0.175 Macro F1）。', 'Phase D | Validation transition-input ablations (+0.175 Macro F1).')] }),
      section('progression', ['03 / MCI 转化预测：把预测窗口与样本量一起读', '03 / MCI conversion: read horizon together with sample size'], [
        ['在锁定时间测试集上，24 个月与 36 个月窗口的 MCI-to-AD 转化预测 ROC-AUC 分别达到 0.797（n = 53）与 0.804（n = 44）。48 个月窗口受试者仅 22 人，保留为探索性解释；负标签要求充足随访观察，随访不足者按删失处理。', 'On the locked temporal test set, 24- and 36-month MCI-to-AD conversion ROC-AUC reaches 0.797 (n = 53) and 0.804 (n = 44). The 48-month horizon has only 22 subjects and remains exploratory; negative labels require sufficient follow-up, with shorter observation censored.']
      ], { images: [image('ad-horizons.png', '锁定时间测试｜6–60 个月跨度下的转化风险与样本量。', 'Locked temporal test | Conversion risk alongside sample size across 6–60 month horizons.')] }),
      section('coverage', ['04 / 等渗概率校准与选择性拒识（τ = 0.7431）', '04 / Isotonic calibration and selective abstention (τ = 0.7431)'], [
        ['应用验证集选定的等渗回归校准后，锁定测试集 Log Loss 由 0.373 降至 0.352，期望校准误差（ECE）由 0.047 降至 0.039。基于验证集冻结阈值（τ = 0.7431）对高不确定性样本实施选择性拒识，在 81.1% 覆盖率（724 / 893 对）下将保留子集 Macro F1 提升至 0.926（错误率降至 7.3%）。', 'Isotonic calibration reduces locked-test Log Loss from 0.373 to 0.352 and ECE from 0.047 to 0.039. Applying the validation-frozen confidence threshold (τ = 0.7431) retains 81.1% of test pairs (724 / 893), elevating Macro F1 to 0.926 (7.3% error) by abstaining on high-uncertainty cases.'],
        ['外部随访集 D4 因早期阶段已访问，在只读审计看板中明确标注为“事后探索性回放”，不冒充独立确认集；公开页面仅展示聚合指标，不包含个体参与者数据。', 'Because external set D4 was accessed earlier, the read-only audit dashboard labels it as exploratory post-hoc replay rather than independent confirmation; only aggregate metrics are published.']
      ], { metrics: B([['0.039','校准后 ECE（原 0.047）'],['81.1%','选择性保留覆盖率'],['0.926','保留子集 Macro F1']], [['0.039','Calibrated ECE (from 0.047)'],['81.1%','Selective coverage'],['0.926','Retained Macro F1']]), images: [image('ad-coverage.png', '风险—覆盖率曲线｜冻结阈值 τ = 0.7431 对应 81.1% 实际覆盖率与 0.926 Macro F1。', 'Risk–coverage curve | Frozen threshold τ = 0.7431 yields 81.1% test coverage and 0.926 Macro F1.')] })
    ], sources: B(['Phase D 冻结报告、temporal_validation / uncertainty CSV 与双语只读审计看板；CUDA XGBoost / PyTorch FT-Transformer 扩展层。', '切分定义：src/phase_d/temporal_split.py。'], ['Phase D frozen report, temporal_validation / uncertainty CSVs, read-only audit dashboard and CUDA XGBoost / PyTorch FT-Transformer extensions.', 'Split definition: src/phase_d/temporal_split.py.'])
  },
  'academic-dandelion': {
    question: B('从一位学者出发，怎样追踪合作关系与研究成果？', 'How can you trace a scholar’s collaborations and research outputs?'),
    cover: B('封面取自同济版图谱快照，按 igraph 布局坐标离线绘制，隐去学者姓名。快照含 3,310 个节点与 12,073 条合作边。', 'The cover is an offline rendering of the Tongji network snapshot using its igraph coordinates, with names omitted. The snapshot contains 3,310 nodes and 12,073 collaboration edges.'),
    sections: [
      section('search-flow', ['01 / 围绕单一浏览任务串联 5 类异构学术成果', '01 / One browsing flow across five scholarly output types'], [
        ['同济版收录 3,545 份学者档案及论文、专著、专利、奖项、项目五类异构学术成果。访客从全文或拼音搜索一位学者开始，按院系、年份或成果量筛选合作拓扑，再下钻查看具体成果详情。', 'The Tongji platform integrates 3,545 scholar profiles across papers, books, patents, awards and projects. Visitors search by name or pinyin, filter collaborations by faculty, year or output volume, and drill into individual records.']
      ], { steps: B(['全文 / 拼音检索','院系与年份筛选','聚焦合作网络','下钻五类成果'], ['Full-text / pinyin search','Faculty & year filters','Focus network','Inspect 5 output types']) }),
      section('pipeline', ['02 / 虚拟边预引导力导向布局与“蒲公英”球冠几何映射', '02 / Virtual-edge graphopt layout and 3D dandelion crown mapping'], [
        ['针对低度数节点（Degree < 5）在力导向图中易离散漂移的问题，后端基于 igraph 先按同学科/院系注入零权虚拟边引导聚拢，完成 10,000 轮 graphopt 迭代收敛后再剔除虚拟边，兼顾学科聚类可读性与真实合作拓扑。', 'To keep low-degree scholars (degree < 5) from drifting to the periphery, the igraph pipeline injects zero-weight intra-faculty virtual edges before running 10,000 graphopt iterations, then strips virtual edges after convergence to preserve true collaboration topology.'],
        ['微观层面将每位学者的历年成果数量与年份分布映射为三维球面极角坐标（蒲公英冠层），并通过 MySQL → Elasticsearch 六索引同步 + Redis 热数据缓存 → Flask API → React / Three.js 联动响应。', 'At the individual level, longitudinal outputs map onto 3D spherical polar coordinates (dandelion crowns), served through MySQL → six-index Elasticsearch sync + Redis hot caching → Flask APIs → React / Three.js.']
      ], { steps: B(['虚拟边预引导 igraph','三维球冠坐标映射','ES + Redis + Flask','React / Three.js 漫游'], ['Virtual-edge igraph','3D spherical crown','ES + Redis + Flask','React / Three.js view']) }),
      section('versions', ['03 / 两个院校版本与展示范围说明', '03 / Two campus versions and scope notes'], [
        ['我参与了同济 iDVxLab 版本的图谱布局、数据处理、接口与交互开发。同济版的 3,545 份档案来自学者名录。封面使用另一份图谱快照，其中 2,615 个节点有合作边，695 个是孤立节点。', 'I worked on graph layout, data processing, APIs and interactions with the Tongji iDVxLab team. The 3,545 profiles come from the scholar catalog. In the separate snapshot used for the cover, 2,615 nodes have at least one collaboration link and 695 are isolated.'],
        ['港科大版提供教授检索、论文与专利管理及多维统计视图，独立维护本校数据。这里的档案数和图谱统计均只涉及同济版。', 'The HKUST version provides faculty search, paper and patent management, and statistical views over its own records. All counts shown here refer to Tongji.']
      ])
    ], sources: B(['同济版名录与图谱快照来自 all_teachers.json 和 network_workunit.json。布局和交互见 network_workunit.py、network_new.py 与 nw_3d.js。港科大版见 README 与 api_routes.py。'], ['Tongji catalog and snapshot from all_teachers.json and network_workunit.json. Layout and interaction in network_workunit.py, network_new.py and nw_3d.js. HKUST scope from the README and api_routes.py.'])
  },
  'shield-rl': {
    question: B('策略想向右走，形式化盾牌与学习式监督器分别会做什么？', 'The policy wants to move right. What do formal shields and learned monitors do?'),
    cover: B('静态网格机制示意，用于解释前置动作掩码介入位置。', 'Static-grid mechanism diagram illustrating where proactive action masking intervenes.'),
    sections: [
      section('action-demo', ['01 / 无概率最大不动点合成与三处前置安全掩码', '01 / Greatest fixed-point synthesis and proactive masking'], [
        ['平台将完全可观测安全博弈（AAAI-18）与 POMDP 信念支持图可达-规避合成（AAAI-23）统一归约为无概率纯函数式最大不动点求解器（纯 Python/NumPy 秒级求解并附闭包断言，无需外部重量级模型检验器）。', 'Fully observable safety games (AAAI-18) and POMDP belief-support reach-avoid synthesis (AAAI-23) are unified into a probability-free functional greatest fixed-point solver in pure Python/NumPy—completing synthesis in seconds with fixed-point closure assertions and zero external model-checker dependencies.'],
        ['运行时在候选动作空间、Logit/Q 值 arg max 与 ε-探索采样三处前置注入安全掩码（禁止动作置 −∞），配合双更新信用分配避免惩罚错位。下方交互示意展示了前置屏蔽的介入位置。', 'At runtime, −∞ safety masks are injected proactively across candidate sets, logit/Q-value arg max and ε-exploration with dual-update credit assignment. Toggle the shield below to inspect where intervention occurs.']
      ], { widget: 'shield' }),
      section('fidelity', ['02 / 保真度阶梯审计：神经监督器在哪里犯错', '02 / Fidelity-ladder audit: where neural monitors fail'], [
        ['以精确不动点盾牌为真值基准，对规则、前瞻与神经监督器开展全状态-动作对穷举静态审计与在策略访问加权动态审计。在 9×9（1,400 对）与 15×9（29,568 对）网格中，神经监督器误报安全率仅 0.43% 与 0.79%，但全部误报安全状态 100% 集中于障碍物邻接边界。', 'Exhaustive static and on-policy visitation-weighted audits against exact shields reveal that neural monitors achieve very low false-safe rates—0.43% in 9×9 (1,400 pairs) and 0.79% in 15×9 (29,568 pairs)—yet 100% of false-safe errors concentrate at obstacle boundaries, where reward optimization most frequently visits.']
      ], {
        metrics: B([['0.43% / 0.79%','网格神经误报安全率'],['100%','误差集中于障碍边界'],['89','不变式与性质测试通过']], [['0.43% / 0.79%','Grid neural false-safe rate'],['100%','Errors at obstacle boundaries'],['89','Property tests passed']]),
        images: [image('shield-fidelity.png', 'R1 保真度审计｜访问加权误报安全质量 vs. 每万步违规次数（点击查看原尺寸）。', 'R1 fidelity audit | Visitation-weighted false-safe mass vs. violations per 10,000 steps (click for full size).')]
      }),
      section('assumptions', ['03 / 跨四类环境验证与形式化假设边界', '03 / Validation across four environments and formal scope'], [
        ['跨 4 类环境通过 89 项不变式与性质测试：水箱水位控制违规率由未屏蔽基线的 79.7%–92.1% 降至 0.0%（神经监督器在 1,188 对状态-动作上零误差模仿精确盾牌）；POMDP 网格（8 种子 × 500 幕）常开信念支持盾牌实现 0 碰撞（无盾基线 1,325 次），并复现平滑退出（67 次）显著优于骤停（204 次）。', 'Across 4 environments and 89 property tests: water-tank violations drop from 79.7%–92.1% to 0.0% (with exact neural imitation across all 1,188 state–action pairs); POMDP belief-support shielding reaches 0 collisions over 8 seeds × 500 episodes (vs. 1,325 unshielded), and smooth switch-off (67) outperforms abrupt termination (204).'],
        ['连续简化自动驾驶中，前瞻监督器将碰撞率由 81.1% 压降至 3.1%（回报由 37.5 升至 118.1），因采用有限步近似物理模型仍保留非零残余碰撞——精确盾牌的零违规保证严格依赖给定转移支持模型与运行时信念跟踪假设。', 'In continuous simplified driving, lookahead shielding cuts collisions from 81.1% to 3.1% (lifting return from 37.5 to 118.1), retaining nonzero residual crashes under an approximate kinematic model—illustrating that zero-violation guarantees hold strictly within the supplied transition-support model.']
      ], { images: [image('shield-driving-crashes.webp', '连续简化驾驶跨种子实验（均值 ± 95% CI）｜前瞻屏蔽将碰撞率由 81.1% 压降至 3.1%。', 'Simplified continuous driving across seeds (mean ± 95% CI) | Lookahead shielding cuts crashes from 81.1% to 3.1%.')] })
    ], sources: B(['shield_synthesis/（统一最大不动点求解器）；analysis/r1_fidelity_analysis.py；89 项 pytest 性质测试套件。'], ['shield_synthesis/ (unified greatest fixed-point solver); analysis/r1_fidelity_analysis.py; 89-test property suite.'])
  },
  ts2r: {
    question: B('报告中的这句话，来自哪一段信号？', 'Which part of the signal supports this sentence?'),
    cover: B('依据 NASA B0005 第 168 周期分窗遥测与跨电芯审计结果制作的语义回溯示意。', 'Traceable reporting overview derived from NASA B0005 cycle-168 sliding-window telemetry and cross-cell audit results.'),
    sections: [
      section('report-example', ['01 / 50 点滑窗形态映射：从一句话回到实测区间', '01 / 50-point sliding-window mapping: trace each sentence to measurements'], [
        ['将 NASA 锂电多通道老化数据（B0005 / B0006 / B0007 共 504 个放电周期）按 50 点滑窗量化趋势、均值、极值与相对时间位置，生成逐句可回溯的双语语义报告。点选下方任一语句即可定位对应测量区间与触发规则。', 'Multi-channel NASA battery aging telemetry (504 discharge cycles across B0005, B0006 and B0007) is segmented via a 50-point sliding window to quantify trends, extrema and timing into sentence-traceable bilingual reports. Select a statement below to highlight its measured interval and rule.']
      ], { widget: 'signal' }),
      section('prediction', ['02 / 只读报告，能预测下一段风险吗？', '02 / How well do reports alone predict risk?'], [
        ['用 B0005 和 B0006 训练、在 B0007 上测试，再交换训练与测试电芯。每次放电结束后，分别预测未来 1、5、10 个周期内是否出现温度或健康状态风险。预测输入排除了诊断结论、容量和健康状态（SOH）。', 'I trained on B0005 and B0006 and tested on B0007, then reversed the split. At the end of each discharge, the models predicted temperature or battery health risks over the next 1, 5 or 10 cycles. Prediction inputs excluded diagnoses, capacity and state of health (SOH).'],
        ['仅用报告的模型在 6 组配置中有 5 组 F1 高于仅用 63 维数值特征的基线。例外是用 B0007 测试、预测未来 5 个周期时，报告模型的 F1 为 0.761，数值基线为 0.775。报告保留了窗口统计量和发生时间，二者的差异不能单独归因于语言表达。', 'The report-only model scored higher F1 than the 63-feature numeric baseline in five of six settings. The exception was the five-cycle forecast on B0007, where F1 was 0.761 for reports and 0.775 for numbers. Reports also encode local statistics and timing, so this comparison cannot isolate the effect of language.']
      ], {
        images: [image('ts2r-standalone.svg', '单独训练的两个模型在相同测试周期上的 F1。每行对应一个训练方向，每列对应一个预测时域。', 'Test F1 for two separately trained models. Each row is a train/test split and each column a forecast horizon.')]
      }),
      section('negative-result', ['03 / 给融合模型加入报告，F1 有提高吗？', '03 / Does adding reports improve fusion F1?'], [
        ['保持网络宽度、训练样本和优化设置一致，对比完整的自适应门控模型与移除报告分支的版本。加入报告后，6 组配置的 F1 均下降，降幅为 2.37 至 13.50 个百分点。以 B0007 上的单周期预测为例，F1 从 0.674 降至 0.539。', 'I compared adaptive gating with and without the report branch, matching network width, training samples and optimization. Adding reports lowered F1 by 2.37 to 13.50 percentage points across the six settings. For the one-cycle forecast on B0007, F1 fell from 0.674 to 0.539.'],
        ['这次评估只用了三块电池和一个固定随机种子。相邻周期相关，预测区间也有重叠。六组结果只能描述这次观察，未做统计显著性检验。', 'The evaluation used three cells and one fixed random seed. Adjacent cycles are correlated and forecast windows overlap. These six comparisons are descriptive. No statistical significance test was performed.']
      ], {
        metrics: B([['5 / 6','仅用报告的 F1 高于纯数值基线'],['0 / 6','融合模型加入报告后 F1 提高'],['3','电芯 · 单一随机种子']], [['5 / 6','Higher F1 for reports alone vs. numbers alone'],['0 / 6','Higher F1 after adding reports to fusion'],['3','Cells · one random seed']]),
        images: [image('ts2r-matched-ablation.svg', '匹配消融。每组左侧移除报告分支，右侧保留报告分支。下方标出两者的 F1 差值。', 'Matched ablation. Each pair shows the model without reports on the left and with reports on the right. Labels below show the change in F1.')]
      })
    ], sources: B(['nasa_report.md、final_experiment_summary.md、adaptive_results.csv、adaptive_ablation.csv 和 matched_ablation_deltas.csv。'], ['nasa_report.md, final_experiment_summary.md, adaptive_results.csv, adaptive_ablation.csv and matched_ablation_deltas.csv.'])
  },
  vidi: {
    question: B('一场网球训练，怎样变成一枚可以收藏的徽章？', 'How does a tennis session become a collectible badge?'),
    cover: B('三条示例训练记录，三枚标准款徽章。图案由 Vidi 的 Rust 生成器离线导出。', 'Three sample sessions, each shown as a standard badge exported from Vidi’s Rust generator.'),
    sections: [
      section('badge-examples', ['01 / 比较三次训练', '01 / Compare three sessions'], [
        ['切换下方记录，观察徽章的丝带、视角和环绕球面的轨道。三次训练使用相同的时间戳、色调和装饰，多项运动指标一起变化。网页展示已生成的标准款样例。', 'Switch sessions to compare the ribbons, viewing angle and orbital rings. The examples share a timestamp, palette and decoration. Several training metrics change together. Each preview is a pre-generated standard badge.']
      ], { widget: 'badges' }),
      section('visual-rules', ['02 / 拍数怎样影响图案？', '02 / What does shot count change?'], [
        ['比较第 2 枚和第 3 枚徽章。1,200 拍时，生成器绘制一条环绕球面的轨道。超过 1,200 拍时，它会补上第二条轨道。拍数还参与决定丝带条数，时长影响主丝带宽度，球的平均轨迹顶点高度影响 S 形曲线的起伏。平均球速和峰值心率分别参与计算水平和俯仰视角。', 'Compare the orbital rings in examples 2 and 3. At 1,200 shots there is one ring. Above 1,200 there are two. Shot count also affects the number of ribbons, duration affects the width of the main strands and average apex height affects their bends. Average speed and peak heart rate influence camera yaw and pitch.'],
        ['Rust 生成器用 SHA-256 把时间戳、五项训练指标和视觉选项转换成种子，让相同输入重现相同图案。它在球面上构建多层 S 形丝带，透视投影后将面片从远到近排列，再以 7,800 个面片为目标预算进行压缩，交给前端绘制 SVG。', 'The Rust generator uses SHA-256 to derive a repeatable seed from the timestamp, five training metrics and visual settings. It builds layers of S-shaped ribbons on a sphere, projects them into perspective, sorts panels back to front and compresses the geometry with a target budget of 7,800 panels for SVG rendering.']
      ]),
      section('collection', ['03 / 从三款候选中选一枚收藏', '03 / Pick one of three designs to keep'], [
        ['在 Windows 和 Android 应用中，提交一条训练记录会同时生成标准、炫彩和黑曜三款。用户可以预览三款，选一枚保存在本机，之后在收藏页按款式筛选。', 'In the Windows and Android apps, each session produces standard, iridescent and obsidian options together. Players can preview all three, save one on their device and filter the collection by style.']
      ], { steps: B(['记录训练','生成三维丝带','预览三款','选择并收藏'], ['Record session','Build 3D ribbons','Preview three styles','Save one locally']) })
    ], sources: B(['badge.rs 中的 generate_parametric_3d_badge 负责几何生成。main.tsx 中的 handleSubmit、BadgeMark 和 handleSaveSelected 负责预览、绘制和收藏。'], ['Geometry comes from generate_parametric_3d_badge in badge.rs. Preview, rendering and collection use handleSubmit, BadgeMark and handleSaveSelected in main.tsx.'])
  }
};
