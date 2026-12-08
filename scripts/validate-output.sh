#!/usr/bin/env bash
set -euo pipefail

BASE="last-60-channel/last-60-studio"
OUT_ROOT="$BASE/out"
REPORT="$OUT_ROOT/validation.txt"
mkdir -p "$OUT_ROOT"

latest_file() {
  find "$@" -type f -printf '%T@ %p\n' 2>/dev/null | sort -n | tail -n 1 | cut -d' ' -f2-
}

FINAL_MP4="$(latest_file "$OUT_ROOT" -name '*-final.mp4' || true)"
STORYBOARD="$(latest_file "$OUT_ROOT" -name 'storyboard.jpg' || true)"
JSON_REPORT="$(latest_file "$OUT_ROOT" -name 'report.json' || true)"
EPISODE_JSON="$(latest_file "$BASE/src/episodes" -name 'episode.json' || true)"

{
  echo "The Last 60 Seconds episode validation"
  echo "======================================="
  echo "Final MP4: ${FINAL_MP4:-MISSING}"
  echo "Storyboard: ${STORYBOARD:-MISSING}"
  echo "Report: ${JSON_REPORT:-MISSING}"
  echo "Episode JSON: ${EPISODE_JSON:-MISSING}"
  echo

  if [[ -n "$FINAL_MP4" ]]; then
    echo "Video metadata:"
    ffprobe -v error \
      -show_entries format=duration,size:stream=index,codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels \
      -of default=noprint_wrappers=1 "$FINAL_MP4"
  fi
} | tee "$REPORT"

if [[ -z "$FINAL_MP4" || -z "$STORYBOARD" || -z "$JSON_REPORT" || -z "$EPISODE_JSON" ]]; then
  echo "Validation failed: required output files are missing." | tee -a "$REPORT"
  exit 1
fi

DURATION="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$FINAL_MP4")"
WIDTH="$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$FINAL_MP4")"
HEIGHT="$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 "$FINAL_MP4")"
FPS="$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 "$FINAL_MP4")"
VCODEC="$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name -of csv=p=0 "$FINAL_MP4")"
AUDIO_CODEC="$(ffprobe -v error -select_streams a:0 -show_entries stream=codec_name -of csv=p=0 "$FINAL_MP4" || true)"

python3 - "$DURATION" "$WIDTH" "$HEIGHT" "$FPS" "$VCODEC" "$AUDIO_CODEC" "$JSON_REPORT" "$EPISODE_JSON" <<'PY' | tee -a "$REPORT"
import json, sys
from pathlib import Path

duration = float(sys.argv[1])
width, height = int(sys.argv[2]), int(sys.argv[3])
fps, vcodec, acodec = sys.argv[4], sys.argv[5], sys.argv[6]
report = json.loads(Path(sys.argv[7]).read_text(encoding='utf-8'))
episode = json.loads(Path(sys.argv[8]).read_text(encoding='utf-8'))
errors = []

# Duration targets: the seed format is an 18-22s vertical cut, while the
# v2.7 true-60s format is a 58-62s master. Accept either range.
if not (18.0 <= duration <= 22.0 or 58.0 <= duration <= 62.0):
    errors.append(f'duration {duration:.2f}s is outside the 18-22s (seed) and 58-62s (v2.7) Last 60 targets')
if (width, height) != (1080, 1920):
    errors.append(f'resolution is {width}x{height}, expected 1080x1920')
if fps not in ('30/1', '30'):
    errors.append(f'frame rate is {fps}, expected 30 fps')
if vcodec != 'h264':
    errors.append(f'video codec is {vcodec}, expected h264')
if not acodec:
    errors.append('audio stream is missing')
if abs(float(report.get('lufs', -99)) + 14.0) > 0.6:
    errors.append(f'loudness is {report.get("lufs")} LUFS, expected about -14 LUFS')
if float(report.get('true_peak_dbtp', 99)) > -1.0:
    errors.append(f'true peak is {report.get("true_peak_dbtp")} dBTP, expected <= -1 dBTP')
if not episode.get('facts'):
    errors.append('episode.json has no sourced facts')
if not episode.get('countdown'):
    errors.append('episode.json has no countdown metadata')

if errors:
    print('Validation failed:')
    for error in errors:
        print(f'- {error}')
    raise SystemExit(1)

print('Validation passed: vertical format, duration, codec, audio, loudness, facts, and countdown are valid.')
PY

echo "Validation passed: required output files are present." | tee -a "$REPORT"
