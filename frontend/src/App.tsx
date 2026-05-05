/**
 * PROPRIETARY SOFTWARE — Carl Gutsmann © 2026
 * Weitergabe an Dritte strengstens untersagt.
 * Redistribution to third parties strictly prohibited.
 */
import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Layout/Navbar'
import PeriodicTable from './components/PeriodicTable/PeriodicTable'
import MoleculeAnalyzer from './components/MoleculeAnalyzer/MoleculeAnalyzer'
import Catalog from './components/Catalog/Catalog'
import Lab from './components/Lab/Lab'
import ToolsPage from './components/Tools/ToolsPage'
import ElectrochemistryPage from './components/Electrochemistry/ElectrochemistryPage'
import OrganicReactionsPage from './components/OrganicReactions/OrganicReactionsPage'
import QuizPage from './components/Quiz/QuizPage'
import EmissionPage from './components/Emission/EmissionPage'
import NuclearPage from './components/Nuclear/NuclearPage'
import FlashcardsPage from './components/Flashcards/FlashcardsPage'
import CrystalsPage from './components/Crystals/CrystalsPage'
import BiochemPage from './components/Biochem/BiochemPage'
import FormulaSheetPage from './components/FormulaSheet/FormulaSheetPage'
import TrendsPage from './components/Trends/TrendsPage'
import GamesPage from './components/Games/GamesPage'
import NomenclaturePage from './components/OrganicNomenclature/NomenclaturePage'
import SynthesisPage from './components/Synthesis/SynthesisPage'
import PolymerPage from './components/Polymers/PolymerPage'
import QuantumPage from './components/Quantum/QuantumPage'
import EquilibriumPage from './components/Equilibrium/EquilibriumPage'
import ThermodynamicsPage from './components/Thermodynamics/ThermodynamicsPage'
import MechanicsPage from './components/Physics/Mechanics/MechanicsPage'
import ElectricityPage from './components/Physics/Electricity/ElectricityPage'
import WavesPage from './components/Physics/Waves/WavesPage'
import PhysicsToolsPage from './components/Physics/PhysicsTools/PhysicsToolsPage'
import PhysicsFormulasPage from './components/Physics/PhysicsFormulas/PhysicsFormulasPage'
import FluidsPage from './components/Physics/Fluids/FluidsPage'
import GravitationPage from './components/Physics/Gravitation/GravitationPage'
import ModernPhysicsPage from './components/Physics/ModernPhysics/ModernPhysicsPage'
import ParticlesPage from './components/Physics/Particles/ParticlesPage'
import MaterialsPage from './components/Physics/Materials/MaterialsPage'
import RotationalPage from './components/Physics/Rotational/RotationalPage'
import AILabPage from './components/AILab/AILabPage'
import './App.css'

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="app">
      <ScrollToTop />
      <Navbar />
      <div className="page-content">
        <Routes>
          <Route path="/" element={<PeriodicTable />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/molecules" element={<MoleculeAnalyzer />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/electrochemistry" element={<ElectrochemistryPage />} />
          <Route path="/organic" element={<OrganicReactionsPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/emission" element={<EmissionPage />} />
          <Route path="/nuclear" element={<NuclearPage />} />
          <Route path="/flashcards" element={<FlashcardsPage />} />
          <Route path="/crystals" element={<CrystalsPage />} />
          <Route path="/biochem" element={<BiochemPage />} />
          <Route path="/formulas" element={<FormulaSheetPage />} />
          <Route path="/trends" element={<TrendsPage />} />
          <Route path="/games" element={<GamesPage />} />
          <Route path="/nomenclature" element={<NomenclaturePage />} />
          <Route path="/synthesis" element={<SynthesisPage />} />
          <Route path="/polymers" element={<PolymerPage />} />
          <Route path="/quantum" element={<QuantumPage />} />
          <Route path="/equilibrium" element={<EquilibriumPage />} />
          <Route path="/thermodynamics" element={<ThermodynamicsPage />} />
          {/* Physics */}
          <Route path="/physics/mechanics" element={<MechanicsPage />} />
          <Route path="/physics/electricity" element={<ElectricityPage />} />
          <Route path="/physics/waves" element={<WavesPage />} />
          <Route path="/physics/tools" element={<PhysicsToolsPage />} />
          <Route path="/physics/formulas" element={<PhysicsFormulasPage />} />
          <Route path="/physics/fluids" element={<FluidsPage />} />
          <Route path="/physics/gravitation" element={<GravitationPage />} />
          <Route path="/physics/modern" element={<ModernPhysicsPage />} />
          <Route path="/physics/particles" element={<ParticlesPage />} />
          <Route path="/physics/materials" element={<MaterialsPage />} />
          <Route path="/physics/rotational" element={<RotationalPage />} />
          {/* AI Lab */}
          <Route path="/ai-lab" element={<AILabPage />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
