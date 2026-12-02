#!/usr/bin/env python3
"""mp3_seq.py – tålmodig, sekventiell röstgenerering (en i taget)."""
import hashlib, json, os, subprocess, time

from omni import speak  # Shipholm's voice omni; needs SHIPHOLM_API_KEY

HERE = os.path.dirname(os.path.abspath(__file__))
LJUD = os.path.join(HERE, "public", "ljud")
os.makedirs(LJUD, exist_ok=True)
VOICE = "sv-SE-SofieNeural"  # the old voice's name: kept only so the file ids stay the same
lista = json.load(open(os.path.join(HERE, "stemmer.json"), encoding="utf-8"))


def synth(text):
    fid = hashlib.sha1((VOICE + "|" + text).encode("utf-8")).hexdigest()[:10]
    path = os.path.join(LJUD, fid + ".mp3")
    if os.path.exists(path) and os.path.getsize(path) > 400:
        return fid
    if speak(text, path):
        return fid
    return None


lines, miss = {}, 0
for i, text in enumerate(lista, 1):
    fid = synth(text)
    if not fid:
        miss += 1
        print("MISS", text[:70], flush=True)
        continue
    lines[text] = fid
    print(f"{i}/{len(lista)}", flush=True)
    time.sleep(2)
with open(os.path.join(LJUD, "lines.js"), "w", encoding="utf-8") as f:
    f.write("window.__ROST = " + json.dumps(lines, ensure_ascii=False, indent=1) + ";\n")
print(f"klart: {len(lines)} filer, {miss} miss", flush=True)
raise SystemExit(1 if miss else 0)
