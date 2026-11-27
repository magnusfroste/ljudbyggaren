#!/usr/bin/env python3
"""generate.py – samlar exakt de meningar Ljudbyggaren säger (även de som byggs i app.js)."""
import json, os, subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
raw = subprocess.run(["node", "-e",
                      "global.window={};require('./public/data.js');console.log(JSON.stringify(window.ORD))"],
                     cwd=HERE, capture_output=True, text=True, check=True).stdout
ORD = json.loads(raw)

rader = []

def lägg(s):
    s = (s or "").strip()
    if s:
        rader.append(s)

def stor(w):
    return w[0].upper() + w[1:]

for n in ("1", "2", "3"):
    lägg(ORD["NIVA_TAL"][n])
    for d in ORD["NIVA"][n]:
        w = d["ord"]
        lägg(stor(w) + ".")
        lägg("Rätt! " + stor(w) + ".")
        for ch in w:
            lägg("Nästa bokstav är " + ch + ".")

# fasta meningar ur app.js
lägg("Lyssna och bygg ordet.")
lägg("Nästan. Lyssna igen och prova.")
for n in (1, 2, 3):
    lägg(f"Nivå {n} klar. 5 stjärnor!")

seen, ut = set(), []
for r in rader:
    if r not in seen:
        seen.add(r); ut.append(r)
json.dump(ut, open(os.path.join(HERE, "stemmer.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(ut), "meningar")
