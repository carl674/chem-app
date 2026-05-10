import axios from 'axios';
import type { Element, MoleculeAnalysis, BondAnalysis, ChiralityInfo, ReactionResult } from '../types';

// If served from port 8000 (same-origin), use relative URL. Otherwise use hostname:8000.
const isSameOrigin = window.location.port === '8000' || window.location.port === '';
const apiBase = isSameOrigin ? '/api' : `http://${window.location.hostname}:8000/api`;
const api = axios.create({
  baseURL: apiBase,
});

export async function getAllElements(): Promise<Element[]> {
  const { data } = await api.get('/elements');
  return data;
}

export async function getElement(identifier: string | number): Promise<Element> {
  const { data } = await api.get(`/elements/${identifier}`);
  return data;
}

export async function searchElements(query: string): Promise<Element[]> {
  const { data } = await api.get(`/elements/search/${query}`);
  return data;
}

export async function getElementsByCategory(category: string): Promise<Element[]> {
  const { data } = await api.get(`/elements/category/${category}`);
  return data;
}

export async function analyzeMolecule(smiles: string): Promise<MoleculeAnalysis> {
  const { data } = await api.post('/molecules/analyze', { smiles });
  return data;
}

export async function getBondAnalysis(smiles: string): Promise<BondAnalysis> {
  const { data } = await api.post('/molecules/bonds', { smiles });
  return data;
}

export async function getChirality(smiles: string): Promise<ChiralityInfo> {
  const { data } = await api.post('/molecules/chirality', { smiles });
  return data;
}

export async function getMoleculeSvg(
  smiles: string,
  width = 400,
  height = 300,
  numberCarbons = false,
  highlightAtoms?: number[],
): Promise<string> {
  const { data } = await api.post('/molecules/svg', {
    smiles,
    width,
    height,
    number_carbons: numberCarbons,
    highlight_atoms: highlightAtoms || null,
  }, {
    responseType: 'text',
  });
  return data;
}

export async function analyzeElectronegativity(smiles: string) {
  const { data } = await api.post('/molecules/electronegativity', { smiles });
  return data;
}

export async function estimateProperties(smiles: string) {
  const { data } = await api.post('/molecules/properties', { smiles });
  return data;
}

export async function get3dMolblock(smiles: string): Promise<string> {
  const { data } = await api.post('/molecules/3d', { smiles }, { responseType: 'text' });
  return data;
}

export async function getMoleculeSvgExplicitH(
  smiles: string, width = 400, height = 300, highlightAtoms?: number[]
): Promise<string> {
  const { data } = await api.post('/molecules/svg-explicit-h', {
    smiles, width, height, highlight_atoms: highlightAtoms || null,
  }, { responseType: 'text' });
  return data;
}

export async function getMoleculeSvgLewis(
  smiles: string, width = 500, height = 400, highlightAtoms?: number[]
): Promise<string> {
  const { data } = await api.post('/molecules/svg-lewis', {
    smiles, width, height, highlight_atoms: highlightAtoms || null,
  }, { responseType: 'text' });
  return data;
}

export async function balanceEquation(reactants: string[], products: string[]): Promise<ReactionResult> {
  const { data } = await api.post('/reactions/balance', { reactants, products });
  return data;
}

export async function predictReactionType(reactants: string[], reagents?: string[]) {
  const { data } = await api.post('/reactions/type', { reactants, reagents });
  return data;
}

export async function predictIR(smiles: string) {
  const { data } = await api.post('/molecules/ir', { smiles });
  return data;
}

export async function predictNMR(smiles: string) {
  const { data } = await api.post('/molecules/nmr', { smiles });
  return data;
}

export async function predictVSEPR(smiles: string) {
  const { data } = await api.post('/molecules/vsepr', { smiles });
  return data;
}

export interface CatalogFilters {
  min_single?: number;
  max_single?: number;
  min_double?: number;
  max_double?: number;
  min_triple?: number;
  max_triple?: number;
  min_aromatic_bonds?: number;
  max_aromatic_bonds?: number;
  min_rings?: number;
  max_rings?: number;
  min_chiral?: number;
  max_chiral?: number;
  min_mw?: number;
  max_mw?: number;
  min_hbd?: number;
  max_hbd?: number;
  min_hba?: number;
  max_hba?: number;
  is_aromatic?: boolean;
  has_chiral?: boolean;
}

