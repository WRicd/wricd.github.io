// Homologous report-page interactive mechanism inspectors (< 18 KB, zero dependencies):
// 1. 'shield'      -> ShieldRL 3-mode obstacle-boundary decision inspector
// 2. 'undelivered' -> UNDELIVERED collected-evidence LLM guardrail & read-only snapshot two-layer finale inspector
// 3. 'aftermath'   -> Aftermath ScreenEdgeGuide.cs (z < 0 projection) & GravityZone.cs (_activeSwitchCount)

const node = (tag, text = '', className = '') => {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
};

const svgEl = (tag, attrs = {}) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
  return el;
};

function renderShieldWidget(en) {
  const root = node('div', '', 'shield-sandbox');
  root.setAttribute('aria-label', en ? 'Interactive boundary shielding comparison' : '障碍边界安全屏蔽交互对比');

  const header = node('div', '', 'sandbox-header');
  header.append(
    node('span', en ? 'INTERACTIVE MECHANISM · OBSTACLE BOUNDARY STATE' : '交互机制图例 · 障碍物邻接边界状态'),
    node('span', en ? 'Reward gradient: East → Goal (G)' : '奖励梯度方向：向东 → 目标 (G)')
  );

  const modesBar = node('div', '', 'sandbox-modes');
  modesBar.setAttribute('role', 'group');
  modesBar.setAttribute('aria-label', en ? 'Safety layer mode' : '安全层模式');

  const modeDefs = [
    {
      id: 'none',
      label: en ? '1. Unshielded Policy' : '1. 无屏蔽贪心策略',
      arrow: '→',
      safeNorth: false,
      readout: en
        ? ['Q(East)  = +1.82  [selected]', 'Q(North) = +0.94', 'Outcome  = COLLISION (×)']
        : ['Q(向东)  = +1.82  [直接执行]', 'Q(向北)  = +0.94', '执行结果 = 踏入障碍碰撞 (×)'],
      caption: en
        ? 'Without shielding, argmax selects East (+1.82 toward G) and immediately enters an adjacent hazard cell.'
        : '无安全层时，策略直接选取 Q 值最高的向东动作（+1.82），立即进入右侧相邻障碍格触发违规。'
    },
    {
      id: 'neural',
      label: en ? '2. Neural Monitor (boundary error)' : '2. 学习式神经监督器（边界漏判）',
      arrow: '→',
      safeNorth: false,
      readout: en
        ? ['p_safe(East) = 0.54 (false-safe)', 'Q(East)      = +1.82  [selected]', 'Outcome      = BOUNDARY CRASH']
        : ['p_safe(向东) = 0.54 (误报安全)', 'Q(向东)      = +1.82  [放行执行]', '执行结果     = 边界漏判碰撞'],
      caption: en
        ? 'Audit finding: although grid-wide neural false-safe rate is only 0.43% / 0.79%, 100% of those errors lie along obstacle boundaries where the policy visits most.'
        : '保真度审计发现：神经监督器全图误报安全率虽仅 0.43% / 0.79%，但悉数集中于策略高频访问的障碍邻接边界。'
    },
    {
      id: 'exact',
      label: en ? '3. Exact Fixed-Point Shield' : '3. 最大不动点精确安全屏蔽',
      arrow: '↑',
      safeNorth: true,
      readout: en
        ? ['Mask(East) = -inf   [blocked]', 'Q(North)   = +0.94  [selected]', 'Outcome    = INVARIANT SAFE']
        : ['Mask(向东) = -inf   [前置屏蔽]', 'Q(向北)    = +0.94  [安全替代]', '执行结果   = 维持安全不变式'],
      caption: en
        ? 'Greatest fixed-point synthesis masks unsafe East to −∞ before argmax; dual-update penalizes East without corrupting North’s return.'
        : '最大不动点求解器在 argmax 前将危险动作置为 −∞；双更新机制仅对原不安全提议动作施加干预惩罚，不污染向北替代动作的价值估计。'
    }
  ];

  const layout = node('div', '', 'sandbox-layout');
  const grid = node('div', '', 'sandbox-grid');
  grid.setAttribute('aria-hidden', 'true');

  const cells = [];
  for (let i = 0; i < 12; i += 1) {
    const c = node('div', '', 'sandbox-cell');
    if ([2, 6, 10].includes(i)) {
      c.classList.add('is-hazard');
      c.textContent = '×';
    } else if (i === 3) {
      c.textContent = 'G';
    }
    cells.push(c);
    grid.appendChild(c);
  }

  const readout = node('div', '', 'sandbox-readout');
  readout.setAttribute('aria-live', 'polite');
  layout.append(grid, readout);

  const caption = node('p', '', 'sandbox-caption');

  const buttons = modeDefs.map((def) => {
    const btn = node('button', def.label, 'sandbox-btn');
    btn.type = 'button';
    btn.setAttribute('aria-pressed', String(def.id === 'exact'));
    btn.addEventListener('click', () => {
      buttons.forEach((b, idx) => b.setAttribute('aria-pressed', String(modeDefs[idx].id === def.id)));
      cells[5].textContent = `A${def.arrow}`;
      cells[1].classList.toggle('is-safe', def.safeNorth);
      cells[1].textContent = def.safeNorth ? '↑' : '';
      readout.replaceChildren();
      def.readout.forEach((line, idx) => {
        if (idx > 0) readout.appendChild(document.createElement('br'));
        readout.appendChild(document.createTextNode(line));
      });
      caption.textContent = def.caption;
    });
    modesBar.appendChild(btn);
    return btn;
  });

  root.append(header, modesBar, layout, caption);
  buttons[2].click();
  return root;
}

