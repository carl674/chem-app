# ChemLab + PhysLab

Eine umfassende Chemie- und Physik-Lernplattform mit interaktiven Simulatoren, virtuellem Labor, Quizzen und mehr.

**A comprehensive Chemistry & Physics learning platform with interactive simulators, virtual lab, quizzes and more.**

---

## Schnellstart / Quick Start

### Voraussetzungen / Requirements

- **Node.js** (v18 oder neuer) — [nodejs.org](https://nodejs.org)
- **Python 3.10+** — [python.org](https://python.org)
- **pip** (kommt mit Python)
- **npm** (kommt mit Node.js)

### Installation

```bash
# 1. Repository/Ordner herunterladen oder kopieren
# 1. Download or copy the repository folder

# 2. Backend-Abhängigkeiten installieren
cd chemistry-app/backend
pip install -r requirements.txt
# Das installiert: FastAPI, Uvicorn, RDKit, Pydantic

# 3. Frontend-Abhängigkeiten installieren
cd ../frontend
npm install
# Das installiert: React, TypeScript, Vite, Axios, 3Dmol.js, etc.
```

### Starten / Start

**Du brauchst ZWEI Terminals:**

**Terminal 1 — Backend (API Server):**
```bash
cd chemistry-app/backend
python3 -m uvicorn main:app --reload --port 8000
```
Du solltest sehen: `Uvicorn running on http://127.0.0.1:8000`

**Terminal 2 — Frontend (Web App):**
```bash
cd chemistry-app/frontend
npm run dev
```
Du solltest sehen: `VITE ready - Local: http://localhost:5173/`

### Öffnen / Open

Gehe zu **http://localhost:5173** in deinem Browser (Chrome, Firefox, Safari, Edge).

---

## Was ist drin? / What's Inside?

### Chemie / Chemistry (20+ Seiten)

| Bereich | Features |
|---------|----------|
| **Periodensystem** | 118 Elemente, Temperatur-Slider, Trend-Heatmaps, Bohr-Modell, Orbital-Diagramme, Vergleichsmodus |
| **Molekül-Katalog** | PubChem-Suche mit Autovervollständigung, Filter, Suchverlauf |
| **Molekül-Analysator** | 5 Ansichtsmodi (Skelett/Lewis/3D), IR/NMR-Spektren, VSEPR, Chiralität, EN, pH, physikalische Eigenschaften |
| **Virtuelles Labor** | 175+ Chemikalien, 26 Geräte, Bunsenbrenner, 25+ Reaktionstypen, Schritt-für-Schritt-Mechanismen, GHS-Sicherheitsdaten, Mehrfach-Arbeitsbereiche, Preset-Experimente |
| **Elektrochemie** | 50 Halbzellreaktionen, Galvanische Zelle (SVG), Nernst-Gleichung |
| **Organische Reaktionen** | 72 benannte Reaktionen, Funktionsgruppen-Umwandlungskarte, Mechanismus-Animator (7 Animationen) |
| **IUPAC-Nomenklatur** | 78 Verbindungen, Benennungsregeln, Übungsquiz |
| **Syntheseplanung** | 210+ Syntheserouten (Pharma, Polymere, Industrie, Lebensmittel...) |
| **Polymerchemie** | 24 Polymere mit Kategorien (Thermoplast/Duroplast/Elastomer) |
| **Emissionsspektren** | Flammentest-Simulator (18 Elemente), Spektren-Viewer |
| **Kernchemie** | Zerfallsrechner, 52 Isotope, Zerfallsketten, Bindungsenergie |
| **Kristallstrukturen** | 3D-rotierende Einheitszellen (FCC, BCC, HCP, NaCl, Diamant...) |
| **Biochemie** | 20 Aminosäuren, DNA/RNA-Basen, Proteinstruktur-Ebenen, Denaturierung, 3D-Protein-Viewer (PDB), Enzym-Grundlagen |
| **Quantenchemie** | Quantenzahlen-Explorer, Orbitalformen (SVG), Wasserstoff-Energieniveaus |
| **Gleichgewicht** | Le Chatelier Simulator, Protonenübergang-Animation, Puffer-Demo |
| **Thermodynamik** | Enthalpie/Entropie/Gibbs, Energiediagramme, 4-Fälle-Tabelle |
| **Formelsammlung** | Durchsuchbar, druckbar, 8 Kategorien |
| **Werkzeuge** | 19 Rechner: Titration, Puffer, Stöchiometrie, Gasgesetze, Einheiten, MO-Diagramme, Phasendiagramme, Lewis-Zeichner, Redox-Ausgleicher, Löslichkeitskurven, Stereochemie... |
| **Quiz** | 4 Kategorien, 3 Schwierigkeitsgrade |
| **Lernkarten** | 7+ Decks mit 3D-Flip-Animation |
| **Spiele** | Titrations-Challenge, Chem-Memory, Gleichungsrennen, Periodensystem-Quiz |

### Physik / Physics (12+ Seiten)

| Bereich | Features |
|---------|----------|
| **Mechanik** | Newton's Gesetze, Projektil-Simulator, Kollisionen, Schiefe Ebene, Pendel, Energieerhaltung, **Kinematik-Lernmodul**, **Impuls-Lernmodul** |
| **Elektrizität** | Schaltkreis-Bauer, Coulomb-Visualizer, Ohm's Gesetz, **E-Feld-Lernmodul**, **Potenzial-Lernmodul** |
| **Wellen & Optik** | Wellen-Simulator mit Interferenz, EM-Spektrum, Snell's Gesetz, Linsengleichung |
| **Strömungsmechanik** | Pascal, Auftrieb (Archimedes), Bernoulli, Reynolds-Zahl |
| **Gravitation** | Planetendaten (Sonnensystem), Kepler animiert, Satelliten-Rechner, **Gravitationsfeld-Lernmodul** |
| **Moderne Physik** | Spezielle Relativität, Photoelektrischer Effekt, Schwarzkörperstrahlung, de Broglie |
| **Rotationsmechanik** | Drehmoment, 7 Trägheitsmomente, Rollwettrennen-Animation, Eiskunstlauf |
| **Teilchenphysik** | Standardmodell-Tabelle (17 Teilchen), Feynman-Diagramme |
| **Materialdatenbank** | 56 Materialien mit physikalischen Eigenschaften |
| **Physik-Rechner** | Kinematik, Kraft, Energie, Impuls, Druck, Dichte, Kreisbewegung |
| **Physik-Formeln** | 58+ Formeln sortiert nach Thema |
| **Quiz + Lernkarten** | 150 Physik-Fragen, 82 Karten in 3 Decks |

### Lernmodule (mit Übungsaufgaben)

Jedes Lernmodul enthält:
- Schritt-für-Schritt-Erklärungen (wie ein Lehrbuch)
- Interaktive SVG-Visualisierungen
- **Key Takeaways** (grüne Boxen)
- **Häufige Fehler** Warnungen (rote Boxen)
- **10 Übungsaufgaben** mit detaillierten Lösungswegen

---

## Sprache / Language

Die gesamte App ist **zweisprachig Deutsch/Englisch**. Umschalten mit dem **EN|DE** Button oben rechts in der Navbar.

---

## Chemie ↔ Physik Umschalter

Oben in der Navbar gibt es einen **Chemistry | Physics** Umschalter. Klicke darauf um zwischen den Bereichen zu wechseln. Die Navigation passt sich automatisch an.

---

## Technik / Tech Stack

| Komponente | Technologie |
|------------|-------------|
| Frontend | React 18, TypeScript, Vite |
| Backend | Python, FastAPI, Uvicorn |
| Chemie-Engine | RDKit (Molekülanalyse, Strukturvisualisierung) |
| 3D-Visualisierung | 3Dmol.js (Moleküle + Proteine) |
| Moleküldaten | PubChem REST API |
| Proteindaten | RCSB Protein Data Bank |
| Styling | CSS (Dark Theme, Glass-Morphism) |

---

## Ordnerstruktur / Folder Structure

```
chemistry-app/
├── backend/                    # Python FastAPI Backend
│   ├── main.py                 # Server-Einstiegspunkt
│   ├── requirements.txt        # Python-Abhängigkeiten
│   ├── api/
│   │   └── routes.py           # Alle API-Endpunkte (70+)
│   ├── chemistry/              # Chemie-Module (27 Dateien)
│   │   ├── lab.py              # Virtuelles Labor (175 Chemikalien)
│   │   ├── molecules.py        # Molekülanalyse (RDKit)
│   │   ├── organic_reactions.py # 72 benannte Reaktionen
│   │   ├── synthesis.py        # 210 Syntheserouten
│   │   ├── spectroscopy.py     # IR/NMR-Vorhersage
│   │   └── ...                 # + 22 weitere Module
│   └── data/
│       ├── elements.py         # 118 Elemente
│       ├── reduction_potentials.py
│       └── physics_questions.py
├── frontend/                   # React TypeScript Frontend
│   ├── package.json
│   ├── src/
│   │   ├── App.tsx             # Routing (33 Routen)
│   │   ├── components/         # 104 Komponenten
│   │   │   ├── Physics/        # 25 Physik-Komponenten
│   │   │   ├── Lab/            # Virtuelles Labor
│   │   │   ├── MoleculeAnalyzer/
│   │   │   ├── PeriodicTable/
│   │   │   ├── Tools/          # 19 Rechner
│   │   │   ├── Games/          # 4 Spiele
│   │   │   └── ...
│   │   ├── api/client.ts       # API-Client
│   │   └── i18n/               # Übersetzungen (EN/DE)
│   └── dist/                   # Gebaute Dateien
└── README.md                   # Diese Datei
```

---

## Fehlerbehebung / Troubleshooting

**Backend startet nicht:**
```bash
# RDKit Installation kann auf manchen Systemen scheitern. Versuche:
pip install rdkit
# oder:
pip install rdkit-pypi
# oder mit conda:
conda install -c conda-forge rdkit
```

**Frontend startet nicht:**
```bash
# Node.js Version prüfen (mindestens v18):
node -v
# Bei Problemen: node_modules löschen und neu installieren:
rm -rf node_modules
npm install
```

**Seite lädt aber zeigt keine Daten:**
- Prüfe ob das Backend läuft (Terminal 1)
- Öffne http://localhost:8000 — sollte `{"message":"ChemLab API"}` zeigen
- Browser-Konsole auf Fehler prüfen (F12)

**Auf anderem Gerät im Netzwerk zugreifen:**
```bash
# Backend:
python3 -m uvicorn main:app --host 0.0.0.0 --port 8000
# Frontend:
npx vite --host 0.0.0.0 --port 5173
# Dann: http://DEINE-IP:5173 auf dem anderen Gerät
# Firewall muss Python und Node erlauben!
```

---

## Statistiken / Stats

| Metrik | Anzahl |
|--------|--------|
| Seiten/Routen | 33 |
| Frontend-Komponenten | 104 |
| Backend-Module | 33 |
| API-Endpunkte | 70+ |
| Labor-Chemikalien | 175 |
| Labor-Geräte | 26 |
| Syntheserouten | 210 |
| Benannte Reaktionen | 72 |
| Nomenklatur-Beispiele | 78 |
| Polymere | 24 |
| Isotope | 52 |
| Halbzellreaktionen | 50 |
| Aminosäuren | 20 |
| Kristallstrukturen | 7 |
| Physik-Formeln | 58 |
| Quiz-Fragen | 300+ |
| Lernkarten | 150+ |
| Materialien | 56 |
| Teilchen (Standardmodell) | 17 |
| Planeten/Monde | 11 |
| Sprachen | 2 (DE/EN) |

---

Viel Spaß beim Lernen! / Have fun learning!
