import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import TitrationSim from './TitrationSim';
import SolutionCalc from './SolutionCalc';
import EquationBalancer from './EquationBalancer';
import GasLawsCalc from './GasLawsCalc';
import StoichiometryCalc from './StoichiometryCalc';
import UnitConverter from './UnitConverter';
import ConstantsRef from './ConstantsRef';
import BufferCalc from './BufferCalc';
import ColligativeCalc from './ColligativeCalc';
import ThermochemCalc from './ThermochemCalc';
import MODiagram from './MODiagram';
import PhaseDiagram from './PhaseDiagram';
import LewisDrawer from './LewisDrawer';
import RedoxBalancer from './RedoxBalancer';
import ConcentrationSim from './ConcentrationSim';
import SolubilityCurves from './SolubilityCurves';
import ElectronDotTool from './ElectronDotTool';
import StereochemTool from './StereochemTool';
import './Tools.css';

type Tab = 'titration' | 'calculator' | 'balancer' | 'gasLaws' | 'stoichiometry' | 'unitConverter' | 'constants' | 'buffer' | 'colligative' | 'thermochem' | 'moDiagram' | 'phaseDiagram' | 'lewisDrawer' | 'redoxBalancer' | 'concentrationSim' | 'solubilityCurves' | 'electronDots' | 'stereochem';

interface ToolGroup {
  label_en: string;
  label_de: string;
  icon: string;
  tools: { id: Tab; en: string; de: string; icon: string }[];
}

const TOOL_GROUPS: ToolGroup[] = [
  {
    label_en: 'Calculators', label_de: 'Rechner', icon: '🧮',
    tools: [
      { id: 'stoichiometry', en: 'Stoichiometry', de: 'Stoechiometrie', icon: '⚖' },
      { id: 'gasLaws', en: 'Gas Laws', de: 'Gasgesetze', icon: '💨' },
      { id: 'calculator', en: 'Solutions & Dilution', de: 'Loesungen & Verduennung', icon: '💧' },
      { id: 'unitConverter', en: 'Unit Converter', de: 'Einheitenrechner', icon: '🔄' },
      { id: 'buffer', en: 'Buffer Calculator', de: 'Puffer-Rechner', icon: '⚗' },
      { id: 'colligative', en: 'Colligative Properties', de: 'Kolligative Eigenschaften', icon: '🌡' },
    ],
  },
  {
    label_en: 'Reactions & Equations', label_de: 'Reaktionen & Gleichungen', icon: '⚡',
    tools: [
      { id: 'balancer', en: 'Equation Balancer', de: 'Gleichungsausgleicher', icon: '⚖' },
      { id: 'redoxBalancer', en: 'Redox Balancer', de: 'Redox-Ausgleicher', icon: '🔋' },
      { id: 'thermochem', en: 'Thermochemistry', de: 'Thermochemie', icon: '🔥' },
      { id: 'titration', en: 'Titration Simulator', de: 'Titrationssimulator', icon: '🧪' },
      { id: 'concentrationSim', en: 'Concentration Sim', de: 'Konzentrations-Sim', icon: '🫧' },
    ],
  },
  {
    label_en: 'Structure & Bonding', label_de: 'Struktur & Bindung', icon: '🔬',
    tools: [
      { id: 'lewisDrawer', en: 'Lewis Structure Drawer', de: 'Lewis-Struktur-Zeichner', icon: '✏' },
      { id: 'electronDots', en: 'Electron Dot Notation', de: 'Elektronenpunkt-Notation', icon: '⚛' },
      { id: 'stereochem', en: 'Stereochemistry', de: 'Stereochemie', icon: '🔀' },
      { id: 'moDiagram', en: 'MO Diagrams', de: 'MO-Diagramme', icon: '📊' },
    ],
  },
  {
    label_en: 'Diagrams & Curves', label_de: 'Diagramme & Kurven', icon: '📈',
    tools: [
      { id: 'phaseDiagram', en: 'Phase Diagrams', de: 'Phasendiagramme', icon: '❄' },
      { id: 'solubilityCurves', en: 'Solubility Curves', de: 'Loeslichkeitskurven', icon: '📉' },
    ],
  },
  {
    label_en: 'Reference', label_de: 'Nachschlagen', icon: '📋',
    tools: [
      { id: 'constants', en: 'Physical Constants', de: 'Physikalische Konstanten', icon: '🔢' },
    ],
  },
];

const TOOL_COMPONENTS: Record<Tab, React.FC> = {
  titration: TitrationSim,
  calculator: SolutionCalc,
  balancer: EquationBalancer,
  gasLaws: GasLawsCalc,
  stoichiometry: StoichiometryCalc,
  unitConverter: UnitConverter,
  constants: ConstantsRef,
  buffer: BufferCalc,
  colligative: ColligativeCalc,
  thermochem: ThermochemCalc,
  moDiagram: MODiagram,
  phaseDiagram: PhaseDiagram,
  lewisDrawer: LewisDrawer,
  redoxBalancer: RedoxBalancer,
  concentrationSim: ConcentrationSim,
  solubilityCurves: SolubilityCurves,
  electronDots: ElectronDotTool,
  stereochem: StereochemTool,
};

export default function ToolsPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<Tab>('stoichiometry');
  const [expandedGroup, setExpandedGroup] = useState<string | null>('Calculators');

  // Find which group the active tab belongs to
  const activeGroup = TOOL_GROUPS.find(g => g.tools.some(t => t.id === tab));

  const ActiveComponent = TOOL_COMPONENTS[tab];

  return (
    <div className="tools-page">
      <div className="tools-sidebar">
        {TOOL_GROUPS.map(group => {
          const groupKey = group.label_en;
          const isExpanded = expandedGroup === groupKey || activeGroup?.label_en === groupKey;
          const hasActive = group.tools.some(t => t.id === tab);

          return (
            <div key={groupKey} className={`tools-group ${hasActive ? 'has-active' : ''}`}>
              <button
                className={`tools-group-header ${isExpanded ? 'expanded' : ''}`}
                onClick={() => setExpandedGroup(isExpanded ? null : groupKey)}
              >
                <span className="tools-group-icon">{group.icon}</span>
                <span className="tools-group-label">{lang === 'de' ? group.label_de : group.label_en}</span>
                <span className="tools-group-arrow">{isExpanded ? '▾' : '▸'}</span>
                <span className="tools-group-count">{group.tools.length}</span>
              </button>
              {isExpanded && (
                <div className="tools-group-items">
                  {group.tools.map(tool => (
                    <button
                      key={tool.id}
                      className={`tools-item ${tab === tool.id ? 'active' : ''}`}
                      onClick={() => setTab(tool.id)}
                    >
                      <span className="tools-item-icon">{tool.icon}</span>
                      {lang === 'de' ? tool.de : tool.en}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="tools-content">
        <ActiveComponent />
      </div>
    </div>
  );
}