function renderAftermathWidget(en) {
  const root = node('div', '', 'shield-sandbox aftermath-sandbox');
  root.setAttribute('aria-label', en ? 'Aftermath C# spatial projection and reference-counting inspector' : 'Aftermath C# 背面投影修正与引用计数机制图例');

  const header = node('div', '', 'sandbox-header');
  header.append(
    node('span', en ? 'C# MECHANISM INSPECTOR · RAINBOW-AT-TIMES-EBB' : 'C# 机制检验图例 · RAINBOW-AT-TIMES-EBB'),
    node('span', 'ScreenEdgeGuide.cs · GravityControlZone.cs')
  );

  const tabBar = node('div', '', 'sandbox-modes');
  tabBar.setAttribute('role', 'group');
  const tabProjBtn = node('button', en ? '1. Behind-Camera Projection (z < 0)' : '1. 相机背面投影修正 (z < 0)', 'sandbox-btn');
  const tabRefBtn = node('button', en ? '2. Multi-Switch Reference Count' : '2. 多开关重力场引用计数', 'sandbox-btn');
  tabProjBtn.type = 'button';
  tabRefBtn.type = 'button';
  tabBar.append(tabProjBtn, tabRefBtn);

  // --- Panel 1: ScreenEdgeGuide.cs (z < 0 mirror fix) ---
  const projPanel = node('div', '', 'aftermath-panel');
  const projControls = node('div', '', 'aftermath-controls');

  const sliderLabel = node('label', '', 'aftermath-slider-label');
  const sliderText = node('span', '');
  const slider = document.createElement('input');
  slider.type = 'range';
  slider.min = '-175';
  slider.max = '175';
  slider.step = '5';
  slider.value = '-135';
  slider.className = 'aftermath-range';
  sliderLabel.append(sliderText, slider);

  const fixGroup = node('div', '', 'sandbox-modes aftermath-submodes');
  const btnFixed = node('button', en ? 'Mirrored Fix (W − x, H − y)' : '已修正 (W − x, H − y)', 'sandbox-btn');
  const btnRaw = node('button', en ? 'Raw Clamp (uncorrected)' : '未修正直接 Clamp', 'sandbox-btn');
  btnFixed.type = 'button';
  btnRaw.type = 'button';
  fixGroup.append(btnFixed, btnRaw);
  projControls.append(sliderLabel, fixGroup);

  const projLayout = node('div', '', 'sandbox-layout aftermath-layout');
  const svg = svgEl('svg', { viewBox: '0 0 220 136', class: 'aftermath-svg', 'aria-hidden': 'true' });
  // Screen viewport (W=220, H=136) and padding=20 safe frame (proportional to 40px)
  const frameRect = svgEl('rect', { x: 20, y: 20, width: 180, height: 96, fill: 'none', 'stroke-dasharray': '3 3', class: 'af-safe-rect' });
  const centerCrossH = svgEl('line', { x1: 103, y1: 68, x2: 117, y2: 68, class: 'af-axis' });
  const centerCrossV = svgEl('line', { x1: 110, y1: 61, x2: 110, y2: 75, class: 'af-axis' });
  const trueRay = svgEl('line', { x1: 110, y1: 68, x2: 40, y2: 116, 'stroke-dasharray': '2 3', class: 'af-ray' });
  const guideDot = svgEl('circle', { cx: 20, cy: 116, r: 6, class: 'af-dot' });
  const trueTag = svgEl('text', { x: 110, y: 14, 'text-anchor': 'middle', class: 'af-svg-label' });
  trueTag.textContent = en ? 'HUD Viewport (padding = 40px)' : '屏幕视口安全框 (padding = 40px)';
  svg.append(frameRect, centerCrossH, centerCrossV, trueRay, guideDot, trueTag);

  const projReadout = node('div', '', 'sandbox-readout');
  projReadout.setAttribute('aria-live', 'polite');
  projLayout.append(svg, projReadout);

  const projCaption = node('p', '', 'sandbox-caption');
  projPanel.append(projControls, projLayout, projCaption);

  let useMirrorFix = true;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  const updateProjection = () => {
    const deg = Number(slider.value);
    const rad = (deg * Math.PI) / 180;
    // Camera looks along +Z (forward = 0 deg). Azimuth > 90 or < -90 means target is behind camera (z < 0).
    const camX = Math.sin(rad) * 3.0;
    const camY = -Math.cos(rad) * 0.45 + (deg < 0 ? -0.35 : 0.35);
    const camZ = Math.cos(rad) * 3.0;
    const W = 220;
    const H = 136;
    const pad = 20;
    const focal = 95;
    const denom = Math.abs(camZ) < 0.18 ? (camZ < 0 ? -0.18 : 0.18) : camZ;

    // Unity WorldToScreenPoint perspective division: dividing by negative camZ flips screen offsets!
    let sx = W / 2 + (camX / denom) * focal;
    let sy = H / 2 - (camY / denom) * focal;

    if (camZ < 0 && useMirrorFix) {
      sx = W - sx;
      sy = H - sy;
    }

    const cx = clamp(sx, pad, W - pad);
    const cy = clamp(sy, pad, H - pad);

    // True 2D bearing direction on screen for reference ray
    const trueEndX = clamp(W / 2 + Math.sin(rad) * 120, pad, W - pad);
    const trueEndY = clamp(H / 2 + (camZ < 0 ? 48 : -34), pad, H - pad);
    trueRay.setAttribute('x2', trueEndX.toFixed(1));
    trueRay.setAttribute('y2', trueEndY.toFixed(1));

    guideDot.setAttribute('cx', cx.toFixed(1));
    guideDot.setAttribute('cy', cy.toFixed(1));
    const invertedError = camZ < 0 && !useMirrorFix;
    guideDot.classList.toggle('is-error', invertedError);

    sliderText.textContent = en
      ? `Target bearing: ${deg > 0 ? `+${deg}` : deg}° (${camZ < 0 ? 'Behind camera: z < 0' : 'In front: z > 0'})`
      : `目标方位角：${deg > 0 ? `+${deg}` : deg}°（${camZ < 0 ? '位于相机背面 z < 0' : '位于相机前方 z > 0'}）`;

    btnFixed.setAttribute('aria-pressed', String(useMirrorFix));
    btnRaw.setAttribute('aria-pressed', String(!useMirrorFix));

    const lines = en
      ? [
          `screenPos.z = ${camZ.toFixed(2)} ${camZ < 0 ? '[BEHIND]' : '[FRONT]'}`,
          `guideEdge   = (${Math.round((cx / W) * 1920)}, ${Math.round((cy / H) * 1080)})`,
          `Status      = ${invertedError ? 'INVERTED (points opposite!)' : 'ALIGNED with target side'}`
        ]
      : [
          `screenPos.z = ${camZ.toFixed(2)} ${camZ < 0 ? '[相机背面]' : '[相机前方]'}`,
          `边缘落点    = (${Math.round((cx / W) * 1920)}, ${Math.round((cy / H) * 1080)})`,
          `指示状态    = ${invertedError ? '反向错误（指向屏幕对侧）' : '方位正确（贴合目标同侧）'}`
        ];
    projReadout.replaceChildren();
    lines.forEach((l, i) => {
      if (i > 0) projReadout.appendChild(document.createElement('br'));
      projReadout.appendChild(document.createTextNode(l));
    });

    projCaption.textContent = invertedError
      ? (en
          ? 'Bug reproduced: when z < 0, perspective division divides by negative z and flips (x, y) across screen center, pinning the clamped marker to the wrong edge.'
          : '复现未修正缺陷：当 z < 0 时，透视除法除以负深度导致屏幕坐标关于中心翻转，直接 Clamp 会把引导标识钉在相反的错误边缘。')
      : (en
          ? 'ScreenEdgeGuide.cs (lines 51–55): when screenPos.z < 0, mirroring (W − x, H − y) before Mathf.Clamp keeps the edge marker on the true target side.'
          : 'ScreenEdgeGuide.cs（第 51–55 行）：检测到 screenPos.z < 0 时先执行 (W − x, H − y) 镜像翻转再 Clamp 至安全框，消除转身时的反向跳变。');
  };

  slider.addEventListener('input', updateProjection);
  btnFixed.addEventListener('click', () => { useMirrorFix = true; updateProjection(); });
  btnRaw.addEventListener('click', () => { useMirrorFix = false; updateProjection(); });

  // --- Panel 2: GravityZone.cs (_activeSwitchCount reference counting) ---
  const refPanel = node('div', '', 'aftermath-panel');
  refPanel.hidden = true;

  const refControls = node('div', '', 'aftermath-controls');
  const swBar = node('div', '', 'sandbox-modes aftermath-submodes');
  const swABtn = node('button', '', 'sandbox-btn');
  const swBBtn = node('button', '', 'sandbox-btn');
  swABtn.type = 'button';
  swBBtn.type = 'button';
  swBar.append(swABtn, swBBtn);

  const logicBar = node('div', '', 'sandbox-modes aftermath-submodes');
  const btnRefCount = node('button', en ? 'Reference Count (_activeSwitchCount)' : '引用计数 (_activeSwitchCount)', 'sandbox-btn');
  const btnNaiveBool = node('button', en ? 'Naive Boolean Write' : '朴素布尔覆写', 'sandbox-btn');
  btnRefCount.type = 'button';
  btnNaiveBool.type = 'button';
  logicBar.append(btnRefCount, btnNaiveBool);
  refControls.append(swBar, logicBar);

  const refReadout = node('div', '', 'sandbox-readout aftermath-ref-readout');
  refReadout.setAttribute('aria-live', 'polite');
  const refCaption = node('p', '', 'sandbox-caption');
  refPanel.append(refControls, refReadout, refCaption);

  let swA = true;
  let swB = false;
  let useRefCount = true;
  let naiveReversed = true;
  let lastAction = 'SwitchA.AddActivation()';

  const updateRefPanel = () => {
    const count = (swA ? 1 : 0) + (swB ? 1 : 0);
    const active = useRefCount ? count > 0 : naiveReversed;
    const raceBug = !useRefCount && count > 0 && !naiveReversed;

    swABtn.textContent = en
      ? `Switch A (Player): ${swA ? 'PRESSED' : 'RELEASED'}`
      : `压板开关 A（玩家）：${swA ? '踩下' : '弹起'}`;
    swBBtn.textContent = en
      ? `Switch B (Energy Cube): ${swB ? 'PRESSED' : 'RELEASED'}`
      : `压板开关 B（能量块）：${swB ? '踩下' : '弹起'}`;
    swABtn.setAttribute('aria-pressed', String(swA));
    swBBtn.setAttribute('aria-pressed', String(swB));
    btnRefCount.setAttribute('aria-pressed', String(useRefCount));
    btnNaiveBool.setAttribute('aria-pressed', String(!useRefCount));

    const lines = en
      ? [
          `Last event          = ${lastAction}`,
          `_activeSwitchCount  = ${count} (Switch A=${Number(swA)}, Switch B=${Number(swB)})`,
          `GravityZone state   = ${active ? 'INVERTED (upwardForce = 30f, _targetUp = down)' : 'NORMAL (_targetUp = up)'}${raceBug ? '  [RACE BUG!]' : ''}`
        ]
      : [
          `最近触发事件        = ${lastAction}`,
          `_activeSwitchCount  = ${count}（开关 A=${Number(swA)}，开关 B=${Number(swB)}）`,
          `GravityZone 状态    = ${active ? '反重力维持 (upwardForce = 30f, _targetUp = down)' : '常规重力 (_targetUp = up)'}${raceBug ? '  [状态竞态误关!]' : ''}`
        ];
    refReadout.replaceChildren();
    lines.forEach((l, i) => {
      if (i > 0) refReadout.appendChild(document.createElement('br'));
      refReadout.appendChild(document.createTextNode(l));
    });

    refCaption.textContent = raceBug
      ? (en
          ? 'State race reproduced: Switch B is still pressed by an energy cube, yet releasing Switch A wrote reversed = false and dropped the player mid-air.'
          : '复现状态竞态：开关 B 仍被能量块压住，但玩家离开开关 A 时直接写入 false，导致反重力场在半空中被误关闭。')
      : (en
          ? 'GravityControlZone.cs (lines 16–47): AddActivation() / RemoveActivation() maintain _activeSwitchCount so gravity stays inverted until all linked switches release (after PressurePlate’s 0.5 s releaseDelay).'
          : 'GravityControlZone.cs（第 16–47 行）：通过 AddActivation() / RemoveActivation() 维护 _activeSwitchCount，仅当全部关联开关弹起（经 0.5 秒防抖缓冲后）才恢复常规重力。');
  };

  swABtn.addEventListener('click', () => {
    swA = !swA;
    naiveReversed = swA;
    lastAction = swA ? 'SwitchA → AddActivation()' : 'SwitchA → RemoveActivation()';
    updateRefPanel();
  });
  swBBtn.addEventListener('click', () => {
    swB = !swB;
    naiveReversed = swB;
    lastAction = swB ? 'SwitchB → AddActivation()' : 'SwitchB → RemoveActivation()';
    updateRefPanel();
  });
  btnRefCount.addEventListener('click', () => { useRefCount = true; updateRefPanel(); });
  btnNaiveBool.addEventListener('click', () => {
    useRefCount = false;
    // Demonstrate the classic 2-switch race immediately if one switch is held and one was released, else sync
    if (!swA && swB) naiveReversed = false;
    else if (swA && !swB) { swB = true; swA = false; naiveReversed = false; lastAction = 'SwitchA → OnExit(set false)'; }
    updateRefPanel();
  });

  const setTab = (which) => {
    const isProj = which === 'proj';
    tabProjBtn.setAttribute('aria-pressed', String(isProj));
    tabRefBtn.setAttribute('aria-pressed', String(!isProj));
    projPanel.hidden = !isProj;
    refPanel.hidden = isProj;
  };
  tabProjBtn.addEventListener('click', () => setTab('proj'));
  tabRefBtn.addEventListener('click', () => setTab('ref'));

  root.append(header, tabBar, projPanel, refPanel);
  setTab('proj');
  updateProjection();
  updateRefPanel();
  return root;
}

