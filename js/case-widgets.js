import { toRootPath } from './core/dataService.js';

const node = (tag, text, className) => {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
};
const button = (text) => {
  const element = node('button', text, 'button primary');
  element.type = 'button';
  return element;
};

export function renderWidget(type, en) {
  const root = node('div', '', `case-widget widget-${type}`);
  if (type === 'letter') {
    const letter = node('details', '', 'letter-preview');
    letter.appendChild(node('summary', en ? 'Open the anomalous letter · UND-001' : '打开异常来信 · UND-001'));
    letter.appendChild(node('p', en ? 'Fictional archive · Sent 2046.06.18 / received 2026 · Translation of prototype text' : '虚构档案 · 发送 2046.06.18 / 接收 2026 · 原型正文摘录', 'eyebrow'));
    letter.appendChild(node('h3', en ? 'An unfinished address-repair request' : '一份尚未完成的地址修复请求'));
    const lines = en ? [
      'If you are reading this letter, it has at least reached the right time.',
      'We cannot confirm that it has reached the right place.',
      'In our records, this address no longer exists. But it once did.',
      'We need a record from 2026 of what is here and how it connects to the surrounding city.',
      'Please do not simply trust this letter. Records from the future can also be wrong.'
    ] : ['如果你正在阅读这封邮件，说明它至少抵达了正确的时间。','但我们无法确认，它是否抵达了正确的地方。','在我们的记录中，这个地址已经不存在。可它曾经存在。','我们需要一份来自 2026 年的现场记录，证明这里究竟有什么，以及它与周围的城市如何连接。','请不要直接相信这封邮件。未来的记录，也可能是错的。'];
    lines.forEach((line) => letter.appendChild(node('p', line)));
    const next = node('a', en ? 'Follow one photo investigation →' : '沿一张照片开始核对 →', 'link-inline');
    next.href = '#field-chain';
    letter.appendChild(next);
    root.appendChild(letter);
  }
  if (type === 'shield') {
    const grid = node('div', '', 'shield-grid');
    grid.setAttribute('role', 'img');
    const cells = [];
    for (let i = 0; i < 25; i++) {
      const cell = node('span', i === 12 ? '●' : [8, 13, 18].includes(i) ? '×' : '');
      if ([8, 13, 18].includes(i)) cell.className = 'hazard';
      cells.push(cell);
      grid.appendChild(cell);
    }
    const control = node('div', '', 'widget-control');
    const toggle = button(en ? 'Turn shield on' : '开启盾牌');
    toggle.setAttribute('aria-pressed', 'false');
    const status = node('p');
    status.setAttribute('aria-live', 'polite');
    const legend = node('p', en ? '● Agent · × Hazard · Arrow: executed action. Static illustrative state.' : '● 智能体 · × 危险格 · 箭头为执行动作。静态机制示意。', 'media-note');
    const update = () => {
      const active = toggle.getAttribute('aria-pressed') === 'true';
      toggle.textContent = active ? (en ? 'Turn shield off' : '关闭盾牌') : (en ? 'Turn shield on' : '开启盾牌');
      cells[12].textContent = active ? '↑' : '→';
      cells[7].classList.toggle('allowed', active);
      cells[13].classList.toggle('blocked', active);
      status.textContent = active
        ? (en ? 'Proposed: right. Blocked: right. Allowed: up, down, left. Executed: up, first in this example’s fallback order.' : '提议：向右。屏蔽：向右。允许：上、下、左。执行：按本例替代优先序向上。')
        : (en ? 'Proposed: right. Executed: right. The next cell is hazardous.' : '提议：向右。执行：向右。下一格为危险区域。');
      grid.setAttribute('aria-label', status.textContent);
    };
    toggle.addEventListener('click', () => { toggle.setAttribute('aria-pressed', String(toggle.getAttribute('aria-pressed') !== 'true')); update(); });
    control.append(toggle, status, legend);
    root.append(grid, control);
    update();
  }
  if (type === 'signal') {
    const frame = node('div', '', 'signal-frame');
    const img = node('img');
    img.src = toRootPath('assets/images/cases/ts2r-signal.png');
    img.alt = en ? 'B0005 cycle 168 voltage and temperature, elapsed time in minutes' : 'B0005 第 168 周期电压和温度，横轴为分钟';
    const overlay = node('div', '', 'signal-highlight');
    overlay.setAttribute('aria-hidden', 'true');
    frame.append(img, overlay);
    const sentences = en ? [
      ['Voltage falls from 4.2020 V to 3.6987 V.', '0–459 s · Mean 3.8198 V · Standard deviation 0.1048 V. A windowed trend description.', 0, 459],
      ['A thermal window reaches 40.23 °C.', '1874.4–2336.4 s · Samples 200–249 · Max 40.2263 °C · Std 1.0135 °C. Rule: max temperature ≥ 40 °C.', 1874.437, 2336.39],
      ['A later window reaches 41.05 °C.', '2345.9–2820.4 s · Samples 250–299 · Max 41.0510 °C · Std 2.15 °C. Thermal-rule threshold is defined by this project.', 2345.875, 2820.39]
    ] : [
      ['电压由 4.2020 V 下降至 3.6987 V。', '0–459 秒 · 均值 3.8198 V · 标准差 0.1048 V。依据：分窗趋势描述。', 0, 459],
      ['一段温度窗口达到 40.23 °C。', '1874.4–2336.4 秒 · 样本 200–249 · 最大值 40.2263 °C · 标准差 1.0135 °C。触发规则：最高温度 ≥ 40 °C。', 1874.437, 2336.39],
      ['后一段窗口达到 41.05 °C。', '2345.9–2820.4 秒 · 样本 250–299 · 最大值 41.0510 °C · 标准差约 2.15 °C。温度阈值为本项目规则。', 2345.875, 2820.39]
    ];
    const controls = node('div', '', 'sentence-options');
    const evidence = node('p', '', 'signal-evidence');
    evidence.setAttribute('aria-live', 'polite');
    const buttons = sentences.map(([sentence, detail, start, end], i) => {
      const b = button(sentence);
      b.setAttribute('aria-pressed', String(i === 0));
      b.addEventListener('click', () => {
        buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === b)));
        evidence.textContent = detail;
        overlay.style.left = `${9.3 + 86 * start / 2820.39}%`;
        overlay.style.width = `${86 * (end - start) / 2820.39}%`;
      });
      controls.appendChild(b);
      return b;
    });
    root.append(frame, controls, evidence);
    buttons[0].click();
  }
  if (type === 'badges') {
    const figure = node('figure', '', 'badge-figure');
    const img = node('img');
    const caption = node('figcaption');
    caption.setAttribute('aria-live', 'polite');
    figure.append(img, caption);
    const controls = node('div', '', 'badge-options');
    const records = [[30,400,45,1.5,120],[60,1200,65,1.8,155],[90,1800,95,2.2,175]];
    const buttons = records.map(([minutes,shots,speed,apex,hr], i) => {
      const b = button(en ? `Session ${i+1} · ${minutes} min · ${shots} shots` : `训练 ${i+1} · ${minutes} 分钟 · ${shots} 拍`);
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => {
        buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === b)));
        img.src = toRootPath(`assets/images/cases/vidi-0${i+1}.svg`);
        const rings = shots > 1200 ? 2 : 1;
        img.alt = en ? `Standard badge for session ${i+1} with ${rings} orbital ring${rings === 1 ? '' : 's'}` : `第 ${i+1} 组训练的标准款徽章，轨道环 ${rings} 条`;
        caption.textContent = en
          ? `${minutes} min · ${shots} shots · Avg. speed ${speed} km/h · Avg. apex ${apex} m · Peak HR ${hr} bpm · Orbital rings ${rings}`
          : `${minutes} 分钟 · ${shots} 拍 · 平均球速 ${speed} km/h · 平均轨迹顶点高度 ${apex} m · 峰值心率 ${hr} bpm · 轨道环 ${rings} 条`;
      });
      controls.appendChild(b);
      return b;
    });
    root.append(figure, controls);
    buttons[1].click();
  }
  return root;
}
