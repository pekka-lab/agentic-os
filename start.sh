#!/usr/bin/env bash
set -euo pipefail

echo "Starting Agentic OS Dashboard..."
echo ""

# Check if server.py exists
if [ ! -f server.py ]; then
    echo "ERROR: server.py not found. Are you in the right directory?"
    exit 1
fi

# Use the project virtualenv when available.  The macOS system python can be
# too old for this app (the repo requires Python 3.10+), so prefer .venv.
PYTHON_BIN="${PYTHON_BIN:-}"
if [ -z "${PYTHON_BIN}" ]; then
    if [ -x ".venv/bin/python" ]; then
        PYTHON_BIN=".venv/bin/python"
    elif command -v python3.12 &>/dev/null; then
        PYTHON_BIN="python3.12"
    else
        PYTHON_BIN="python3"
    fi
fi

# Check dependencies once per start, using the same interpreter that launches
# the server.
"${PYTHON_BIN}" -m pip install -r requirements.txt --quiet 2>/dev/null

# Get port from settings or default
PORT=8080
PORT=$("${PYTHON_BIN}" -c "import json; f=open('data/settings.json'); d=json.load(f); print(d.get('dashboard',{}).get('port',8080)); f.close()" 2>/dev/null || echo "8080")

echo "Dashboard: http://127.0.0.1:${PORT}"
echo "Press Ctrl+C to stop"
echo ""

# Start server
exec "${PYTHON_BIN}" server.py --port "${PORT}"