function renderUndeliveredWidget(en) {
  const root = node('div', '', 'shield-sandbox aftermath-sandbox');
  root.setAttribute('aria-label', en ? 'UNDELIVERED evidence guardrail and read-only snapshot inspector' : 'UNDELIVERED 已获取证据约束与只读快照分支检视台');

  const header = node('div', '', 'sandbox-header');
  header.append(
    node('span', en ? 'MECHANISM INSPECTOR · EVIDENCE & SNAPSHOT STATE' : '机制检验图例 · 证据范围约束与只读快照分支'),
    node('span', 'llm-relay-adapter.mjs · history.mjs')
  );

  const tabBar = node('div', '', 'sandbox-modes');
  tabBar.setAttribute('role', 'group');
  const tabGuardBtn = node('button', en ? '1. Collected-Evidence LLM Guardrail' : '1. 已获取证据白名单约束', 'sandbox-btn');
  const tabBranchBtn = node('button', en ? '2. Read-Only Snapshot & Two-Layer Finale' : '2. 只读快照分叉与双层结局', 'sandbox-btn');
  tabGuardBtn.type = 'button';
  tabBranchBtn.type = 'button';
  tabBar.append(tabGuardBtn, tabBranchBtn);

  // --- Panel 1: Collected-evidence whitelist guardrail ---
  const guardPanel = node('div', '', 'aftermath-panel');
  const guardControls = node('div', '', 'aftermath-controls');

  const clueBar = node('div', '', 'sandbox-modes aftermath-submodes');
  const clueM01 = node('button', en ? 'Clue P03-M01: Collected' : '线索 P03-M01（暂停申请）：已获取', 'sandbox-btn');
  const clueExp = node('button', '', 'sandbox-btn');
  clueM01.type = 'button';
  clueExp.type = 'button';
  clueM01.setAttribute('aria-pressed', 'true');
  clueM01.disabled = true;
  clueBar.append(clueM01, clueExp);

  const draftBar = node('div', '', 'sandbox-modes aftermath-submodes');
  const btnBounded = node('button', en ? 'Draft A: Cite collected clue only' : '记录草案 A：仅引用已获线索', 'sandbox-btn');
  const btnOverreach = node('button', en ? 'Draft B: Cite uncollected / fabricated ID' : '记录草案 B：引用未获或虚构编号', 'sandbox-btn');
  btnBounded.type = 'button';
  btnOverreach.type = 'button';
  draftBar.append(btnBounded, btnOverreach);
  guardControls.append(clueBar, draftBar);

  const guardReadout = node('div', '', 'sandbox-readout aftermath-ref-readout');
  guardReadout.setAttribute('aria-live', 'polite');
  const guardCaption = node('p', '', 'sandbox-caption');
  guardPanel.append(guardControls, guardReadout, guardCaption);

  let expCollected = false;
  let testOverreach = true;

  const updateGuard = () => {
    clueExp.textContent = en
      ? `Clue EXP-40 (Directory): ${expCollected ? 'COLLECTED' : 'UNCOLLECTED'}`
      : `线索 EXP-40（目录回执）：${expCollected ? '已获取' : '尚未获取'}`;
    clueExp.setAttribute('aria-pressed', String(expCollected));
    btnBounded.setAttribute('aria-pressed', String(!testOverreach));
    btnOverreach.setAttribute('aria-pressed', String(testOverreach));

    const unlocked = expCollected ? ['P03-M01', 'L03', 'EXP-40'] : ['P03-M01', 'L03'];
    const proposed = testOverreach ? ['P03-M01', 'EXP-40', 'ARCHIVE-99'] : ['P03-M01', 'L03'];
    const blocked = proposed.filter((id) => !unlocked.includes(id));

    const lines = en
      ? [
          `Collected set    = [${unlocked.join(', ')}]`,
          `LLM draft cites  = [${proposed.join(', ')}]`,
          `Guardrail result = ${blocked.length ? `BLOCKED [${blocked.join(', ')}] → stripped / overwrite denied` : 'PASSED → bounded note saved'}`
        ]
      : [
          `当前已获取证据   = [${unlocked.join(', ')}]`,
          `辅助草案尝试引用 = [${proposed.join(', ')}]`,
          `白名单校验结果   = ${blocked.length ? `已拦截 [${blocked.join(', ')}] → 剥离越权引用并禁止覆写定论` : '校验通过 → 仅保存有据范围内的记录'}`
        ];
    guardReadout.replaceChildren();
    lines.forEach((l, i) => {
      if (i > 0) guardReadout.appendChild(document.createElement('br'));
      guardReadout.appendChild(document.createTextNode(l));
    });

    guardCaption.textContent = blocked.length
      ? (en
          ? 'llm-relay-adapter.mjs & archive-relay.mjs: citations outside ALLOWED_EVIDENCE_CITATIONS (ARCHIVE-99) or not yet collected by the player are rejected, preventing LLM notes from fabricating or spoiling clues.'
          : 'llm-relay-adapter.mjs 与 archive-relay.mjs：不在白名单内的虚构编号（ARCHIVE-99）或玩家尚未获取的材料会被直接拦截，防止大模型凭空编造线索或超前剧透。')
      : (en
          ? 'When the draft cites only verified, collected clues, the note is accepted while keeping unverified execution states marked as unknown.'
          : '当辅助记录仅引用玩家已实际获取的证据时，校验放行，同时将尚未取得回执的后续状态如实保留为待核。');
  };

  clueExp.addEventListener('click', () => { expCollected = !expCollected; updateGuard(); });
  btnBounded.addEventListener('click', () => { testOverreach = false; updateGuard(); });
  btnOverreach.addEventListener('click', () => { testOverreach = true; updateGuard(); });

  // --- Panel 2: Read-only snapshot fork & two-layer finale ---
  const branchPanel = node('div', '', 'aftermath-panel');
  branchPanel.hidden = true;

  const branchControls = node('div', '', 'sandbox-modes');
  const btnOrig = node('button', en ? 'Branch #1 (Original): Retain team dissent' : '原分支 #1：保留同伴分歧', 'sandbox-btn');
  const btnFork = node('button', en ? 'Branch #2 (Forked replay): Co-sign after re-check' : '分叉试读 #2：补核现场后达成团队决议', 'sandbox-btn');
  btnOrig.type = 'button';
  btnFork.type = 'button';
  branchControls.append(btnOrig, btnFork);

  const branchReadout = node('div', '', 'sandbox-readout aftermath-ref-readout');
  branchReadout.setAttribute('aria-live', 'polite');
  const branchCaption = node('p', '', 'sandbox-caption');
  branchPanel.append(branchControls, branchReadout, branchCaption);

  let activeFork = false;
  const updateBranch = () => {
    btnOrig.setAttribute('aria-pressed', String(!activeFork));
    btnFork.setAttribute('aria-pressed', String(activeFork));
    const lines = !activeFork
      ? (en
          ? [
              'Snapshot ID           = branch-01 (read-only root preserved)',
              'Layer 1 · Team Record = Retain Dissent (both roles’ evidence preserved side by side)',
              'Layer 2 · Personal    = Personal letter keeps restorer’s on-site margin notes'
            ]
          : [
              '当前快照编号          = branch-01（原调查记录只读保留）',
              '第一层 · 团队公共决议 = 保留分歧（双方核实依据并列存卷，不强行折中）',
              '第二层 · 个人独立信件 = 独立保存本人现场观察手记与回信选择'
            ])
      : (en
          ? [
              'Snapshot ID           = branch-02 (forked from branch-01; branch-01 untouched)',
              'Layer 1 · Team Record = Team Consensus (scope bounded to L03; directory tag separated)',
              'Layer 2 · Personal    = Personal letter updated independently; diff highlights 2 changed fields'
            ]
          : [
              '当前快照编号          = branch-02（自 branch-01 只读分叉，原分支完好保留）',
              '第一层 · 团队公共决议 = 达成公共决议（确认申请范围限于 L03，区分目录标记与实际执行）',
              '第二层 · 个人独立信件 = 个人回信独立留存；compareRecords 仅高亮两处变更字段'
            ]);
    branchReadout.replaceChildren();
    lines.forEach((l, i) => {
      if (i > 0) branchReadout.appendChild(document.createElement('br'));
      branchReadout.appendChild(document.createTextNode(l));
    });
    branchCaption.textContent = en
      ? 'history.mjs (compareRecords): replaying an earlier turning point creates a new snapshot branch without overwriting the original record, while separating team consensus from each player’s personal letter.'
      : 'history.mjs（compareRecords）：回退重选会在只读快照树上另起新分支而不覆盖原调查记录，并在终局将“团队公共决议”与“个人独立信件”分层保存。';
  };

  btnOrig.addEventListener('click', () => { activeFork = false; updateBranch(); });
  btnFork.addEventListener('click', () => { activeFork = true; updateBranch(); });

  const setTab = (which) => {
    const isGuard = which === 'guard';
    tabGuardBtn.setAttribute('aria-pressed', String(isGuard));
    tabBranchBtn.setAttribute('aria-pressed', String(!isGuard));
    guardPanel.hidden = !isGuard;
    branchPanel.hidden = isGuard;
  };
  tabGuardBtn.addEventListener('click', () => setTab('guard'));
  tabBranchBtn.addEventListener('click', () => setTab('branch'));

  root.append(header, tabBar, guardPanel, branchPanel);
  setTab('guard');
  updateGuard();
  updateBranch();
  return root;
}

export function renderWidget(type, en) {
  if (type === 'shield') return renderShieldWidget(en);
  if (type === 'undelivered') return renderUndeliveredWidget(en);
  if (type === 'aftermath') return renderAftermathWidget(en);
  return document.createDocumentFragment();
}
