"""Generate approved course clips through an operator's local Aina TTS service.
The web app never calls this service. By default only the four pilot texts are
generated. Use --all only after linguistic review and checking the voice licence.
"""
import argparse
import json
import pathlib
import subprocess
import tempfile
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--voice", choices=["gina", "lluc"], required=True)
parser.add_argument("--port", type=int, default=8000)
parser.add_argument("--all", action="store_true", help="Generate the full course after approving the pilot")
parser.add_argument("--level", choices=["A0", "A1", "A2", "B1", "B2", "C1"], help="Generate a single level after approving the pilot")
parser.add_argument("--overwrite", action="store_true", help="Regenerate existing MP3s")
args = parser.parse_args()
if args.all and args.level:
    parser.error("Choose either --all or --level.")
if not 1 <= args.port <= 65535:
    parser.error("Invalid port")
mode = "inventory" if args.all or args.level else "pilot"
entries = json.loads(subprocess.check_output(["node", str(ROOT / "tools/audio-catalog.mjs"), mode], text=True, encoding="utf-8"))
if args.level:
    entries = [e for e in entries if any(u["level"] == args.level for u in e["uses"])]
endpoint = f"http://127.0.0.1:{args.port}/api/tts"
for index, entry in enumerate(entries, 1):
    destination = ROOT / entry["file"]
    if destination.exists() and not args.overwrite:
        print(f"{index}/{len(entries)} existing {entry['id']}", flush=True)
        continue
    destination.parent.mkdir(parents=True, exist_ok=True)
    data = json.dumps({"language": "ca-va", "voice": args.voice, "type": "text", "text": entry["text"]}, ensure_ascii=False).encode("utf-8")
    request = urllib.request.Request(endpoint, data=data, headers={"Content-Type": "application/json"}, method="POST")
    # Keep temporary files outside the public directory; only valid clips are installed.
    with tempfile.TemporaryDirectory() as temp:
        wav = pathlib.Path(temp) / "speech.wav"
        mp3 = pathlib.Path(temp) / "speech.mp3"
        with urllib.request.urlopen(request, timeout=300) as response:
            if response.status != 200:
                raise RuntimeError(f"Synthesis failed: {response.status}")
            wav.write_bytes(response.read(40 * 1024 * 1024 + 1))
        if wav.stat().st_size > 40 * 1024 * 1024:
            raise RuntimeError("Unexpectedly large response")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(wav), "-vn", "-c:a", "libmp3lame", "-b:a", "64k", "-ac", "1", str(mp3)], check=True)
        subprocess.run(["ffmpeg", "-v", "error", "-i", str(mp3), "-f", "null", "-"], check=True)
        # Atomic write in the destination directory.
        with tempfile.NamedTemporaryFile(dir=destination.parent, delete=False) as staging:
            staging.write(mp3.read_bytes())
            staging_path = pathlib.Path(staging.name)
        staging_path.replace(destination)
    print(f"{index}/{len(entries)} generated {entry['id']}", flush=True)
print("Generation finished. Review pronunciation and completeness before publishing.")
print("After approval: node tools/audio-catalog.mjs manifest")
