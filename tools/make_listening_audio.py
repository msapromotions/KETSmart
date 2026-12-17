"""Make the Listening recordings (audio/listening/*.mp3) from the scripts in practice/listening.js.

The voices are Kokoro (open-source neural text-to-speech, Apache-2.0), British English.
Each recording is played twice, as in the exam. The app plays a recording only while
its script still matches (practice/listening-audio.js keeps a fingerprint of each one);
after you change a script, the app reads that question with the browser's own voices
until you run this again.

  pip install kokoro-onnx soundfile numpy
  # model files: https://github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0)
  node -e 'global.window={};require("./practice/listening.js");require("./practice/listening-round2.js");console.log(JSON.stringify(window.KET_PRACTICE))' > /tmp/listening.json
  python tools/make_listening_audio.py /tmp/listening.json /path/to/kokoro-v1.0.onnx /path/to/voices-v1.0.bin

Recordings whose script has not changed since the last run (same fingerprint, MP3 already there) are kept as they are.
"""
import json, os, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

SR = 24000
NARRATOR = 'bf_isabella'
WOMEN = ['bf_emma', 'bf_alice']
MEN = ['bm_lewis', 'bm_daniel']
# children: a younger-sounding voice, raised a little in pitch (factor), same speed
GIRL, BOY = ('bf_lily', 1.07), ('bm_fable', 1.13)
LETTERS = dict(zip('ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'ay bee see dee ee eff jee aitch eye jay kay ell em en oh pee queue ar ess tee you vee double-you ex why zed'.split()))


def fingerprint(text):  # same as kAudioHash() in index.html
    h = 5381
    for ch in text:
        h = ((h * 33) ^ ord(ch)) & 0xFFFFFFFF
    return format(h, 'x')


def say_letters(t):  # "H-O-L-L-I-S" -> spoken letter by letter
    return re.sub(r'\b[A-Z](?:-[A-Z])+\b', lambda m: ', '.join(LETTERS[c] for c in m.group(0).split('-')), t)


def main(data_path, model, voices):
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out = os.path.join(root, 'audio', 'listening')
    os.makedirs(out, exist_ok=True)
    k = Kokoro(model, voices)
    data = json.load(open(data_path, encoding='utf-8'))
    cache = {}

    def tts(voice, text, pitch=1.0, speed=0.95):
        key = (voice, text, pitch)
        if key not in cache:
            s, sr = k.create(say_letters(text), voice=voice, speed=speed / pitch, lang='en-gb')
            if pitch != 1.0:  # resample: higher pitch, back to normal speed
                n = int(len(s) / pitch)
                s = np.interp(np.linspace(0, len(s) - 1, n), np.arange(len(s)), s)
            cache[key] = s.astype(np.float32)
        return cache[key]

    sil = lambda sec: np.zeros(int(SR * sec), np.float32)
    manifest, old = {}, {}
    man_path = os.path.join(root, 'practice', 'listening-audio.js')
    if os.path.exists(man_path):
        m = re.search(r'window\.KET_AUDIO = (\{.*\});', open(man_path, encoding='utf-8').read(), re.S)
        old = json.loads(m.group(1)) if m else {}
    for n_set, (key, Q) in enumerate(data.items()):
        cast = {'W': (WOMEN[n_set % 2], 1.0), 'M': (MEN[n_set % 2], 1.0), 'G': GIRL, 'B': BOY}

        def dialogue(lines):
            parts, prev = [], None
            for who, t in lines:
                v, p = cast[who]
                if parts:
                    parts.append(sil(0.35 if who != prev else 0.25))
                parts.append(tts(v, t, p))
                prev = who
            return parts

        jobs = []
        if Q.get('s'):
            jobs.append(('set', None, Q['s']))
        for j, it in enumerate(Q['items']):
            if it.get('s'):
                jobs.append((f'q{j}', f'Question {j + 1}. {it["q"]}', it['s']))
        for name, intro, lines in jobs:
            text = (intro + '\n' if intro else '') + '\n'.join(f'{w}: {t}' for w, t in lines)
            fid = f'{key}-{name}'
            manifest[fid] = fingerprint(text)
            if old.get(fid) == manifest[fid] and os.path.exists(os.path.join(out, fid + '.mp3')):
                continue  # script unchanged: keep the recording
            once = dialogue(lines)
            parts = [sil(0.3)]
            if intro:
                parts += [tts(NARRATOR, intro), sil(1.6)]
            parts += once + [sil(1.8), tts(NARRATOR, 'Now listen again.'), sil(1.0)] + once + [sil(0.5)]
            wav = np.concatenate(parts)
            with tempfile.NamedTemporaryFile(suffix='.wav') as f:
                sf.write(f.name, wav, SR)
                subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f.name, '-af', 'loudnorm=I=-18:TP=-1.5',
                                '-ar', '24000', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '40k',
                                os.path.join(out, fid + '.mp3')], check=True)
            print(fid, round(len(wav) / SR, 1), 's', flush=True)
    with open(man_path, 'w', encoding='utf-8') as f:
        f.write('// Made by tools/make_listening_audio.py: one fingerprint per recording in audio/listening/.\n'
                '// A recording plays only while its script still matches; otherwise the browser reads the script.\n'
                'window.KET_AUDIO = ' + json.dumps(manifest, indent=0) + ';\n')


if __name__ == '__main__':
    main(*sys.argv[1:4])
