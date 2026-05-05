#!/bin/bash

# ================================================
# ChemLab + PhysLab — Startskript / Start Script
# ================================================

echo ""
echo "  ⚗️  ChemLab + PhysLab"
echo "  ========================"
echo ""

# Farben / Colors
GREEN='\033[0;32m'
CYAN='\033[0;36m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Prüfe Voraussetzungen / Check requirements
echo "Prüfe Voraussetzungen / Checking requirements..."

if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js nicht gefunden! Bitte installieren: https://nodejs.org${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js $(node -v)${NC}"

if ! command -v python3 &> /dev/null; then
    echo -e "${RED}✗ Python3 nicht gefunden! Bitte installieren: https://python.org${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Python $(python3 --version)${NC}"

# Installiere Abhängigkeiten falls nötig / Install dependencies if needed
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

if [ ! -d "$SCRIPT_DIR/frontend/node_modules" ]; then
    echo ""
    echo "Installiere Frontend-Abhängigkeiten / Installing frontend dependencies..."
    cd "$SCRIPT_DIR/frontend" && npm install
fi

echo ""
echo "Installiere Backend-Abhängigkeiten / Installing backend dependencies..."
cd "$SCRIPT_DIR/backend" && pip install -q -r requirements.txt 2>/dev/null

# Stoppe alte Prozesse / Stop old processes
lsof -ti :8000 2>/dev/null | xargs kill 2>/dev/null
lsof -ti :5173 2>/dev/null | xargs kill 2>/dev/null
sleep 1

# Starte Backend / Start backend
echo ""
echo -e "${CYAN}Starte Backend auf Port 8000...${NC}"
cd "$SCRIPT_DIR/backend"
python3 -m uvicorn main:app --port 8000 &
BACKEND_PID=$!
sleep 2

# Starte Frontend / Start frontend
echo -e "${CYAN}Starte Frontend auf Port 5173...${NC}"
cd "$SCRIPT_DIR/frontend"
npx vite --port 5173 &
FRONTEND_PID=$!
sleep 2

echo ""
echo "================================================"
echo -e "${GREEN}  ✓ App läuft! / App is running!${NC}"
echo ""
echo -e "  Öffne / Open: ${CYAN}http://localhost:5173${NC}"
echo ""
echo "  Drücke Ctrl+C zum Beenden / Press Ctrl+C to stop"
echo "================================================"
echo ""

# Warte auf Ctrl+C / Wait for Ctrl+C
trap "echo ''; echo 'Beende... / Stopping...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit 0" INT
wait