export interface CatalogResult {
  cid: number;
  name: string;
  iupac_name: string;
  molecular_formula: string;
  molecular_weight: number;
  smiles: string;
  isomeric_smiles: string;
  hbd: number;
  hba: number;
  rotatable_bonds: number;
  xlogp: number | null;
  tpsa: number;
  num_rings: number;
  num_aromatic_rings: number;
  is_aromatic: boolean;
  num_chiral_centers: number;
  num_atoms: number;
  bond_counts: { single: number; double: number; triple: number; aromatic: number };
  image_url?: string;
  matched_name?: string;
}

export interface MoleculeNames {
  trivial_name: string;
  iupac_name: string;
  cid: number | null;
}

// --- Synthesis Cascade Lookup ---

export type SynthesisConfidence = 'verified' | 'high' | 'medium' | 'low';

export interface SynthesisStep {
  step: number;
  forward_en: string;
  forward_de: string;
  retro_en: string;
  retro_de: string;
  reactants: string[];
  product: string;
  reagents: string;
  reaction_type: string;
  reactant_smiles: string[];
  product_smiles: string;
}

export interface SynthesisRoute {
  id: string;
  target_smiles: string;
  target_en: string;
  target_de: string;
  difficulty: string;
  steps: SynthesisStep[];
  source: string;
  source_badge_en: string;
  source_badge_de: string;
  confidence: SynthesisConfidence;
  disclaimer_en: string | null;
  disclaimer_de: string | null;
  external_url: string | null;
}

export interface SynthesisAuditEntry {
  stage: number;
  name: string;
  status: 'hit' | 'miss' | 'error' | 'timeout' | 'budget_exhausted';
  ms: number;
  error: string | null;
  reason: string | null;
}

export interface SynthesisCascadeResult {
  routes: SynthesisRoute[];
  source_stage: number;
  tried_stages: SynthesisAuditEntry[];
  budget_warnings: string[];
}

export async function lookupSynthesis(smiles: string): Promise<SynthesisCascadeResult> {
  const { data } = await api.post('/synthesis/lookup', { smiles });
  return data;
}

export interface SynthesisJobStart {
  job_id: string;
  poll_url: string;
}

export interface SynthesisJobStatus {
  job_id: string;
  smiles: string;
  status: 'running' | 'done' | 'failed';
  current_stage: number | null;
  current_stage_name: string | null;
  audit_so_far: SynthesisAuditEntry[];
  result: SynthesisCascadeResult | null;
  started_at: string;
  finished_at: string | null;
  elapsed_ms: number;
  error: string | null;
}

export async function startSynthesisExtended(smiles: string): Promise<SynthesisJobStart> {
  const { data } = await api.post('/synthesis/lookup-extended', { smiles });
  return data;
}

export async function pollSynthesisJob(jobId: string): Promise<SynthesisJobStatus> {
  const { data } = await api.get(`/synthesis/jobs/${encodeURIComponent(jobId)}`);
  return data;
}

export async function lookupMoleculeNames(smiles: string, lang: string = 'en'): Promise<MoleculeNames> {
  const { data } = await api.post('/molecules/names', { smiles, lang });
  return data;
}

export async function autocompleteCatalog(query: string): Promise<string[]> {
  const { data } = await api.get(`/catalog/autocomplete?q=${encodeURIComponent(query)}&limit=8`);
  return data.suggestions;
}

// --- Stoichiometry / Molar Mass ---

export interface MolarMassResult {
  formula: string;
  molar_mass: number;
  composition: Record<string, number>;
  mass_contributions: Record<string, number>;
}

export async function calculateMolarMass(formula: string): Promise<MolarMassResult> {
  const { data } = await api.post('/tools/molar-mass', { formula });
  return data;
}

export interface StoichiometrySubstance {
  formula: string;
  coefficient: number;
  molar_mass: number;
  moles: number;
  mass_g: number;
  role: 'reactant' | 'product';
}

