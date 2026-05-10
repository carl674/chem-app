import { useEffect, useState } from 'react';
import { getMoleculeSvg, type SynthesisStep } from '../../../api/client';
import { useLang } from '../../../i18n/LanguageContext';
import { t } from '../../../i18n/translations';

interface Props {
  step: SynthesisStep;
}

// In-memory SVG cache so we don't re-fetch identical reactant/product structures
// when the same step renders multiple times or after a re-mount.
const svgCache = new Map<string, string>();

async function fetchSvg(smiles: string): Promise<string> {
  const cached = svgCache.get(smiles);
  if (cached) return cached;
  try {
    const svg = await getMoleculeSvg(smiles, 140, 100);
    svgCache.set(smiles, svg);
    return svg;
  } catch {
    return '';
  }
}

export default function SynthesisStepCard({ step }: Props) {
  const { lang } = useLang();
  const [reactantSvgs, setReactantSvgs] = useState<string[]>([]);
  const [productSvg, setProductSvg] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    Promise.all(step.reactant_smiles.map(fetchSvg)).then(svgs => {
      if (!cancelled) setReactantSvgs(svgs);
    });
    fetchSvg(step.product_smiles).then(svg => {
      if (!cancelled) setProductSvg(svg);
    });
    return () => { cancelled = true; };
  }, [step.reactant_smiles, step.product_smiles]);

  return (
    <div className="synth-step">
      <div className="synth-step-header">
        <strong>{t('synthLookup.step', lang)} {step.step}</strong>
        <span className="synth-reaction-type">{step.reaction_type}</span>
      </div>

      <div className="synth-step-descr">
        <div className="synth-descr-line">
          <span className="synth-descr-label">{t('synthLookup.forward', lang)}:</span>
          <span>{lang === 'de' ? step.forward_de : step.forward_en}</span>
        </div>
        <div className="synth-descr-line">
          <span className="synth-descr-label">{t('synthLookup.retro', lang)}:</span>
          <span>{lang === 'de' ? step.retro_de : step.retro_en}</span>
        </div>
        <div className="synth-descr-line">
          <span className="synth-descr-label">{t('synthLookup.reagents', lang)}:</span>
          <code>{step.reagents}</code>
        </div>
      </div>

      <div className="synth-step-visual">
        <div className="synth-reactants">
          {step.reactant_smiles.map((smi, i) => (
            <div key={smi + i} className="synth-mol-cell">
              {reactantSvgs[i]
                ? <div dangerouslySetInnerHTML={{ __html: reactantSvgs[i] }} />
                : <div className="synth-mol-skeleton" />}
              <div className="synth-mol-label">{step.reactants[i] || smi}</div>
            </div>
          ))}
        </div>
        <div className="synth-arrow">→</div>
        <div className="synth-mol-cell">
          {productSvg
            ? <div dangerouslySetInnerHTML={{ __html: productSvg }} />
            : <div className="synth-mol-skeleton" />}
          <div className="synth-mol-label">{step.product}</div>
        </div>
      </div>
    </div>
  );
}
