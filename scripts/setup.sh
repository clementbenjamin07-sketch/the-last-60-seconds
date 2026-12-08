#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SOURCE_SKILL="$REPO_ROOT/skills/last-60-animation"
BASE="last-60-channel"
SKILL="$BASE/.claude/skills/last-60-animation"
STUDIO="$BASE/last-60-studio"

if [[ ! -f "$SOURCE_SKILL/SKILL.md" ]]; then
  echo "Missing custom skill at $SOURCE_SKILL" >&2
  exit 1
fi

mkdir -p "$BASE/.claude/skills" "$BASE/.opencode/commands" "$BASE/content"
cp "$REPO_ROOT/content/episode-brief.md" "$BASE/content/episode-brief.md"
cp "$REPO_ROOT/content/episode-queue.csv" "$BASE/content/episode-queue.csv"

# The skill is versioned in this repository. Do not clone the upstream project at runtime.
rm -rf "$SKILL"
cp -a "$SOURCE_SKILL" "$SKILL"
cp "$SKILL/opencode/commands/last-60.md" "$BASE/.opencode/commands/last-60.md"

python3 -m venv "$BASE/.venv"
"$BASE/.venv/bin/pip" install --upgrade pip
"$BASE/.venv/bin/pip" install numpy pillow

if [[ ! -d "$STUDIO" ]]; then
  cp -a "$SKILL/studio" "$STUDIO"
fi

cd "$STUDIO"
npm install

echo "The Last 60 Seconds studio prepared."
