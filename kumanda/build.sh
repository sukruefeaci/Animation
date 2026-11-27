#!/bin/sh
# KUMANDA filmini baştan üretir: sh build.sh
# Seslendirme (ses/*.mp3) ElevenLabs ile bir kez üretildi ve depoda; yeniden üretmek için: python3 tr_tts_eleven.py senaryo.txt ses
set -e
LIB=${LIB:-/root/lemo-opuscar}
export LIB
HERE=$(cd "$(dirname "$0")" && pwd)
[ -f "$LIB/core/render/video.mjs" ] || { echo "LIB'i Lemo-Opuscar kütüphane klasörüne ayarlayın"; exit 1; }
PY="$LIB/.venv/bin/python"
# ffmpeg 7+ gerekir: projedeki bin/ffmpeg (PyPI imageio-ffmpeg) varsa onu kullan
[ -x "$HERE/bin/ffmpeg" ] && export PATH="$HERE/bin:$PATH"
"$PY" "$HERE/voice.py"                               # 1. ses işleme + dudak senkronu → voices/
cd "$LIB"
node core/render/events.mjs "$HERE"                  # 2. zaman çizelgesi → events.json
"$PY" "$HERE/music/score.py"                         # 3. özgün müzik → music/score.wav
"$PY" "$HERE/mix.py"                                 # 4. efekt + diyalog + müzik + ambiyans → out/mix.wav
node "$HERE/srt.mjs"                                 # 5. altyazı → subtitles_tr.srt
node core/render/video.mjs "$HERE" --fps 24 --workers 4 --out "$HERE/out/video.mp4"   # 6. kare kare render
sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/kumanda.mp4" 24 0   # 7. birleştir + −14 LUFS
