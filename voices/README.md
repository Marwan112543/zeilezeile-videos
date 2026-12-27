# Voices (Piper TTS, CC0/free) — same voices every run
Models are too large for GitHub; download from https://huggingface.co/rhasspy/piper-voices (resolve/main/...):
- German speaker A (Hassan): de/de_DE/thorsten/high/de_DE-thorsten-high
- German speaker B (Frau Weber): de/de_DE/kerstin/low/de_DE-kerstin-low
- Arabic narrator: ar/ar_JO/kareem/medium/ar_JO-kareem-medium
Pipeline: production/audio/build_audio.py (+content.py), production/remotion (Remotion 4; render with --ignore-certificate-errors behind the proxy).
