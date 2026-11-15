"""Import selected portfolio media from sibling checkouts; retain source hashes."""
from pathlib import Path
import hashlib
import json
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
WORKSPACE = ROOT.parent
OUT = ROOT / 'assets/images/cases'
OUT.mkdir(parents=True, exist_ok=True)
SOURCES = {
    'undelivered-river.jpg': 'Undelivered/prototype/assets/field/postal-clock.jpg',
    'undelivered-clearance.jpg': 'Undelivered/prototype/assets/field/clearance.jpg',
    'undelivered-desk.png': 'Undelivered/output/prototype-preview/p03-evidence-desk.png',
    'undelivered-history.png': 'Undelivered/output/prototype-preview/causal-history.png',
    'deedscape-prelude.png': 'DeedScape/docs/previews/continuous-narrative-desktop.png',
    'deedscape-reader.png': 'DeedScape/docs/previews/soft-light-reader-desktop.png',
    'deedscape-ending.png': 'DeedScape/docs/previews/ending-final-desktop.png',
    'ad-ablation.png': 'AD-TabFusion/outputs/phase_d/figures/transition_ablation.png',
    'ad-coverage.png': 'AD-TabFusion/outputs/phase_d/figures/risk_coverage_curve.png',
    'ad-horizons.png': 'AD-TabFusion/outputs/phase_d/figures/mci_risk_by_horizon.png',
    'shield-fidelity.png': 'ShieldRL/analysis/r1_fidelity_scatter.png',
    'ts2r-signal.png': 'TS2R/results/figures/b0005_voltage_temperature.png',
    'ts2r-cross-battery.png': 'TS2R/results/figures/horizon_f1_comparison.png',
}
manifest = []
for name, relative in SOURCES.items():
    source = WORKSPACE / relative
    shutil.copyfile(source, OUT / name)
    manifest.append({'file': name, 'source': relative, 'sha256': hashlib.sha256(source.read_bytes()).hexdigest()})

# Export the actual Rust generator without installing or launching the desktop app.
# Only serde serialization annotations are removed; algorithm code is unchanged.
source = WORKSPACE / 'Vidi/src-tauri/src/badge.rs'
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
        let points: Vec<[f64;2]> = badge.ring_panels.iter().flat_map(|p| p.points).collect();
        let minx = points.iter().map(|p|p[0]).fold(f64::INFINITY,f64::min);
        let maxx = points.iter().map(|p|p[0]).fold(f64::NEG_INFINITY,f64::max);
        let miny = points.iter().map(|p|p[1]).fold(f64::INFINITY,f64::min);
        let maxy = points.iter().map(|p|p[1]).fold(f64::NEG_INFINITY,f64::max);
        let (cx,cy) = ((minx+maxx)/2.0,(miny+maxy)/2.0);
        let maxr = points.iter().map(|p|((p[0]-cx).powi(2)+(p[1]-cy).powi(2)).sqrt()).fold(0.001,f64::max);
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
    subprocess.run(['node', '--no-warnings', '-e', runner, str(binary), str(OUT)], check=True)
manifest.append({'file': 'vidi-01.svg, vidi-02.svg, vidi-03.svg', 'source': 'Vidi/src-tauri/src/badge.rs', 'sha256': hashlib.sha256(source.read_bytes()).hexdigest(), 'method': 'Original Rust generator; serde annotations omitted for standalone compilation. SVG fit and polygons follow BadgeMark. Fixed timestamp 1794441600000; classic/court. Synthetic example metrics, not personal training records.'})
(OUT / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2)+'\n',encoding='utf-8')
print(f'Imported {len(SOURCES)} images and exported 3 real Vidi algorithm samples.')
