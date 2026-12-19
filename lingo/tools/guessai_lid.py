# Run three language-ID AIs (Whisper large-v3, SpeechBrain VoxLingua107, Meta MMS-LID-4017) on exact clips, CPU, resumable.
# Usage: python tools/guessai_lid.py clips.json cache/guessai/lid_out.json
# clips.json: [{"key":..., "wav":..., "start":s, "dur":s}]
import sys, json, gc
import numpy as np, soundfile as sf, torch, langcodes

clips = json.load(open(sys.argv[1], encoding="utf8"))
import os
out = json.load(open(sys.argv[2], encoding="utf8")) if os.path.exists(sys.argv[2]) else {}
for c in clips: out.setdefault(c["key"], {"start": c["start"], "dur": c["dur"]})
save = lambda: json.dump(out, open(sys.argv[2], "w", encoding="utf8"), ensure_ascii=False, indent=1)
need = lambda k: [c for c in clips if k not in out[c["key"]]]

def load(c):
    a, sr = sf.read(c["wav"], dtype="float32")
    assert sr == 16000
    s = int(c["start"] * sr)
    return a[s:s + int(c["dur"] * sr)]

def name(code):
    return code

def top3(pairs):
    pairs = sorted(pairs, key=lambda p: -p[1])[:3]
    return [[n, round(float(p) * 100, 1)] for n, p in pairs]

# 1. Whisper large-v3 (faster-whisper, CPU int8)
from faster_whisper import WhisperModel
m = WhisperModel("large-v3", device="cpu", compute_type="int8", cpu_threads=4) if need("whisper") else None
for c in need("whisper"):
    lang, prob, allp = m.detect_language(load(c))
    out[c["key"]]["whisper"] = top3([(name(l), p) for l, p in allp])
    print("whisper", c["key"], out[c["key"]]["whisper"], flush=True); save()
del m; gc.collect()

# 2. SpeechBrain VoxLingua107 ECAPA
from speechbrain.inference.classifiers import EncoderClassifier
from speechbrain.utils.fetching import LocalStrategy
vx = None if not need("vox") else EncoderClassifier.from_hparams(source="speechbrain/lang-id-voxlingua107-ecapa",
                                    savedir="vox_model", local_strategy=LocalStrategy.COPY)
labels = vx.hparams.label_encoder if vx else None
for c in need("vox"):
    logp = vx.classify_batch(torch.tensor(load(c)).unsqueeze(0))[0][0]
    p = torch.softmax(logp, dim=-1)
    idx = torch.topk(p, 3).indices.tolist()
    pairs = []
    for i in idx:
        lab = labels.decode_ndim(i)  # e.g. "mn: Mongolian"
        pairs.append((lab.split(": ", 1)[-1], p[i].item()))
    out[c["key"]]["vox"] = top3(pairs)
    print("vox", c["key"], out[c["key"]]["vox"], flush=True); save()
del vx; gc.collect()

# 3. Meta MMS-LID-4017
from transformers import AutoFeatureExtractor, Wav2Vec2ForSequenceClassification
fe = AutoFeatureExtractor.from_pretrained("facebook/mms-lid-4017")
mm = Wav2Vec2ForSequenceClassification.from_pretrained("facebook/mms-lid-4017", low_cpu_mem_usage=True, torch_dtype=torch.bfloat16).eval()
for c in need("mms"):
    inp = fe(load(c), sampling_rate=16000, return_tensors="pt"); inp = {k: (v.to(torch.bfloat16) if v.is_floating_point() else v) for k, v in inp.items()}
    with torch.no_grad():
        p = torch.softmax(mm(**inp).logits[0].float(), dim=-1)
    v, idx = torch.topk(p, 3)
    pairs = [(name(mm.config.id2label[i]), x) for i, x in zip(idx.tolist(), v.tolist())]
    out[c["key"]]["mms"] = top3(pairs)
    out[c["key"]]["mms_codes"] = [mm.config.id2label[i] for i in idx.tolist()]
    print("mms", c["key"], out[c["key"]]["mms"], flush=True); save()

json.dump(out, open(sys.argv[2], "w", encoding="utf8"), ensure_ascii=False, indent=1)
print("done")
