"""Generate NHV review clips with one's own local copy of the official Matxa demo.
Never calls the public Hugging Face demo. Existing published clips are preserved.
"""
import argparse
import ast
import os
import sys
import json
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
LEVELS = ('A0', 'A1', 'A2', 'B1', 'B2', 'C1')


def split_text(text, limit=500):
    """Split long texts at sentence boundaries when possible, else at whitespace."""
    parts = []
    while len(text) > limit:
        boundary = [m.end() for m in re.finditer(r'[.!?…][”»\"]?\s+', text[:limit+1]) if m.end() <= limit]
        at = boundary[-1] if boundary else text.rfind(' ', 0, limit+1)
        if at <= 0:
            raise ValueError('No safe text boundary within the model input limit')
        parts.append(text[:at].strip())
        text = text[at:].lstrip()
    if text:
        parts.append(text.strip())
    return parts


def valid_mp3(path):
    if not path.is_file():
        return False
    p = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=codec_name:format=duration', '-of', 'json', str(path)], capture_output=True, text=True)
    if p.returncode:
        return False
    try:
        info = json.loads(p.stdout)
        return info['streams'][0]['codec_name'] == 'mp3' and float(info['format']['duration']) > 0
    except (ValueError, KeyError, IndexError):
        return False


def load_engine(source):
    """Load inference only from the pinned official Space, without its obsolete GUI."""
    source = source.resolve()
    text = source.read_text(encoding="utf-8")
    tree = ast.parse(text, filename=str(source))
    funcs = [n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == "tts"]
    if len(funcs) != 1:
        raise RuntimeError("Expected one official Matxa tts function")
    end = funcs[0].end_lineno
    os.chdir(source.parent)
    sys.path.insert(0, str(source.parent))
    namespace = {"__file__": str(source), "__name__": "nhv_matxa_inference"}
    exec(compile("\n".join(text.splitlines()[:end]) + "\n", str(source), "exec"), namespace)
    return namespace["tts"]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--level', choices=LEVELS, default='A0')
    parser.add_argument('--port', type=int, default=7860)
    parser.add_argument('--limit', type=int, help='Generate at most this many new clips')
    parser.add_argument('--output', type=Path, default=ROOT / 'audio-review')
    parser.add_argument('--engine', type=Path, help='Official local infer_onnx.py (no Gradio server)')
    parser.add_argument('--inventory', type=Path, help='Precomputed curriculum JSON for container use')
    args = parser.parse_args()
    if not 1 <= args.port <= 65535 or (args.limit is not None and args.limit < 1):
        parser.error('Invalid port or limit')
    output = args.output.resolve()
    entries = json.loads(args.inventory.read_text(encoding='utf-8') if args.inventory else subprocess.check_output(['node', str(ROOT/'tools/audio-catalog.mjs'), 'inventory'], encoding='utf-8'))
    if args.engine:
        predict = load_engine(args.engine)
    else:
        from gradio_client import Client
        client = Client(f'http://127.0.0.1:{args.port}', verbose=False)
        def predict(*values):
            return client.predict(*values, api_name='/tts')
    entries = [e for e in entries if any(u['level'] == args.level for u in e['uses'])]
    if output == ROOT or output.is_relative_to(ROOT/'assets'):
        parser.error('Keep unreviewed output outside assets/')
    output.mkdir(parents=True, exist_ok=True)
    generated = 0
    for entry in entries:
        published = ROOT / entry['file']
        destination = output / Path(entry['file']).name
        if valid_mp3(published) or valid_mp3(destination):
            continue
        if args.limit is not None and generated >= args.limit:
            break
        with tempfile.TemporaryDirectory() as tmp:
            work = Path(tmp)
            names = []
            for i, part in enumerate(split_text(entry['text'])):
                audio = predict(part, 'valencia', 'gina', 0.2, 0.89)
                wav = Path(audio)
                if not wav.is_file():
                    raise RuntimeError('The local Matxa demo did not return a WAV file')
                name = f'part-{i:03}.wav'
                # Standardize each portion before concatenating. No text is changed.
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(wav), '-ar', '22050', '-ac', '1', '-c:a', 'pcm_s16le', str(work/name)], check=True)
                if args.engine:
                    wav.unlink()
                names.append(name)
            (work/'concat.txt').write_text(''.join(f"file '{n}'\n" for n in names), encoding='utf-8')
            mp3 = work/'speech.mp3'
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '1', '-i', str(work/'concat.txt'), '-c:a', 'libmp3lame', '-b:a', '64k', str(mp3)], check=True)
            if not valid_mp3(mp3):
                raise RuntimeError('Invalid generated MP3')
            subprocess.run(['ffmpeg', '-v', 'error', '-i', str(mp3), '-f', 'null', '-'], check=True)
            with tempfile.NamedTemporaryFile(dir=output, delete=False) as staging:
                temp_path = Path(staging.name)
                with mp3.open('rb') as src:
                    shutil.copyfileobj(src, staging)
            # NamedTemporaryFile starts at 0600; review MP3s must be readable by the host runner.
            temp_path.chmod(0o644)
            temp_path.replace(destination)
        generated += 1
        print(f'{args.level}: {generated} new clips · {entry["id"]}', flush=True)
    print(f'{generated} generated. Review files in {output} before publishing; the public manifest was not modified.')


if __name__ == '__main__':
    main()
