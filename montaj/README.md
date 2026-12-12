# Montaj araç seti

Dizi montajında kullanılan açık kaynak araçlar. Hepsi PyPI'dan kurulur:

```bash
python3 -m venv ~/montaj-venv
~/montaj-venv/bin/pip install -r montaj/requirements.txt
```

| İş | Araç |
|---|---|
| Klip birleştirme, geçiş, kesme, yazı | ffmpeg (sistemde), moviepy |
| Klip içindeki kesmeleri bulma | PySceneDetect + OpenCV |
| Sessiz / boş kısımları kırpma | auto-editor |
| Türkçe seslendirme + harf harf zamanlama | ElevenLabs (`/with-timestamps`) |
| Altyazı (SRT / ASS, Türkçe karakterli stil) | pysubs2 + ffmpeg libass |
| Klipler arası renk eşleme | color-matcher |
| YouTube ses seviyesi (-14 LUFS) | pyloudnorm + ffmpeg loudnorm |
| Kurguyu DaVinci Resolve / Premiere'e aktarma | OpenTimelineIO |

Notlar:
- Konuşmadan yazıya (Whisper) modelleri Hugging Face'ten iner; bu ortamda o adres kapalı.
  Altyazı zamanlaması ElevenLabs'ın seslendirme zaman damgalarından alınır.
- ElevenLabs anahtarında `speech_to_text` izni yok; Omni'nin kendi ürettiği konuşmaları
  yazıya çevirmek gerekirse bu iznin anahtara eklenmesi gerekir.
