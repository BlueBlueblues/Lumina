import json, os, sys, unicodedata
import numpy as np
import onnxruntime as ort

MODEL_DIR = r"C:\Users\周飞鹏\.gemini\antigravity\brain\60fe2995-a6c2-493f-8c3d-5f3774a3f988\scratch\bge_onnx"

class BertWordPieceTokenizer:
    def __init__(self, vocab_path: str):
        self.vocab = {}
        with open(vocab_path, "r", encoding="utf-8") as f:
            for idx, line in enumerate(f):
                self.vocab[line.rstrip("\r\n")] = idx
        self.cls_id = self.vocab.get("[CLS]", 101)
        self.sep_id = self.vocab.get("[SEP]", 102)
        self.unk_id = self.vocab.get("[UNK]", 100)

    def _is_cjk(self, ch: str) -> bool:
        cp = ord(ch)
        return (0x4E00 <= cp <= 0x9FFF) or (0x3400 <= cp <= 0x4DBF) or (0xF900 <= cp <= 0xFAFF)

    def _is_punct(self, ch: str) -> bool:
        cp = ord(ch)
        if (33 <= cp <= 47) or (58 <= cp <= 64) or (91 <= cp <= 96) or (123 <= cp <= 126):
            return True
        return unicodedata.category(ch).startswith("P")

    def _basic_tokenize(self, text: str):
        text = text.lower()
        out, buf = [], []
        for ch in text:
            if ch.isspace() or unicodedata.category(ch) == "Cc":
                if buf:
                    out.append("".join(buf))
                    buf = []
            elif self._is_cjk(ch) or self._is_punct(ch):
                if buf:
                    out.append("".join(buf))
                    buf = []
                out.append(ch)
            else:
                buf.append(ch)
        if buf:
            out.append("".join(buf))
        return out

    def _wordpiece(self, token: str):
        if len(token) > 100:
            return [self.unk_id]
        ids, start = [], 0
        while start < len(token):
            end, found = len(token), None
            while start < end:
                sub = ("##" if start > 0 else "") + token[start:end]
                if sub in self.vocab:
                    found = self.vocab[sub]
                    break
                end -= 1
            if found is None:
                return [self.unk_id]
            ids.append(found)
            start = end
        return ids

    def encode(self, text: str, max_len: int = 256):
        ids = [self.cls_id]
        for tok in self._basic_tokenize(text):
            ids.extend(self._wordpiece(tok))
            if len(ids) >= max_len - 1:
                ids = ids[: max_len - 1]
                break
        ids.append(self.sep_id)
        return ids

tok = BertWordPieceTokenizer(os.path.join(MODEL_DIR, "vocab.txt"))
sess = ort.InferenceSession(os.path.join(MODEL_DIR, "model_quantized.onnx"), providers=["CPUExecutionProvider"])

sys.stdout.write(json.dumps({"ready": True}) + "\n")
sys.stdout.flush()

for line in sys.stdin:
    line = line.strip()
    if not line:
        continue
    req = json.loads(line)
    ids = tok.encode(req["text"])
    arr = np.array([ids], dtype=np.int64)
    mask = np.ones_like(arr, dtype=np.int64)
    tt = np.zeros_like(arr, dtype=np.int64)
    out = sess.run(["last_hidden_state"], {"input_ids": arr, "attention_mask": mask, "token_type_ids": tt})[0]
    cls = out[0, 0, :]
    cls = cls / (np.linalg.norm(cls) + 1e-12)
    sys.stdout.write(json.dumps({"vec": [round(float(x), 6) for x in cls]}) + "\n")
    sys.stdout.flush()
