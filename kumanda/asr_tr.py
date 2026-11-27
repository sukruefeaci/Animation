import json, sys, difflib, re
from faster_whisper import WhisperModel
m = WhisperModel("small", compute_type="int8")
norm = lambda s: re.sub(r"[^\wçğıöşüâ ]", "", s.replace("İ","i").replace("I","ı").lower()).split()
for d in json.load(open("ses/lines.json", encoding="utf-8")):
    segs, _ = m.transcribe(d["file"], language="tr", beam_size=5)
    got = " ".join(s.text.strip() for s in segs)
    r = difflib.SequenceMatcher(None, norm(d["text"]), norm(got)).ratio()
    print(f"{d['i']:02d} {'OK ' if r>=0.85 else 'BAK'} {r:.2f} | {d['text']} | {got}")