export interface StoichiometryResult {
  equation: string;
  known_substance: string;
  known_mass_g: number;
  known_moles: number;
  substances: StoichiometrySubstance[];
}

export async function calculateStoichiometry(
  equation: string, knownFormula: string, knownAmountG: number,
): Promise<StoichiometryResult> {
  const { data } = await api.post('/tools/stoichiometry', {
    equation, known_formula: knownFormula, known_amount_g: knownAmountG,
  });
  return data;
}

// --- Electrochemistry ---

export async function getHalfReactions() {
  const { data } = await api.get('/electrochemistry/half-reactions');
  return data;
}

export async function calculateCell(anodeId: string, cathodeId: string) {
  const { data } = await api.post('/electrochemistry/cell', { anode_id: anodeId, cathode_id: cathodeId });
  return data;
}

export async function calculateNernst(e0: number, n: number, q: number, t: number = 298.15) {
  const { data } = await api.post('/electrochemistry/nernst', { e0, n, q, t });
  return data;
}

// --- Emission / Flame Test ---

export interface FlameColor {
  color: string;
  description_en: string;
  description_de: string;
}

export interface EmissionLine {
  wavelength_nm: number;
  color: string;
  name?: string;
  series?: string;
}

export async function getAllFlameColors(): Promise<Record<string, FlameColor>> {
  const { data } = await api.get('/emission/flame');
  return data;
}

export async function getFlameColor(symbol: string): Promise<FlameColor> {
  const { data } = await api.get(`/emission/flame/${symbol}`);
  return data;
}

export async function getEmissionSpectrum(symbol: string): Promise<{ lines: EmissionLine[] }> {
  const { data } = await api.get(`/emission/spectrum/${symbol}`);
  return data;
}

export async function searchCatalog(
  query: string,
  searchType: 'name' | 'formula' | 'smiles' = 'name',
  maxResults = 20,
  filters?: CatalogFilters,
): Promise<{ results: CatalogResult[]; total: number }> {
  const { data } = await api.post('/catalog/search', {
    query,
    search_type: searchType,
    max_results: maxResults,
    ...filters,
  });
  return data;
}

// --- Nuclear Chemistry ---

export async function calculateDecay(
  initialAmount: number, halfLife: number, time: number, halfLifeUnit: string = 'years',
) {
  const { data } = await api.post('/nuclear/decay', {
    initial_amount: initialAmount, half_life: halfLife, time, half_life_unit: halfLifeUnit,
  });
  return data;
}

export async function getNuclearIsotopes() {
  const { data } = await api.get('/nuclear/isotopes');
  return data;
}

export async function getNuclearIsotope(isotopeId: string) {
  const { data } = await api.get(`/nuclear/isotopes/${isotopeId}`);
  return data;
}

export async function getDecayChain(isotopeId: string) {
  const { data } = await api.get(`/nuclear/decay-chain/${isotopeId}`);
  return data;
}

export async function getAvailableDecayChains(): Promise<string[]> {
  const { data } = await api.get('/nuclear/decay-chains');
  return data;
}

export async function calculateBindingEnergy(z: number, a: number) {
  const { data } = await api.post('/nuclear/binding-energy', { z, a });
  return data;
}

export async function getBECurve() {
  const { data } = await api.get('/nuclear/be-curve');
  return data;
}

// --- Flashcards ---

export interface FlashcardDeck {
  id: string;
  name: string;
  description: string;
  card_count: number;
}

export interface Flashcard {
  front: string;
  back: string;
  hint: string | null;
  category: string;
}

export async function getFlashcardDecks(lang: string = 'en'): Promise<FlashcardDeck[]> {
  const { data } = await api.get(`/flashcards/decks?lang=${lang}`);
  return data;
}

export async function getFlashcardDeck(deckId: string, lang: string = 'en'): Promise<Flashcard[]> {
  const { data } = await api.get(`/flashcards/${deckId}?lang=${lang}`);
  return data;
}

// --- Redox Balancer ---

