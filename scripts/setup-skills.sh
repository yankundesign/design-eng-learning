#!/usr/bin/env bash
# Installs Emil Kowalski's skills into ./.claude/skills for this project only.
# The folder is git-ignored: the AI for UI skills are paid and must not be published.
set -euo pipefail
cd "$(dirname "$0")/.."
if [ -f .env ]; then set -a; . ./.env; set +a; fi
: "${AIFORUI_TOKEN:?Add AIFORUI_TOKEN to .env (from aiforui.dev)}"
npx -y skills@latest add emilkowalski/skills -y -a claude-code
npx -y @aiforui/install@latest --token="$AIFORUI_TOKEN" --project -y
echo "Skills installed in .claude/skills"
