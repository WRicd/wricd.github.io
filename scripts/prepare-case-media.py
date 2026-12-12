"""Refresh the original case images and three offline Vidi examples."""
from pathlib import Path
import shutil
import subprocess
import tempfile

from case_media import OUT, ROOT, project_files, source_record, update_manifest

SOURCES = {
    'undelivered-river.jpg': 'Undelivered/prototype/assets/field/p01-01a-clock-1103.jpg',
    'undelivered-clearance.jpg': 'Undelivered/prototype/assets/field/r02-xizang-clearance.jpg',
    'undelivered-history.png': 'Undelivered/output/prototype-preview/causal-history.png',
    'deedscape-prelude.png': 'DeedScape/docs/previews/continuous-narrative-desktop.png',
    'deedscape-reader.png': 'DeedScape/docs/previews/soft-light-reader-desktop.png',
    'deedscape-ending.png': 'DeedScape/docs/previews/ending-final-desktop.png',
    'ad-ablation.png': 'AD-TabFusion/outputs/phase_d/figures/transition_ablation.png',
    'ad-coverage.png': 'AD-TabFusion/outputs/phase_d/figures/risk_coverage_curve.png',
    'ad-horizons.png': 'AD-TabFusion/outputs/phase_d/figures/mci_risk_by_horizon.png',
    'shield-fidelity.png': 'ShieldRL/analysis/r1_fidelity_scatter.png',
    'ts2r-signal.png': 'TS2R/results/figures/b0005_voltage_temperature.png',
}
groups = {}
for name, relative in SOURCES.items():
    project, path = relative.split('/', 1)
    groups.setdefault(project, {})[name] = path
images = {}
for project, paths in groups.items():
    images.update(zip(paths, project_files(project, *paths.values()), strict=True))
manifest = [source_record(name, source) for name, source in images.items()]

# Export the actual Rust generator without installing or launching the desktop app.
# Only serde serialization annotations are removed; algorithm code is unchanged.
source, = project_files('Vidi', 'src-tauri/src/badge.rs')
rust = source.read_text(encoding='utf-8').replace('use serde::Serialize;', '')
rust = rust.replace('Debug, Serialize, Clone', 'Debug, Clone').replace('#[serde(rename_all = "camelCase")]','')
wrapper = r'''
fn main() {
    let out = std::env::args().nth(1).unwrap();
    for (name, minutes, shots, speed, apex, hr) in [
        ("vidi-01.svg", 30.0, 400, 45.0, 1.5, 120.0),
        ("vidi-02.svg", 60.0, 1200, 65.0, 1.8, 155.0),
        ("vidi-03.svg", 90.0, 1800, 95.0, 2.2, 175.0)
    ] {
        let badge = generate_badge(1794441600000, minutes, shots, speed, apex, hr, "classic", "court");
        assert_eq!(badge.curve_type, "parametric3d");
        assert!(!badge.ring_panels.is_empty());
        // Parametric badges use the identity frame in the original BadgeMark.
        let (cx, cy, scale) = (0.5, 0.5, 1.0);
        let mut svg = String::from(r##"<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><title>Vidi badge generated from example training metrics</title><defs><clipPath id="clip"><circle cx="100" cy="100" r="94"/></clipPath></defs><circle cx="100" cy="100" r="96" fill="#fff"/><g clip-path="url(#clip)">"##);
        for p in badge.ring_panels {
            let pts = p.points.iter().map(|q| format!("{:.3},{:.3}",((q[0]-cx)*scale+0.5)*180.0+10.0,((q[1]-cy)*scale+0.5)*180.0+10.0)).collect::<Vec<_>>().join(" ");
            svg += &format!("<polygon points=\"{}\" fill=\"{}\" opacity=\"{:.3}\" stroke=\"{}\" stroke-width=\"0.25\" stroke-linejoin=\"round\"/>",pts,p.color,p.opacity,p.color);
        }
        svg += "</g></svg>";
        std::fs::write(std::path::Path::new(&out).join(name),svg).unwrap();
    }
}
'''
with tempfile.TemporaryDirectory(prefix='.portfolio-vidi-', dir=ROOT) as temp:
    assert Path(temp).resolve().is_relative_to(ROOT.resolve())
    code = Path(temp) / 'export.rs'
    binary = Path(temp) / 'export.wasm'
    code.write_text(rust + wrapper, encoding='utf-8')
    subprocess.run(['rustc', '--target', 'wasm32-wasip1', '--edition=2021', '-Awarnings', str(code), '-o', str(binary)], check=True)
    runner = "const fs=require('node:fs');const {WASI}=require('node:wasi');const wasi=new WASI({version:'preview1',args:['export','/out'],preopens:{'/out':process.argv[2]}});WebAssembly.instantiate(fs.readFileSync(process.argv[1]),{wasi_snapshot_preview1:wasi.wasiImport}).then(({instance})=>wasi.start(instance));"
    subprocess.run(['node', '--no-warnings', '-e', runner, str(binary), temp], check=True)
    badges = [f'vidi-{i:02}.svg' for i in range(1, 4)]
    manifest.append(source_record(', '.join(badges), source,
        'Standard parametric3d badges exported with generate_badge. Fixed timestamp 1794441600000, '
        'classic/court. Three synthetic sessions, rendered as SVG using the BadgeMark projection.'))
    # Only touch the published images after the original generator has succeeded.
    OUT.mkdir(parents=True, exist_ok=True)
    for name, path in images.items():
        shutil.copyfile(path, OUT / name)
    for name in badges:
        shutil.copyfile(Path(temp) / name, OUT / name)
    update_manifest(manifest)
print(f'Imported {len(SOURCES)} images and exported 3 real Vidi algorithm samples.')
