import { useLang } from '../../../i18n/LanguageContext';
import { useBiochem } from '../BiochemContext';
import type { Inspectable } from '../../../types/pathway';

interface Props {
  inspectable: Inspectable;
  onClose: () => void;
  onGotoStage?: (stageId: string) => void;
}

const CATEGORY_LABEL: Record<Inspectable['category'], { en: string; de: string }> = {
  complex: { en: 'Respiratory complex', de: 'Atmungsketten-Komplex' },
  subunit: { en: 'Subunit / module', de: 'Untereinheit / Modul' },
  cofactor: { en: 'Cofactor', de: 'Cofaktor' },
  carrier: { en: 'Mobile carrier', de: 'Mobiler Carrier' },
  transporter: { en: 'Transporter', de: 'Transporter' },
  membrane: { en: 'Membrane', de: 'Membran' },
  compartment: { en: 'Compartment', de: 'Kompartiment' },
  'matrix-content': { en: 'Matrix content', de: 'Matrix-Inhalt' },
  neurotransmitter: { en: 'Neurotransmitter', de: 'Neurotransmitter' },
  receptor: { en: 'Receptor', de: 'Rezeptor' },
  enzyme: { en: 'Enzyme', de: 'Enzym' },
  'ion-channel': { en: 'Ion channel', de: 'Ionenkanal' },
  drug: { en: 'Drug / pharmacology', de: 'Wirkstoff / Pharmakologie' },
  disease: { en: 'Disease / disorder', de: 'Erkrankung / Stoerung' },
  'brain-region': { en: 'Brain region', de: 'Hirnregion' },
  'neuron-structure': { en: 'Neuron structure', de: 'Neuronen-Struktur' },
};

export default function InspectorPanel({ inspectable, onClose, onGotoStage }: Props) {
  const { lang } = useLang();
  const { setFocus } = useBiochem();
  const t = (b: { en: string; de: string }) => (lang === 'de' ? b.de : b.en);

  function gotoDetail() {
    if (inspectable.detailStageId && onGotoStage) {
      onGotoStage(inspectable.detailStageId);
    }
  }

  function open3D() {
    if (!inspectable.uniprotId) return;
    setFocus({
      type: 'protein',
      id: inspectable.uniprotId,
      label: t(inspectable.name),
    });
  }

  function openMetabolite() {
    if (!inspectable.pubchemCid) return;
    setFocus({
      type: 'metabolite',
      id: inspectable.pubchemCid,
      label: t(inspectable.name),
    });
  }

  return (
    <div className="bio-pw-inspector">
      <div className="bio-pw-inspector-head">
        <div className="bio-pw-inspector-cat">
          {t(CATEGORY_LABEL[inspectable.category])}
        </div>
        <button className="bio-pw-inspector-close" onClick={onClose} aria-label="Close" type="button">
          ✕
        </button>
      </div>

      <h3 className="bio-pw-inspector-title">{t(inspectable.name)}</h3>
      <p className="bio-pw-inspector-short">{t(inspectable.shortDesc)}</p>

      <p className="bio-pw-inspector-long">{t(inspectable.longDesc)}</p>

      {inspectable.function && (
        <div className="bio-pw-inspector-func">
          <span className="bio-pw-inspector-func-label">
            {lang === 'de' ? 'Funktion: ' : 'Function: '}
          </span>
          <span>{t(inspectable.function)}</span>
        </div>
      )}

      {inspectable.facts && inspectable.facts.length > 0 && (
        <ul className="bio-pw-inspector-facts">
          {inspectable.facts.map((f, i) => (
            <li key={i}>{t(f)}</li>
          ))}
        </ul>
      )}

      {(inspectable.ecNumber || inspectable.uniprotId || inspectable.pubchemCid) && (
        <div className="bio-pw-inspector-meta">
          {inspectable.ecNumber && (
            <span className="bio-pw-inspector-meta-pill">EC {inspectable.ecNumber}</span>
          )}
          {inspectable.uniprotId && (
            <span className="bio-pw-inspector-meta-pill">UniProt {inspectable.uniprotId}</span>
          )}
          {inspectable.pubchemCid && (
            <span className="bio-pw-inspector-meta-pill">CID {inspectable.pubchemCid}</span>
          )}
        </div>
      )}

      <div className="bio-pw-inspector-actions">
        {inspectable.detailStageId && onGotoStage && (
          <button
            className="bio-pw-inspector-action bio-pw-inspector-action-primary"
            onClick={gotoDetail}
            type="button"
          >
            {lang === 'de' ? '→ Ins Detail zoomen' : '→ Zoom into detail'}
          </button>
        )}
        {inspectable.uniprotId && (
          <button className="bio-pw-inspector-action" onClick={open3D} type="button">
            {lang === 'de' ? '3D-Struktur (AlphaFold) →' : '3D structure (AlphaFold) →'}
          </button>
        )}
        {inspectable.pubchemCid && (
          <button className="bio-pw-inspector-action" onClick={openMetabolite} type="button">
            {lang === 'de' ? 'Molekuel-Detail →' : 'Molecule detail →'}
          </button>
        )}
      </div>
    </div>
  );
}
