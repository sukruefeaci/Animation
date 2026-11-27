#!/usr/bin/env python3
"""ElevenLabs Turkce seslendirme + kelime zamanlari (anahtar proxy tarafindan eklenir).
Kullanim: python3 tr_tts_eleven.py senaryo.txt ses [--only 3,5]
"""
import base64, json, os, re, ssl, subprocess, sys, urllib.request

VOICES = {
    # ses id, ayarlar
    "HİKMET": ("mF7tIc9VLrznhGooGjaT", {"stability": 0.62, "similarity_boost": 0.8, "style": 0.12, "use_speaker_boost": True}),
    "TUNCAY": ("DUnzBkwtjRWXPr6wRbmL", {"stability": 0.30, "similarity_boost": 0.8, "style": 0.55, "use_speaker_boost": True}),
}
MODEL = "eleven_multilingual_v2"
CA = os.path.expanduser("~/.ccr/ca-bundle.crt")
CTX = ssl.create_default_context(cafile=CA) if os.path.exists("/root/.ccr/ca-bundle.crt") else None


def tts(text, voice, settings, prev_text, next_text):
    body = {"text": text, "model_id": MODEL, "voice_settings": settings}
    if prev_text: body["previous_text"] = prev_text
    if next_text: body["next_text"] = next_text
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{voice}/with-timestamps?output_format=mp3_44100_128",
        data=json.dumps(body).encode(), method="POST",
        headers={"xi-api-key": "proxy-injected", "Content-Type": "application/json"})
    with urllib.request.urlopen(req, context=CTX, timeout=120) as r:
        return json.load(r)


def words_from(al):
    chars, st, en = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
    out, cur, s = [], "", None
    for c, a, b in zip(chars, st, en):
        if c.isspace():
            if cur: out.append({"w": cur, "start": s, "end": e})
            cur, s = "", None
            continue
        if s is None: s = a
        cur += c; e = b
    if cur: out.append({"w": cur, "start": s, "end": e})
    return out


def dur(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]))


def main():
    script, outdir = sys.argv[1], sys.argv[2]
    only = set(int(x) for x in sys.argv[sys.argv.index("--only") + 1].split(",")) if "--only" in sys.argv else None
    os.makedirs(outdir, exist_ok=True)
    lines = []
    for raw in open(script, encoding="utf-8"):
        m = re.match(r"^([A-ZÇĞİÖŞÜ]+):\s*(.+)$", raw.strip())
        if m: lines.append((m.group(1), m.group(2)))
    meta = []
    for i, (spk, text) in enumerate(lines, 1):
        p = os.path.join(outdir, f"{i:02d}.mp3")
        jp = os.path.join(outdir, f"{i:02d}.json")
        if only is None or i in only or not os.path.exists(p):
            voice, st = VOICES[spk]
            prev_t = lines[i - 2][1] if i > 1 and lines[i - 2][0] == spk else None
            r = tts(text, voice, st, prev_t, None)
            open(p, "wb").write(base64.b64decode(r["audio_base64"]))
            json.dump({"speaker": spk, "text": text, "words": words_from(r["alignment"])},
                      open(jp, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        d = json.load(open(jp, encoding="utf-8"))
        d.update(i=i, file=p, dur=round(dur(p), 3))
        meta.append(d)
        print(f"[{i:02d}] {spk}: {d['dur']:.2f} sn  {text}")
    json.dump(meta, open(os.path.join(outdir, "lines.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
