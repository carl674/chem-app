import { useState, useRef, useEffect, useCallback } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useLang } from '../../i18n/LanguageContext';
import './Navbar.css';

interface NavItem {
  path: string;
  label_en: string;
  label_de: string;
  icon: string;
}

interface NavGroup {
  label_en: string;
  label_de: string;
  items: NavItem[];
}

const PHYSICS_NAV_GROUPS: NavGroup[] = [
  {
    label_en: 'Physics', label_de: 'Physik',
    items: [
      { path: '/physics/mechanics', label_en: 'Mechanics', label_de: 'Mechanik', icon: '\u2699' },
      { path: '/physics/electricity', label_en: 'Electricity & Magnetism', label_de: 'Elektrizitaet & Magnetismus', icon: '\u26A1' },
      { path: '/physics/waves', label_en: 'Waves & Optics', label_de: 'Wellen & Optik', icon: '\uD83C\uDF0A' },
      { path: '/physics/fluids', label_en: 'Fluid Mechanics', label_de: 'Stroemungsmechanik', icon: '\uD83D\uDCA7' },
      { path: '/thermodynamics', label_en: 'Thermodynamics', label_de: 'Thermodynamik', icon: '\uD83D\uDD25' },
      { path: '/nuclear', label_en: 'Nuclear Physics', label_de: 'Kernphysik', icon: '\u2622' },
      { path: '/quantum', label_en: 'Quantum Physics', label_de: 'Quantenphysik', icon: '\u269B' },
      { path: '/physics/gravitation', label_en: 'Gravitation & Astronomy', label_de: 'Gravitation & Astronomie', icon: '\uD83C\uDF0C' },
      { path: '/physics/modern', label_en: 'Modern Physics', label_de: 'Moderne Physik', icon: '\u2728' },
      { path: '/physics/particles', label_en: 'Particle Physics', label_de: 'Teilchenphysik', icon: '\u2B50' },
      { path: '/physics/materials', label_en: 'Materials Database', label_de: 'Materialdatenbank', icon: '\uD83E\uDDF1' },
      { path: '/physics/rotational', label_en: 'Rotational Mechanics', label_de: 'Rotationsmechanik', icon: '\uD83D\uDD04' },
    ],
  },
  {
    label_en: 'Tools', label_de: 'Werkzeuge',
    items: [
      { path: '/physics/tools', label_en: 'Physics Calculators', label_de: 'Physik-Rechner', icon: '\uD83E\uDDEE' },
      { path: '/physics/formulas', label_en: 'Physics Formulas', label_de: 'Physik-Formeln', icon: '\uD83D\uDCCB' },
    ],
  },
  {
    label_en: 'Learn', label_de: 'Lernen',
    items: [
      { path: '/quiz', label_en: 'Quiz', label_de: 'Quiz', icon: '\u2753' },
      { path: '/games', label_en: 'Games', label_de: 'Spiele', icon: '\uD83C\uDFAE' },
    ],
  },
];

const NAV_GROUPS: NavGroup[] = [
  {
    label_en: 'Explore',
    label_de: 'Entdecken',
    items: [
      { path: '/', label_en: 'Periodic Table', label_de: 'Periodensystem', icon: '\u269B' },
      { path: '/trends', label_en: 'Periodic Trends', label_de: 'Periodische Trends', icon: '\uD83D\uDCCA' },
      { path: '/catalog', label_en: 'Molecule Catalog', label_de: 'Molek\u00FClkatalog', icon: '\uD83D\uDD0D' },
      { path: '/molecules', label_en: 'Molecule Analyzer', label_de: 'Molek\u00FClanalysator', icon: '\uD83D\uDD2C' },
    ],
  },
  {
    label_en: 'Lab',
    label_de: 'Labor',
    items: [
      { path: '/ai-lab', label_en: 'AI Lab', label_de: 'KI-Labor', icon: '\u2728' },
      { path: '/lab', label_en: 'Virtual Lab', label_de: 'Virtuelles Labor', icon: '\uD83E\uDDEA' },
      { path: '/emission', label_en: 'Spectra & Flames', label_de: 'Spektren & Flammen', icon: '\uD83D\uDD25' },
    ],
  },
  {
    label_en: 'Reference',
    label_de: 'Nachschlagen',
    items: [
      { path: '/organic', label_en: 'Organic Reactions', label_de: 'Organische Reaktionen', icon: '\u2697' },
      { path: '/nomenclature', label_en: 'IUPAC Nomenclature', label_de: 'IUPAC-Nomenklatur', icon: '\uD83C\uDFF7' },
      { path: '/synthesis', label_en: 'Synthesis Planning', label_de: 'Syntheseplanung', icon: '\uD83E\uDDEA' },
      { path: '/electrochemistry', label_en: 'Electrochemistry', label_de: 'Elektrochemie', icon: '\u26A1' },
      { path: '/nuclear', label_en: 'Nuclear Chemistry', label_de: 'Kernchemie', icon: '\u2622' },
      { path: '/crystals', label_en: 'Crystal Structures', label_de: 'Kristallstrukturen', icon: '\uD83D\uDC8E' },
      { path: '/biochem', label_en: 'Biochemistry', label_de: 'Biochemie', icon: '\uD83E\uDDEC' },
      { path: '/polymers', label_en: 'Polymer Chemistry', label_de: 'Polymerchemie', icon: '\uD83E\uDDF1' },
      { path: '/quantum', label_en: 'Quantum Chemistry', label_de: 'Quantenchemie', icon: '\u269B' },
      { path: '/equilibrium', label_en: 'Equilibrium & Acids', label_de: 'Gleichgewicht & S\u00E4uren', icon: '\u2696' },
      { path: '/thermodynamics', label_en: 'Thermodynamics', label_de: 'Thermodynamik', icon: '\uD83D\uDD25' },
      { path: '/formulas', label_en: 'Formula Sheet', label_de: 'Formelsammlung', icon: '\uD83D\uDCCB' },
    ],
  },
  {
    label_en: 'Tools',
    label_de: 'Werkzeuge',
    items: [
      { path: '/tools', label_en: 'All Calculators', label_de: 'Alle Rechner', icon: '\uD83E\uDDEE' },
    ],
  },
  {
    label_en: 'Learn',
    label_de: 'Lernen',
    items: [
      { path: '/quiz', label_en: 'Quiz', label_de: 'Quiz', icon: '\u2753' },
      { path: '/flashcards', label_en: 'Flashcards', label_de: 'Lernkarten', icon: '\uD83D\uDDC2' },
      { path: '/games', label_en: 'Games', label_de: 'Spiele', icon: '\uD83C\uDFAE' },
    ],
  },
];

