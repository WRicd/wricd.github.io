"""Render both TS2R comparisons from one audit, without training models."""
import csv
from case_media import OUT, project_files, source_record, update_manifest

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Patch

deltas, ablation, results = project_files(
    'TS2R', 'results/validation/matched_ablation_deltas.csv',
    'results/adaptive_ablation.csv', 'results/adaptive_results.csv')
with deltas.open(encoding='utf-8-sig') as f:
    rows = list(csv.DictReader(f))
with ablation.open(encoding='utf-8-sig') as f:
    ablations = list(csv.DictReader(f))
with results.open(encoding='utf-8-sig') as f:
    baselines = list(csv.DictReader(f))

splits = ['B0005_B0006_to_B0007', 'B0007_to_B0005_B0006']
horizons = [1, 5, 10]
assert len(rows) == 6
lookup = {(r['split'], int(r['horizon'])): r for r in rows}
assert set(lookup) == {(s, h) for s in splits for h in horizons}

def paired_scores(records, left, right):
    data = {(r['split'], int(r['horizon']), r['model']): r for r in records}
    comparisons = {}
    for key in lookup:
        a, b = data[(*key, left)], data[(*key, right)]
        assert a['seed'] == b['seed'] == '20260811'
        assert a['test_samples'] == b['test_samples']
        comparisons[key] = (float(a['f1']), float(b['f1']), int(a['test_samples']))
    return comparisons


standalone = paired_scores(baselines, 'numeric_only', 'report_only')
matched = paired_scores(ablations, 'adaptive_no_report', 'adaptive_semantic_gating')
for key, (left, right, n) in matched.items():
    assert n == standalone[key][2]
    assert left == float(lookup[key]['adaptive_no_report'])
    assert right == float(lookup[key]['adaptive_semantic_gating'])
    assert abs(right - left - float(lookup[key]['report_branch_gain'])) < 1e-12
assert sum(b > a for a, b, _ in standalone.values()) == 5
assert all(b < a for a, b, _ in matched.values())

plt.rcParams.update({'svg.hashsalt': 'ts2r', 'font.family': 'DejaVu Sans', 'font.size': 11,
                     'svg.fonttype': 'none', 'axes.spines.top': False,
                     'axes.spines.right': False, 'axes.edgecolor': '#a9afaf',
                     'text.color': '#18252c', 'axes.labelcolor': '#18252c',
                     'xtick.color': '#18252c', 'ytick.color': '#53616a'})
for filename, title, scores, labels, legend, difference, training in [
    ('ts2r-standalone', 'STANDALONE MODELS', standalone,
     ['Numeric', 'Report'], ['Numeric features only', 'Report only'],
     'Report − numeric', 'separate training per horizon'),
    ('ts2r-matched-ablation', 'MATCHED REPORT-BRANCH ABLATION', matched,
     ['Removed', 'Full'], ['Report branch removed', 'Adaptive semantic gating (full)'],
     'Full − removed', 'matched joint training'),
]:
    fig, axes = plt.subplots(2, 3, figsize=(14, 9), sharey=True)
    fig.patch.set_facecolor('#f0eee8')
    fig.subplots_adjust(left=.075, right=.97, top=.77, bottom=.15, hspace=.72, wspace=.28)
    colors = ['#263c49', '#8b9eaa']
    fig.text(.075, .94, f'TS2R / {title}', fontsize=17)
    fig.text(.075, .888, 'Two cross-battery directions. Three forecast horizons.', fontsize=22)
    fig.legend(handles=[Patch(color=colors[0], label=legend[0]),
                        Patch(color=colors[1], label=legend[1])],
               loc='upper right', bbox_to_anchor=(.97, .849), frameon=False, ncol=2)
    fig.text(.075, .815, 'Train B0005 + B0006 → Test B0007', fontsize=13, weight='bold')
    fig.text(.075, .438, 'Train B0007 → Test B0005 + B0006', fontsize=13, weight='bold')
    for row_index, split in enumerate(splits):
        for col_index, horizon in enumerate(horizons):
            left, right, n = scores[split, horizon]
            values = [left, right]
            delta = right - left
            ax = axes[row_index, col_index]
            ax.set_facecolor('#f0eee8')
            bars = ax.bar([0, 1], values, width=.55, color=colors, zorder=3)
            ax.bar_label(bars, labels=[f'{v:.3f}' for v in values], padding=6, fontsize=12)
            ax.set_title(f'{horizon} cycle' + ('s' if horizon != 1 else '') + f' ahead · n = {n}',
                         fontsize=12, loc='left', pad=14)
            ax.set_ylim(0, 1)
            ax.set_yticks([0, .25, .5, .75, 1])
            ax.set_xlim(-.6, 1.6)
            ax.set_xticks([0, 1], labels)
            ax.tick_params(axis='both', length=0, pad=7)
            ax.grid(axis='y', color='#d1d4d1', linewidth=.7, zorder=0)
            if col_index == 0:
                ax.set_ylabel('Test F1')
            ax.text(.5, -.23, f'{difference}: {delta * 100:+.2f} percentage points',
                    transform=ax.transAxes, ha='center', fontsize=10)
    fig.text(.075, .062, f'3 batteries · 504 cycles in source cohort · seed 20260811 · {training}', fontsize=11)
    fig.text(.075, .032, 'Pooled test-cycle F1. Correlated cycles and overlapping horizons; no significance test. Risk includes persistence.', fontsize=10)
    OUT.mkdir(parents=True, exist_ok=True)
    output = OUT / f'{filename}.svg'
    fig.savefig(output, facecolor=fig.get_facecolor(), metadata={'Date': None})
    svg = output.read_text(encoding='utf-8')
    output.write_text('\n'.join(line.rstrip() for line in svg.splitlines()) + '\n', encoding='utf-8')
    plt.close(fig)
    print(f'{filename}: higher F1 in {sum(b > a for a, b, _ in scores.values())}/6 settings')

update_manifest([
    source_record('ts2r-standalone.svg', results, 'scripts/prepare-ts2r-figure.py'),
    source_record('ts2r-matched-ablation.svg', deltas, 'scripts/prepare-ts2r-figure.py'),
])