export interface RedoxExampleSummary {
  id: string;
  name_en: string;
  name_de: string;
  unbalanced: string;
  medium: string;
}

export interface RedoxStep {
  step: number;
  description_en: string;
  description_de: string;
  detail_en: string;
  detail_de: string;
}

export interface RedoxOxidationNumber {
  before: string;
  after: string;
  change: string;
}

export interface RedoxResult {
  id: string;
  name_en: string;
  name_de: string;
  unbalanced: string;
  medium: string;
  balanced: string;
  oxidation_half: string;
  reduction_half: string;
  electrons_transferred: number;
  oxidation_numbers: Record<string, RedoxOxidationNumber>;
  steps: RedoxStep[];
  error?: string;
}

export async function getRedoxExamples(): Promise<RedoxExampleSummary[]> {
  const { data } = await api.get('/tools/redox-examples');
  return data;
}

export async function getRedoxExampleDetail(exampleId: string): Promise<RedoxResult> {
  const { data } = await api.get(`/tools/redox-examples/${exampleId}`);
  return data;
}

export async function balanceRedox(equation: string, medium: string = 'acidic'): Promise<RedoxResult> {
  const { data } = await api.post('/tools/balance-redox', { equation, medium });
  return data;
}

// --- Equilibrium & Acid-Base ---

export async function getEquilibriumConcepts(): Promise<any[]> {
  const { data } = await api.get('/equilibrium/concepts');
  return data;
}

export async function getEquilibriumExamples(): Promise<any[]> {
  const { data } = await api.get('/equilibrium/examples');
  return data;
}

export async function getAcidBaseTheories(): Promise<any> {
  const { data } = await api.get('/equilibrium/acid-base');
  return data;
}

export async function getProtonTransferConcepts(): Promise<any> {
  const { data } = await api.get('/equilibrium/proton-transfer');
  return data;
}

// --- Thermodynamics ---

export async function getThermoEnthalpy(): Promise<any> {
  const { data } = await api.get('/thermo/enthalpy');
  return data;
}

export async function getThermoEntropy(): Promise<any> {
  const { data } = await api.get('/thermo/entropy');
  return data;
}

export async function getThermoGibbs(): Promise<any> {
  const { data } = await api.get('/thermo/gibbs');
  return data;
}

// --- AlphaFold ---

export interface AlphaFoldStructure {
  pdb_data: string;
  uniprot_id: string;
  protein_name: string;
  organism: string;
  sequence_length: number;
  mean_plddt: number;
}

export interface AlphaFoldSearchResult {
  uniprot_id: string;
  protein_name: string;
  organism: string;
  sequence_length: number;
}

export async function getAlphaFoldStructure(uniprotId: string): Promise<AlphaFoldStructure> {
  const { data } = await api.get(`/alphafold/${uniprotId}`);
  return data;
}

export async function searchAlphaFold(query: string, limit = 5): Promise<AlphaFoldSearchResult[]> {
  const { data } = await api.get('/alphafold/search', { params: { q: query, limit } });
  return data;
}

// --- Bio-Metabolites ---

export type MetaboliteCategory = 'energy' | 'neuro' | 'lipid';

export interface MetaboliteListItem {
  cid: number;
  name: string;
  name_de: string;
  role: string;
  role_de: string;
  category: MetaboliteCategory;
}

export interface MetaboliteDetailDTO {
  cid: number;
  name: string;
  name_en: string | null;
  name_de: string | null;
  iupac_name: string | null;
  molecular_formula: string;
  molecular_weight: number;
  smiles: string;
  svg_2d: string | null;
  role_en: string | null;
  role_de: string | null;
  category: MetaboliteCategory | null;
  image_url: string | null;
}

export async function getMetaboliteList(): Promise<MetaboliteListItem[]> {
  const { data } = await api.get('/biochem/metabolites');
  return data;
}

export async function getMetaboliteDetail(
  cidOrName: string,
  lang: string = 'en',
): Promise<MetaboliteDetailDTO> {
  const { data } = await api.get(`/biochem/metabolite/${encodeURIComponent(cidOrName)}`, {
    params: { lang },
  });
  return data;
}
