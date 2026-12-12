"""Shared source lookup and provenance for the portfolio's media exporters."""
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WORKSPACE = ROOT.parent
OUT = ROOT / 'assets/images/cases'


def project_files(project, *paths):
    """Select a single complete checkout, preferring the active workspace."""
    missing = []
    for base in (WORKSPACE / project, WORKSPACE / 'Archive' / project):
        files = [base / path for path in paths]
        absent = [str(p) for p in files if not p.is_file()]
        if not absent:
            return files
        missing.extend(absent)
    raise FileNotFoundError(f'No complete {project} source set. Missing files:\n' + '\n'.join(missing))


def source_record(name, source, method=None):
    record = {
        'file': name,
        'source': source.relative_to(WORKSPACE).as_posix(),
        'sha256': hashlib.sha256(source.read_bytes()).hexdigest(),
    }
    if method:
        record['method'] = method
    return record


def update_manifest(records):
    """Preserve entries for manually prepared media and the other exporter."""
    path = OUT / 'manifest.json'
    current = json.loads(path.read_text(encoding='utf-8')) if path.exists() else []
    by_file = {item['file']: item for item in current}
    if len(by_file) != len(current):
        raise ValueError(f'Duplicate file in {path}')
    for record in records:
        by_file[record['file']] = record
    payload = json.dumps(list(by_file.values()), ensure_ascii=False, indent=2) + '\n'
    if not path.exists() or path.read_text(encoding='utf-8') != payload:
        path.write_text(payload, encoding='utf-8')
