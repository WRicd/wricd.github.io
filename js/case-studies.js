// Curated from local source documents on 2026-11-12. Image lineage is in the media manifest.
const B = (zh, en) => ({ zh, en });
const image = (file, zh, en) => ({ src: `assets/images/cases/${file}`, caption: B(zh, en) });
const section = (id, title, body, extra = {}) => ({ id, title: B(...title), body: body.map(([zh, en]) => B(zh, en)), ...extra });

export const caseStudies = {
  undelivered: {
    question: B('一张现场照片，怎样改变一条判断？', 'How can one field photograph change a claim?'),
    cover: B('苏州河邮政建筑实拍；案例中的原型画面为虚构调查界面。', 'Field photograph of the postal building by Suzhou Creek. Prototype screens in this case depict a fictional investigation.'),
    sections: [
      section('letter', ['01 / 一封尚未寄出的信', '01 / A letter not yet sent'], [
        ['来信要求修复一个失效地址，却没有要求玩家先相信它。开场把“记录可能出错”变成一个可以采取行动的问题。下面是原型的虚构来信摘录，以及用于演示与受控实验的前端原型工作台。', 'The letter asks for a broken address to be repaired without asking the reader to trust its account. The opening turns a questionable record into an actionable problem. Below are a fictional excerpt from the prototype and the frontend bench used for demos and controlled study sessions.']
      ], {
        widget: 'letter',
        images: [image('undelivered-showcase.webp', '前端原型演示台｜支持切换双人交接 × 含实拍（C1）、单人双视角（C3）、纯文本对照（C4）与核验练习室，右侧为 390×844 实时可交互手机视口。', 'Frontend prototype bench | Switches between paired handover + field photos (C1), single-player dual-role (C3), text-only baseline (C4) and the verification lab alongside a live 390×844 mobile viewport.')]
      }),
      section('field-chain', ['02 / 看见、标记，再限定说法', '02 / Observe, mark, then limit the claim'], [
        ['选择一个不会泄露主线答案的旁页：“这把尺量的是什么”。修复者在实拍上标出用途牌面；审校者区分照片直接可见的内容与尚不能证明的推论。', 'A spoiler-light side investigation asks: “What does this scale measure?” The restorer marks its label in a field photograph; the reviewer separates visible information from unsupported inference.'],
        ['牌面支持“通航净高标尺”。它没有给出河底位置，因此不能直接推出当天水深。调查以一条修订后的有限判断收束，再回到主线。', 'The sign identifies a navigation-clearance gauge. It does not locate the riverbed, so its reading cannot establish water depth. A bounded, revised claim closes the investigation and returns the player to the main route.']
      ], {
        images: [
          image('undelivered-clearance.jpg', '实地观察｜2026-11-03；图中标尺测量对象为通航净高。', 'Field observation | 2026-11-03. The gauge concerns navigational clearance.'),
          image('undelivered-p01-desktop.webp', '前端原型｜P-01 桌面视图：邮政建筑实拍、四川路桥导视与桥头铜浮雕方位对照。', 'Frontend prototype | P-01 desktop view pairing postal-building photos, bridge signage and bronze-relief orientation checks.')
        ],
        steps: B(['观察照片', '修复者标记', '审校者限定依据', '交换与修订', '保留判断或分歧'], ['Observe', 'Restorer marks', 'Reviewer checks scope', 'Exchange and revise', 'Retain a claim or disagreement'])
      }),
      section('two-roles', ['03 / 两种角色，不是同一道题做两次', '03 / Two roles, two readings'], [
        ['两位角色先保留各自的材料和判断，再交换摘录、提出质疑并修订。共同确认需要真实的协作条件；“未知”和保留分歧也可以继续。', 'Each role first retains its own materials and judgment, then exchanges excerpts, challenges a claim and revises. Joint confirmation has explicit conditions; uncertainty and disagreement remain valid ways forward.'],
        ['调查轨迹把材料、行动和判断串起来。玩家可以从关键行动前另起试读，再返回原记录；后续证据不会被带回更早的分支。', 'The investigation history connects materials, actions and judgments. Readers can branch from before a key action and return to the original record; later evidence is not carried back into earlier branches.']
      ], {
        images: [
          image('undelivered-evidence-desk.webp', '前端原型｜P-03 移动端证据工作台：针对待核对说法标注“支持／冲突／尚不能证明”三态关系；档案属于虚构材料。', 'Frontend prototype | P-03 mobile evidence desk: tagging excerpts as supporting, conflicting or insufficient against a target claim. Archives are fictional.'),
          image('undelivered-history.png', '前端原型｜因果回看与分支试读。', 'Frontend prototype | Causal history and branch rereading.')
        ]
      }),
      section('route', ['04 / 一条路线，三种调查侧重', '04 / One route, three investigative lenses'], [
        ['西藏路桥 → 浙江路桥 → 福建路桥 → 山西路桥 → 河南路桥 → 四川路桥／邮政 → 乍浦路桥 → 外白渡桥 → 外滩源。遗存与记忆、桥梁与建筑、自然与共生共享八桥六段的连续路线。', 'Tibet Road Bridge → Zhejiang Road Bridge → Fujian Road Bridge → Shanxi Road Bridge → Henan Road Bridge → Sichuan Road Bridge / Post → Zhapu Road Bridge → Waibaidu Bridge → Rockbund. Memory, built space and ecology share one continuous route.'],
        ['从开场、P01—P04 到四结局的完整流程已接通，结局附单逐项回指空间与档案依据。现场照片、虚构档案与独立演练分别标注；照片核对不冒充玩家到场记录，申请、受理、执行与公开也分别保留。', 'The full arc from opening and P01–P04 to all four endings is connected, with ending schedules pointing back to spatial and archival evidence item by item. Field photos, fictional archives and independent training are labeled separately; photo review never poses as a player’s field visit, and request, acceptance, execution and publication remain distinct states.']
      ], {
        images: [
          image('undelivered-river-atlas.webp', '前端原型｜八桥六段苏州河矢量拓扑地图与 P-01 沿河实地影像索引。', 'Frontend prototype | Eight-bridge Suzhou Creek vector topology map and P-01 riverside photo index.'),
          image('undelivered-ending-seal.webp', '前端原型｜终章“重新编址”朱印与逐项回查依据的河岸空间修复附单。', 'Frontend prototype | Ending C “Re-addressing” seal and itemized riverside spatial repair schedule.')
        ]
      }),
      section('study-design', ['05 / 从可玩原型到受控实验', '05 / From playable prototype to controlled study'], [
        ['原型内置独立的实验会话抽屉，可在同设备双人交接与单人双视角、含实景照片核验与纯文本对照之间构成 2×2 条件，导出阅读时长、摘录命中、角色切换、质疑修订与分支试读的结构化 JSON / CSV 日志，并与正式玩家存档隔离。', 'An isolated study-session drawer configures a 2×2 design crossing collaboration mode (paired handover vs. solo dual-role) with evidence modality (field-photo verification vs. text-only), exporting structured JSON/CSV telemetry on reading time, excerpt hits, role switches, challenges and branch rereads separately from normal player saves.']
      ], {
        images: [image('undelivered-telemetry.webp', '前端原型｜HCI 实验会话配置与 JSON / CSV 行为指标导出抽屉（图中数值为本地走查示例，非真人被试数据）。', 'Frontend prototype | HCI study-session drawer with JSON/CSV behavioral telemetry export (numbers shown are from a local walkthrough, not human-subject data).')]
      })
    ],
    sources: B(['开发计划：2026-11-20；版本标记 0.21，25 张实拍展示图、双角色非对称动作与 HCI 实验日志导出已接入并通过自动化测试，待开展真人受控用户实验。', '实地照片与路线调整；river-content.mjs、investigation-content.mjs、HCI受控实验主试手册.md。'], ['Development plan: 2026-11-20; version 0.21 with 25 field photos, asymmetric two-role actions and HCI study telemetry export connected and covered by automated tests; human-subject evaluation pending.', 'Field-photo audit; river-content.mjs, investigation-content.mjs and HCI study manual.'])
  },
  'deed-visualization': {
    question: B('先让人愿意读，再让空间值得探索。', 'Invite reading before inviting exploration.'),
    cover: B('在线版本的星系俯视截图；下文阅读与尾声画面来自本地开发版，版本可能不同。', 'Top-down view from the online version. Reading and ending screenshots below are from the local development version and may differ from the release.'),
    sections: [
      section('reading-first', ['01 / 为什么先读，再进入三维空间', '01 / Why reading comes before 3D'], [
        ['六章序章共用一个连续滚动页面，让访客先接触报告中的语言。进入星系是最后一次滚动带来的空间转换；可以回看，也可以跳过。', 'Six chapters share one continuous scrolling document, introducing the language of the archive first. The final scroll changes the experience into a galaxy; readers can return or skip ahead.']
      ], { images: [image('deedscape-prelude.png', '本地开发版｜连续序章。', 'Local development version | Continuous prologue.')] }),
      section('one-report', ['02 / 每个光点，都通向一份具体报告', '02 / Every point opens a specific report'], [
        ['464 份源报告对应 464 个节点，其中包含 454 种不同原始文本。点击后以完整正文为中心，来源和关联记录在需要时展开。', '464 source report rows become 464 nodes, containing 454 distinct original texts. Opening a point centers the full report, with provenance and related records available on demand.'],
        ['螺旋星系是人为编排的艺术空间，不是力导向图或脑区地图。阅读方向依据源场次、情绪、视频等明确关系，脑电不被用来计算叙事相似度。', 'The spiral is an authored artistic space, not a force-directed graph or a brain map. Reading directions use explicit session, emotion or video relationships; EEG does not score narrative similarity.']
      ], { images: [image('deedscape-reader.png', '本地开发版｜完整正文与可展开的记录依据。', 'Local development version | Full report and expandable record provenance.')] }),
      section('missing-records', ['03 / 让缺失和歧义仍然可见', '03 / Keep uncertainty visible'], [
        ['405 份报告存在唯一元数据推断匹配；39 份有多个候选，20 份未匹配。后 59 份仍然可以阅读，但不补造 EEG 数值。68 个源编号也不被解释成 68 位参与者。', '405 reports have a unique inferred metadata match; 39 have multiple candidates and 20 are unmatched. Those 59 remain readable without fabricated EEG values. The 68 source IDs are not interpreted as 68 participants.'],
        ['匹配节点的大小使用信号方差，不能解释成梦境清晰度或情绪强度。界面的示意波形也不等于原始 EEG 重建。', 'Matched-node size uses signal variance, which does not measure dream vividness or emotional intensity. Illustrative waveform animation is not a reconstruction of the recorded EEG.']
      ]),
      section('dawn', ['04 / 读完之后，抵达清晨', '04 / Arriving at dawn'], [
        ['精选路径串联三份相互独立的报告，译文、原文与编者过渡明确区分。早餐报告后可主动进入连续尾声，也能继续探索。', 'The selected journey connects three independent reports, separating translation, source text and editorial transitions. After the breakfast report, readers can choose the continuous epilogue or keep exploring.'],
        ['精选尾声已在本地实现。首次观众测试、真实设备性能和线上发布版本仍需进一步验证；这里的截图不替代现场运行验收。', 'The selected epilogue is implemented locally. First-time audience studies, real-device performance and the online release still need verification; these screenshots are not a runtime acceptance test.']
      ], { images: [image('deedscape-ending.png', '本地开发版｜清晨尾声。', 'Local development version | Dawn epilogue.')] })
    ], sources: B(['DATA_PROVENANCE.md；DEVELOPMENT_STATUS.md；ending-journey.js。', '数据口径与当前本地实现核对：2026-11-12。'], ['DATA_PROVENANCE.md; DEVELOPMENT_STATUS.md; ending-journey.js.', 'Local implementation and data scope checked on 2026-11-12.'])
  },
  'ad-tabfusion': {
    question: B('怎样确认模型真的在预测未来？', 'How do we know the model predicts the future?'),
    cover: B('依据 Phase D 划分代码与冻结结果制作的验证流程图；展示聚合结果。', 'Evaluation diagram derived from Phase D split code and frozen aggregate results.'),
    sections: [
      section('validation', ['01 / 在看测试结果之前，冻结选择', '01 / Freeze decisions before testing'], [
        ['按每位受试者首次有效源访视日期排序：最早 70% 用于训练，接下来的 15% 用于验证，最后 15% 作为锁定时间测试。同一受试者不能跨集合。', 'Subjects are ordered by first eligible source-visit date: earliest 70% for training, next 15% for validation and latest 15% for locked temporal testing. A subject cannot cross splits.'],
        ['模型、校准器和置信度阈值只在验证集选择。冻结的梯度提升基线在 232 位受试者、893 对记录上取得 Macro F1 0.881；这组数字不属于后续可选的深度模型扩展。', 'Models, calibrators and confidence thresholds are selected on validation data only. The frozen gradient-boosting baseline reaches Macro F1 0.881 on 893 pairs from 232 subjects. These numbers do not describe the optional deep-model extensions.']
      ], { metrics: B([['0.881','Macro F1'],['232','测试受试者'],['893','测试记录对']], [['0.881','Macro F1'],['232','Test subjects'],['893','Test pairs']]), images: [image('ad-timeline.svg', '按受试者首次有效访视日期排序；验证集选择完成后，进入锁定时间测试。', 'Order subjects by first eligible visit; complete validation selection before the locked temporal test.')] }),
      section('diagnosis', ['02 / 当前诊断贡献了多少', '02 / What does the current diagnosis contribute?'], [
        ['验证集消融从仅特征的 0.645，到加入当前诊断的 0.810，再到加入预测时域的 0.820。主要增益来自当前诊断；这些是验证集结果，不能与锁定测试成绩混为一组。', 'Validation ablations move from 0.645 with features only to 0.810 with current diagnosis and 0.820 with diagnosis plus forecast horizon. Current diagnosis supplies the main gain. These are validation results, not locked-test scores.']
      ], { images: [image('ad-ablation.png', 'Phase D｜验证集输入消融；不同输入设置也可能选择不同模型。', 'Phase D | Validation input ablations; different input sets may select different models.')] }),
      section('progression', ['03 / 预测窗口与样本量一起读', '03 / Read horizon together with sample size'], [
        ['MCI 进展预测在 24 个月窗口的 ROC-AUC 为 0.797（n=53），36 个月为 0.804（n=44）。48 个月只有 22 位受试者，保留探索性解释。负标签要求足够随访，不足者作删失处理。', 'MCI-progression ROC-AUC is 0.797 at 24 months (n=53) and 0.804 at 36 months (n=44). The 48-month estimate has only 22 subjects and remains exploratory. Negative labels require sufficient follow-up; insufficient observation is censored.']
      ], { images: [image('ad-horizons.png', '锁定时间测试｜按预测时域分别解释样本量与表现。', 'Locked temporal test | Interpret performance alongside sample size at each horizon.')] }),
      section('coverage', ['04 / 更高的分数，覆盖了多少人', '04 / Better scores, at what coverage?'], [
        ['验证集冻结的阈值保留 724 / 893 对测试记录，实际覆盖率 81.1%，保留子集 Macro F1 为 0.926，错误率为 7.3%。其余记录被弃权；更高分数对应更小的覆盖范围。', 'The validation-frozen threshold retains 724 of 893 test pairs: 81.1% coverage, Macro F1 0.926 and 7.3% error in the retained subset. Other pairs are abstained from; the higher score comes with lower coverage.'],
        ['D4 已在早期阶段访问，因此只标为探索性事后回放，不能作为独立确认性验证。项目属于回顾性研究软件，公开展示仅使用聚合指标。', 'D4 was accessed earlier, so its replay is exploratory and post-hoc, not independent confirmatory validation. This is retrospective research software; the public case contains aggregate metrics only.']
      ], { metrics: B([['81.1%','实际覆盖率'],['0.926','保留子集 Macro F1']], [['81.1%','Observed coverage'],['0.926','Retained-subset Macro F1']]), images: [image('ad-coverage.png', '风险—覆盖率曲线；80% 目标对应实际 81.1% 覆盖率。', 'Risk–coverage curve. The 80% target gives 81.1% observed test coverage.')] })
    ], sources: B(['Phase D frozen result cards、final report 与 temporal_validation / uncertainty CSV。', '划分依据：src/phase_d/temporal_split.py。'], ['Phase D frozen result cards, final report and temporal_validation / uncertainty CSV artifacts.', 'Split definition: src/phase_d/temporal_split.py.'])
  },
  'academic-dandelion': {
    question: B('从一位学者，走进一张合作网络。', 'From one scholar into a network of collaboration.'),
    cover: B('关系图概念示意，非当前系统运行截图。', 'Conceptual relationship illustration, not a screenshot of the current running system.'),
    sections: [
      section('search-flow', ['01 / 用一个检索任务组织界面', '01 / Organize the interface around a search task'], [
        ['访客先搜索学者，再缩小网络范围，选中合作者并查看成果。搜索、筛选和详情共同减少在大图中失去方向的可能。', 'A visitor searches for a scholar, narrows the network, selects a collaborator and inspects the work. Search, filtering and detail views help maintain orientation in a dense graph.']
      ], { steps: B(['搜索学者','筛选学院或类别','聚焦合作网络','查看论文与成果'], ['Search a scholar','Filter faculty or category','Focus the network','Inspect publications']) }),
      section('pipeline', ['02 / 从数据处理到浏览器交互', '02 / From data processing to browser interaction'], [
        ['数据采集与清洗形成学者、成果及关系记录；后端生成网络并通过 API 提供检索与详情，前端承担图谱布局、选择和视图切换。', 'Collection and cleaning produce scholar, publication and relationship records. The back end constructs networks and serves search and details through APIs; the front end handles graph layout, selection and view changes.']
      ], { steps: B(['采集与清洗','关系生成','Flask API','WebGL 图谱','成果详情'], ['Collect & clean','Build relationships','Flask API','WebGL graph','Publication details']) }),
      section('versions', ['03 / 一个案例，两个院校版本', '03 / One case, two campus versions'], [
        ['同济版采用“蒲公英田”的学术网络表达；港科大版包含教授检索、论文与专利管理、多维筛选及统计视图。两者分别维护院校数据范围。', 'The Tongji version uses the Dandelion Field metaphor. The HKUST version includes professor search, papers and patents, multidimensional filters and statistical views. Each maintains its own institutional data scope.'],
        ['现有界面源码支持上述任务流程，但公开样本、跨校贡献分工和性能基准尚需确认。本页暂以流程和工程结构说明作品，不把概念图当作真实界面。', 'The UI source supports this task flow; public samples, cross-campus attribution and benchmarks still require confirmation. This case presents the workflow and architecture without treating a concept image as a real interface.']
      ])
    ], sources: B(['同济版：frontend/my-app/src/nw_3d.js；港科大版：README 与 backend/routes/api_routes.py。'], ['Tongji: frontend/my-app/src/nw_3d.js. HKUST: README and backend/routes/api_routes.py.'])
  },
  'shield-rl': {
    question: B('策略想向右走，安全层会做什么？', 'The policy wants to move right. What does the shield do?'),
    cover: B('静态网格机制示意，非训练轨迹或实验结果。', 'Static-grid mechanism illustration, not a training trajectory or experimental result.'),
    sections: [
      section('action-demo', ['01 / 在执行之前，过滤动作', '01 / Filter before execution'], [
        ['示意状态中，向右会进入危险格。打开盾牌后，该动作被排除，执行示意优先序中的向上动作。这个小例子只解释过滤介入的位置，不代表完整环境或学习结果。', 'In this illustrated state, moving right enters a hazard. Turning on the shield excludes it and selects up from the example priority order. This explains where filtering intervenes, not a complete environment or learned policy.']
      ], { widget: 'shield' }),
      section('fidelity', ['02 / 用精确盾牌检查学习式监督器', '02 / Audit learned supervisors against an exact shield'], [
        ['把可枚举状态—动作对交给精确盾牌与神经监督器，分别计数“危险却判安全”和“安全却被禁止”。再结合策略实际访问的状态，检查错误是否被放大成违规。', 'Enumerated state–action pairs are evaluated by exact and neural supervisors, counting false-safe and false-unsafe decisions separately. Policy visitation then helps assess whether those errors become violations.'],
        ['现有保真度图横轴为访问加权误报安全质量，纵轴为每万步违规次数。不同域与监督器配置不能合并成一个无条件的“安全率”。', 'The fidelity plot shows visitation-weighted false-safe mass against violations per 10,000 steps. Domains and supervisor configurations cannot be collapsed into one unconditional safety rate.']
      ], { images: [image('shield-fidelity.png', '原始 R1 分析图｜标签较密，点击可查看原尺寸；各域与监督器分别解释。', 'Original R1 analysis | Dense labels; open at full size. Interpret each domain and supervisor separately.')] }),
      section('assumptions', ['03 / 把实验条件写进结论', '03 / Keep assumptions with the result'], [
        ['新版包含完全可观测安全博弈与部分可观测信念支持计算。精确盾牌的保证依赖已给定的模型、转移支持及运行时跟踪条件，不能扩展到未知真实世界。', 'Current work includes fully observable safety games and partially observable belief-support synthesis. Exact-shield guarantees depend on the supplied model, transition support and runtime tracking assumptions; they do not extend automatically to an unknown real world.'],
        ['早期简化驾驶实验采用近似监督器，前瞻监督器仍有非零碰撞。它与新版精确网格盾牌属于不同配置，保留为工程演进的记录。', 'Early simplified-driving experiments use approximate supervisors, with nonzero crashes even under lookahead. They are a different configuration from the exact grid shields and remain part of the engineering history.']
      ], { images: [{src:'assets/images/project-media/shieldrl-driving-crashes.png',caption:B('早期简化驾驶实验｜碰撞未降至零。','Early simplified-driving experiment | Crashes remain nonzero.')}] })
    ], sources: B(['PROJECT_REPORT.md；shield_synthesis/；analysis/r1_fidelity_scatter.png。'], ['PROJECT_REPORT.md; shield_synthesis/; analysis/r1_fidelity_scatter.png.'])
  },
  ts2r: {
    question: B('报告中的这句话，来自哪一段信号？', 'Which part of the signal supports this sentence?'),
    cover: B('NASA B0005 第 168 个放电周期；原项目电压与温度图。', 'NASA B0005, discharge cycle 168. Voltage and temperature figure from the original project.'),
    sections: [
      section('report-example', ['01 / 从一句话回到测量', '01 / Trace a sentence to measurements'], [
        ['选择下面一句报告，查看对应的时间区间、统计值与触发规则。示例来自 B0005 最后一个放电周期；这里的时间使用秒，原图横轴使用分钟。', 'Choose a report statement to inspect its interval, statistics and triggering rule. This example is the last discharge cycle of B0005. The statements use seconds; the original figure uses minutes.']
      ], { widget: 'signal' }),
      section('prediction', ['02 / 可读报告，是否也改善预测', '02 / Does a readable report improve prediction?'], [
        ['当前审计使用 B0005、B0006、B0007 三块电池的 504 个放电周期，比较两个跨电池方向和未来 1、5、10 个周期。报告是当前信号的确定性变换，不是新增传感信息。', 'The current audit uses 504 discharge cycles from B0005, B0006 and B0007, with two cross-battery directions and 1-, 5- and 10-cycle horizons. Reports are deterministic transformations of current signals, not new sensor information.'],
        ['展示报告含诊断摘要，但预测实验输入已经移除诊断段、容量与 SOH。词表、标准化和 SVD 只在训练电池上拟合；预测时点为当前周期结束。', 'The display report includes a diagnostic summary, but prediction inputs exclude diagnosis sections, capacity and SOH. Vocabulary, scaling and SVD are fitted on training batteries only; forecasts are issued at the end of the current cycle.']
      ]),
      section('negative-result', ['03 / 把未获得的增益也留下', '03 / Retain the negative finding'], [
        ['在匹配网络宽度、联合样本与优化条件的消融中，报告支路的六组 F1 差均为负。它支持对当前配置的有限结论，不支持“语义融合全面提升预测”。', 'In ablations matched for width, joint samples and optimization, the report branch has a negative F1 difference in all six settings. This supports a bounded conclusion about the configuration, not a claim that semantic fusion improves prediction universally.'],
        ['实验仅涉及三块电池、一个固定种子；周期相关且预测窗口重叠。主风险定义包含风险持续，不能直接解释成首次故障提前预警。', 'The study uses three batteries and one fixed seed, with correlated cycles and overlapping horizons. The main risk label includes persistent risk and cannot be read directly as early warning of first failure.']
      ], { metrics:B([['3','电池'],['2 × 3','划分方向 × 时域'],['0 / 6','报告支路正 F1 差']], [['3','Batteries'],['2 × 3','Split directions × horizons'],['0 / 6','Positive report-branch F1 gains']]), images: [image('ts2r-matched-ablation.svg', '当前审计的匹配消融：深色为移除报告支路，浅色为完整 Adaptive 模型。n 为测试周期数；差值为 F1 百分点，不代表显著性。点开可查看六组数据。', 'Current matched ablation: dark bars remove the report branch; light bars use the full Adaptive model. n counts test cycles. Differences are F1 percentage points, not significance claims. Open the figure to inspect all six settings.')] })
    ], sources: B(['results/reports/nasa_report.md；nasa_diagnosis.json；final_experiment_summary.md。'], ['results/reports/nasa_report.md; nasa_diagnosis.json; final_experiment_summary.md.'])
  },
  vidi: {
    question: B('一次训练，怎样留下不同的视觉印记？', 'How can a training session leave its own visual mark?'),
    cover: B('Vidi 生成算法的示例输出；输入为演示训练数据。', 'Example output from the Vidi generator using demonstration training metrics.'),
    sections: [
      section('badge-examples', ['01 / 比较三次示例训练', '01 / Compare three example sessions'], [
        ['三个样例使用相同时间、色调与视觉元素，由原项目算法离线导出。选择一条训练记录，比较其生成形态；数据为演示输入，不代表真实个人运动记录。', 'These samples use the same timestamp, tone and visual element and are exported offline from the original algorithm. Select a session to compare its form. Inputs are examples, not real personal training records.']
      ], { widget: 'badges' }),
      section('visual-rules', ['02 / 训练记录进入视觉规则', '02 / Training metrics become visual rules'], [
        ['当前实现采用参数化三维曲线的二维投影。拍数影响密度和描边参数，速度与心率参与视角，时长与高度参与形态；所有字段又共同进入哈希，影响细节扰动。', 'The current implementation projects parametric 3D curves into 2D. Shots affect density and stroke parameters; speed and heart rate affect viewpoint; duration and apex affect form. All fields also enter the hash that perturbs details.'],
        ['因此，固定时间后改变一个字段仍可能改变多处细节。这里展示整体记录的视觉差异，不把它解释为控制随机种子后的单因素实验。', 'Changing one field can therefore affect multiple details even with a fixed timestamp. These examples compare whole records; they are not a single-variable experiment with an independent fixed random seed.']
      ]),
      section('collection', ['03 / 生成之后，可以收藏', '03 / Keep the result after generation'], [
        ['当前 Tauri / React 产品支持选择训练、生成候选、预览与本地收藏。作品集中的样例比较不连接钱包、不执行链上铸造。NFT 和市场展示属于后续产品方向。', 'The current Tauri / React product supports session selection, candidate generation, preview and local collection. This portfolio comparison does not connect a wallet or mint on-chain. NFTs and marketplaces are future product directions.']
      ], { steps:B(['选择训练','生成候选','预览视觉','本地收藏'], ['Choose session','Generate candidates','Preview','Collect locally']) })
    ], sources: B(['src-tauri/src/badge.rs：当前参数化生成算法；src/main.tsx：生成与收藏界面。', '样例参数和源代码哈希保存在媒体来源清单。'], ['src-tauri/src/badge.rs: current parametric generator. src/main.tsx: generation and collection UI.', 'Example parameters and source-code hash are recorded in the media manifest.'])
  }
};
