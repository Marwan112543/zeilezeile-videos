# Fixed voices for ZeileZeile long videos (Piper TTS, all CC0)

Same voices every run (models are downloaded from https://huggingface.co/rhasspy/piper-voices, too large for this repo):

| Role | Piper voice | License |
|---|---|---|
| German speaker 1 (Arzt / male) | `de_DE-thorsten-high` | CC0 (Thorsten-Voice) |
| German speaker 2 (Patientin / female) | `de_DE-kerstin-low` | CC0 |
| Arabic explanations | `ar_JO-kareem-medium` | see model card |

Chatterbox Multilingual was not used (needs PyTorch + GPU-class speed; too slow for ~10 min of audio on a 4-CPU sandbox).
Pipeline sources: `pipeline/` (content.py + gen.py = script/TTS/timeline, remotion_src = Remotion composition).
