"""Render the current TS2R matched ablation without rerunning or editing TS2R."""
import csv
import hashlib
import json
from pathlib import Path

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Patch

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT.parent / 'TS2R/results'
OUT = ROOT / 'assets/images/cases'
with (SOURCE / 'validation/matched_ablation_deltas.csv').open(encoding='utf-8-sig') as f:
    rows = list(csv.DictReader(f))
with (SOURCE / 'adaptive_ablation.csv').open(encoding='utf-8-sig') as f:
    samples = {(r['split'], int(r['horizon'])): int(r['test_samples']) for r in csv.DictReader(f)}

splits = ['B0005_B0006_to_B0007', 'B0007_to_B0005_B0006']
horizons = [1, 5, 10]
assert len(rows) == 6
lookup = {(r['split'], int(r['horizon'])): r for r in rows}
assert set(lookup) == {(s, h) for s in splits for h in horizons}

plt.rcParams.update({'font.family': 'DejaVu Sans', 'font.size': 11,
                     'svg.fonttype': 'none', 'axes.spines.top': False,
                     'axes.spines.right': False, 'axes.edgecolor': '#a9afaf',
                     'text.color': '#18252c', 'axes.labelcolor': '#18252c',
                     'xtick.color': '#18252c', 'ytick.color': '#53616a'})
fig, axes = plt.subplots(2, 3, figsize=(14, 9), sharey=True)
fig.patch.set_facecolor('#f0eee8')
fig.subplots_adjust(left=.075, right=.97, top=.77, bottom=.15, hspace=.72, wspace=.28)
colors = ['#263c49', '#8b9eaa']
fig.text(.075, .94, 'TS2R / MATCHED REPORT-BRANCH ABLATION', fontsize=17)
fig.text(.075, .888, 'Two cross-battery directions. Three forecast horizons.', fontsize=22)
fig.legend(handles=[Patch(color=colors[0], label='Report branch removed'),
                    Patch(color=colors[1], label='Adaptive semantic gating (full)')],
           loc='upper right', bbox_to_anchor=(.97, .849), frameon=False, ncol=2)
fig.text(.075, .815, 'Train B0005 + B0006 → Test B0007', fontsize=13, weight='bold')
fig.text(.075, .438, 'Train B0007 → Test B0005 + B0006', fontsize=13, weight='bold')
for row_index, split in enumerate(splits):
    for col_index, horizon in enumerate(horizons):
        record = lookup[split, horizon]
        values = [float(record['adaptive_no_report']), float(record['adaptive_semantic_gating'])]
        delta = float(record['report_branch_gain'])
        assert abs((values[1] - values[0]) - delta) < 1e-12
        ax = axes[row_index, col_index]
        ax.set_facecolor('#f0eee8')
        bars = ax.bar([0, 1], values, width=.55, color=colors, zorder=3)
        ax.bar_label(bars, labels=[f'{v:.3f}' for v in values], padding=6, fontsize=12)
        ax.set_title(f'{horizon} cycle' + ('s' if horizon != 1 else '') + f' ahead · n = {samples[split, horizon]}',
                     fontsize=12, loc='left', pad=14)
        ax.set_ylim(0, 1)
        ax.set_yticks([0, .25, .5, .75, 1])
        ax.set_xlim(-.6, 1.6)
        ax.set_xticks([0, 1], ['Removed', 'Full'])
        ax.tick_params(axis='both', length=0, pad=7)
        ax.grid(axis='y', color='#d1d4d1', linewidth=.7, zorder=0)
        if col_index == 0:
            ax.set_ylabel('Test F1')
        ax.text(.5, -.23, f'Full − removed: {delta * 100:+.2f} percentage points',
                transform=ax.transAxes, ha='center', fontsize=10)
fig.text(.075, .062, '3 batteries · 504 cycles in source cohort · seed 20260811 · matched joint training', fontsize=11)
fig.text(.075, .032, 'Pooled test-cycle F1. Correlated cycles and overlapping horizons; no significance test. Risk includes persistence.', fontsize=10)
OUT.mkdir(parents=True, exist_ok=True)
fig.savefig(OUT / 'ts2r-matched-ablation.png', dpi=150, facecolor=fig.get_facecolor())
fig.savefig(OUT / 'ts2r-matched-ablation.svg', facecolor=fig.get_facecolor())
plt.close(fig)
sources = [SOURCE / 'validation/matched_ablation_deltas.csv', SOURCE / 'adaptive_ablation.csv']
manifest = {'files': ['ts2r-matched-ablation.png', 'ts2r-matched-ablation.svg'],
            'method': 'Plot original matched ablation F1, test sample counts and report-branch deltas; no model rerun.',
            'sources': [{'path': str(p.relative_to(ROOT.parent)).replace('\\', '/'),
                         'sha256': hashlib.sha256(p.read_bytes()).hexdigest()} for p in sources]}
(OUT / 'ts2r-matched-ablation.sources.json').write_text(json.dumps(manifest, indent=2) + '\n', encoding='utf-8')
print('Rendered 6 matched TS2R settings from the current audit CSVs.')