export default function Navbar() {
  const { lang, setLang } = useLang();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<number | null>(null);
  const [mode, setMode] = useState<'chemistry' | 'physics'>(() =>
    typeof window !== 'undefined' && window.location.pathname.startsWith('/physics') ? 'physics' : 'chemistry'
  );
  const location = useLocation();
  const activeNavGroups = mode === 'physics' ? PHYSICS_NAV_GROUPS : NAV_GROUPS;
  const navRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenGroup(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setOpenGroup(null);
  }, [location.pathname]);

  const handleGroupEnter = useCallback((idx: number) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenGroup(idx);
  }, []);

  const handleGroupLeave = useCallback(() => {
    timeoutRef.current = setTimeout(() => setOpenGroup(null), 150);
  }, []);

  // Determine which group is "active" based on current path
  function activeGroupIndex(): number {
    for (let i = 0; i < activeNavGroups.length; i++) {
      for (const item of activeNavGroups[i].items) {
        if (item.path === '/' && location.pathname === '/') return i;
        if (item.path !== '/' && location.pathname.startsWith(item.path)) return i;
      }
    }
    return -1;
  }

  const currentActiveGroup = activeGroupIndex();
  const isSingle = (group: NavGroup) => group.items.length === 1;

  return (
    <nav className="navbar" ref={navRef}>
      <span className="navbar-brand">
        <span className="brand-icon" role="img" aria-label="flask">{mode === 'physics' ? '\u269B' : '\u2697\uFE0F'}</span>
        {mode === 'physics' ? 'PhysLab' : 'ChemLab'}
      </span>

      <div className="mode-switcher">
        <button className={`mode-btn ${mode === 'chemistry' ? 'active' : ''}`} onClick={() => setMode('chemistry')}>
          {lang === 'de' ? 'Chemie' : 'Chemistry'}
        </button>
        <button className={`mode-btn ${mode === 'physics' ? 'active' : ''}`} onClick={() => setMode('physics')}>
          {lang === 'de' ? 'Physik' : 'Physics'}
        </button>
      </div>

      <button
        className="navbar-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle navigation"
      >
        {mobileOpen ? '\u2715' : '\u2630'}
      </button>

      {/* Desktop nav groups */}
      <div className="nav-groups">
        {activeNavGroups.map((group, gi) => (
          <div
            key={gi}
            className={`nav-group${currentActiveGroup === gi ? ' active' : ''}${isSingle(group) ? ' single' : ''}${openGroup === gi ? ' open' : ''}`}
            onMouseEnter={() => !isSingle(group) && handleGroupEnter(gi)}
            onMouseLeave={() => !isSingle(group) && handleGroupLeave()}
          >
            {isSingle(group) ? (
              <NavLink to={group.items[0].path} className="nav-group-btn">
                {lang === 'de' ? group.label_de : group.label_en}
              </NavLink>
            ) : (
              <>
                <button
                  className="nav-group-btn"
                  onClick={() => setOpenGroup(openGroup === gi ? null : gi)}
                >
                  {lang === 'de' ? group.label_de : group.label_en}
                </button>
                <div className="nav-dropdown">
                  {group.items.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/'}
                      onClick={() => setOpenGroup(null)}
                    >
                      <span className="nav-item-icon">{item.icon}</span>
                      {lang === 'de' ? item.label_de : item.label_en}
                    </NavLink>
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Mobile overlay menu */}
      <div className={`mobile-menu${mobileOpen ? ' open' : ''}`}>
        {activeNavGroups.map((group, gi) => (
          <div key={gi} className="mobile-group">
            <div className="mobile-group-label">
              {lang === 'de' ? group.label_de : group.label_en}
            </div>
            {group.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileOpen(false)}
              >
                <span className="nav-item-icon">{item.icon}</span>
                {lang === 'de' ? item.label_de : item.label_en}
              </NavLink>
            ))}
          </div>
        ))}
      </div>

      <div className="lang-toggle">
        <button
          className={`lang-toggle-option ${lang === 'en' ? 'active' : ''}`}
          onClick={() => setLang('en')}
        >EN</button>
        <span className="lang-toggle-sep">|</span>
        <button
          className={`lang-toggle-option ${lang === 'de' ? 'active' : ''}`}
          onClick={() => setLang('de')}
        >DE</button>
      </div>
    </nav>
  );
}
