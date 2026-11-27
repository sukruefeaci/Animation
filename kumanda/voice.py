"""Ses isleme: ses/NN.mp3 (ElevenLabs) -> voices/LNN.wav (48k, karaktere gore islenmis, sessizlik kirpilmis)
+ voices/dur.json + voices/lips.json (agiz senkronu: her 1/24 sn icin aciklik o ve parlaklik b)
HIKMET: hafif saturasyon + 180 Hz kabarma (bogukluk); TUNCAY: 3.2 kHz varlik artisi.
Kullanim: $LIB/.venv/bin/python voice.py"""
import json, os, subprocess, numpy as np, soundfile as sf
from scipy.signal import lfilter, stft

HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000
FF = os.path.join(HERE, 'bin', 'ffmpeg')
L = json.load(open(os.path.join(HERE, 'lines.json'), encoding='utf-8'))
os.makedirs(os.path.join(HERE, 'voices'), exist_ok=True)


def peq(x, f, gain_db, q=1.0):
    A = 10 ** (gain_db / 40); w = 2 * np.pi * f / SR; al = np.sin(w) / (2 * q)
    b = [1 + al * A, -2 * np.cos(w), 1 - al * A]; a = [1 + al / A, -2 * np.cos(w), 1 - al / A]
    return lfilter(np.array(b) / a[0], np.array(a) / a[0], x)


def load(path):
    raw = subprocess.check_output([FF, '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'])
    return np.frombuffer(raw, np.float32).astype(np.float64)


def trim(y, db=-42, pad=.03):
    w = int(.01 * SR); e = np.sqrt(np.convolve(y ** 2, np.ones(w) / w, 'same'))
    on = np.where(20 * np.log10(e + 1e-9) > db + 20 * np.log10(np.abs(y).max() + 1e-9))[0]
    if not len(on): return y
    a = max(0, on[0] - int(pad * SR)); b = min(len(y), on[-1] + int(pad * SR))
    y = y[a:b].copy(); f = int(.01 * SR); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    return y


dur, lips = {}, {}
for l in L:
    y = trim(load(os.path.join(HERE, l['file'])))
    y = y / (np.abs(y).max() + 1e-9) * .9
    if l['who'] == 'HİKMET':
        sat = np.tanh(y * 2.4) / np.tanh(2.4); y = .75 * y + .25 * sat
        y = peq(y, 180, 2.5, .8); y = peq(y, 2800, -1.0, 1.0)
    else:
        y = peq(y, 3200, 2.0, .9)
    y = y / (np.abs(y).max() + 1e-9) * .9
    sf.write(os.path.join(HERE, 'voices', l['id'] + '.wav'), y.astype(np.float32), SR)
    dur[l['id']] = round(len(y) / SR, 3)
    hop = SR // 24; win = int(.05 * SR)
    f, _, Z = stft(y, SR, nperseg=win, noverlap=win - hop, nfft=4096, boundary='zeros')
    S = np.abs(Z); rms = np.sqrt((S ** 2).mean(0)); p = np.percentile(rms, 95) + 1e-9
    cen = (S * f[:, None]).sum(0) / (S.sum(0) + 1e-9)
    lips[l['id']] = {'o': [round(float(np.clip((r / p - .1) / .8, 0, 1)), 2) for r in rms],
                     'b': [round(float(np.clip((c - 1200) / 2600, 0, 1)), 2) for c in cen]}
    print(l['id'], l['who'], dur[l['id']])
json.dump(dur, open(os.path.join(HERE, 'voices/dur.json'), 'w'), indent=0)
json.dump(lips, open(os.path.join(HERE, 'voices/lips.json'), 'w'))
