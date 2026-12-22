"""Generate Speaking Questions sentence WAV files using the saved Qwen3-TTS voice profile.

Usage:
  /Users/thanhpv/Documents/Work/demo-voice/.venv_mlx_tts/bin/python \
    scripts/video/generate-speaking-audio.py \
    --input docs/ielts/speaking/projects-technical-presentation.json \
    --out-dir public/media/speaking/projects-technical \
    [--timed-out scripts/video/projects-technical/src/timed.json]
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path

import numpy as np
import soundfile as sf
from mlx_audio.tts.utils import load_model

REPO_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_PROFILE = REPO_ROOT / "docs/ielts/speaking/voice-profile.json"


def load_sentences(input_path: Path, topic: str | None = None) -> list[dict]:
    data = json.loads(input_path.read_text(encoding="utf-8"))
    if isinstance(data, dict) and "sentences" in data:
        return data["sentences"]
    if isinstance(data, list):
        return data
    raise ValueError(f"Unsupported input JSON format in {input_path}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate Speaking Questions WAVs from voice-profile.json")
    parser.add_argument("--profile", type=Path, default=DEFAULT_PROFILE)
    parser.add_argument("--input", type=Path, required=True, help="JSON file with a `sentences` array")
    parser.add_argument("--out-dir", type=Path, required=True, help="Output directory for s01.wav..sNN.wav")
    parser.add_argument("--timed-out", type=Path, default=None, help="Optional timed.json output path")
    args = parser.parse_args()

    profile = json.loads(args.profile.read_text(encoding="utf-8"))
    sentences = load_sentences(args.input)
    audio_cfg = profile["audio"]
    peak_limit = float(audio_cfg.get("peakNormalize", 0.98))
    subtype = audio_cfg.get("subtype", "PCM_16")

    model = load_model(profile["model"])
    sr = int(model.sample_rate)
    expected_sr = int(audio_cfg["sampleRate"])
    if sr != expected_sr:
        raise RuntimeError(f"Expected sample rate {expected_sr}, got {sr}")

    args.out_dir.mkdir(parents=True, exist_ok=True)
    timed = []

    for i, item in enumerate(sentences, start=1):
        text = item["text"] if isinstance(item, dict) else str(item)
        keywords = item.get("keywords", []) if isinstance(item, dict) else []
        out_path = args.out_dir / f"s{i:02d}.wav"

        chunks = []
        for result in model.generate_custom_voice(
            text=text,
            speaker=profile["speaker"],
            language=profile["language"],
            instruct=profile["instruct"],
        ):
            chunks.append(np.asarray(result.audio, dtype=np.float32).reshape(-1))

        audio = np.concatenate(chunks) if len(chunks) > 1 else chunks[0]
        peak = float(np.max(np.abs(audio))) if audio.size else 0.0
        if peak > peak_limit:
            audio = audio * (peak_limit / peak)

        sf.write(str(out_path), audio, sr, subtype=subtype)
        dur = len(audio) / sr
        print(f"s{i:02d}.wav: {dur:.3f}s | {text}")
        timed.append({"text": text, "keywords": keywords, "duration": dur})

    if args.timed_out:
        args.timed_out.parent.mkdir(parents=True, exist_ok=True)
        args.timed_out.write_text(json.dumps(timed, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    gap = float(profile.get("timing", {}).get("sentenceGapSeconds", 0.5))
    outro = float(profile.get("timing", {}).get("outroHoldSeconds", 0.7))
    total = sum(t["duration"] + gap for t in timed) + outro
    print(f"DONE: {len(timed)} files written to {args.out_dir} (total timeline={total:.3f}s)")


if __name__ == "__main__":
    main()
