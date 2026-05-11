import { Fragment } from 'react';
import { useLang } from '../../../i18n/LanguageContext';
import type { PathwayMap, PathwayStage, QuickJumpTarget } from '../../../types/pathway';

interface Props {
  pathway: PathwayMap;
  stage: PathwayStage;
  history: string[];                    // stage IDs
  onJumpTo: (stageId: string) => void;  // direct stage jump (also handles back)
  onClose: () => void;                  // close MapView, back to PathwaysTab catalogue
}

export default function StageHUD({ pathway, stage, history, onJumpTo, onClose }: Props) {
  const { lang } = useLang();
  const t = (b: { en: string; de: string }) => (lang === 'de' ? b.de : b.en);

  const crumbs = [...history, stage.id];

  return (
    <div className="bio-pw-hud">
      <div className="bio-pw-hud-top">
        <button className="bio-pw-hud-close" onClick={onClose} type="button">
          ← {lang === 'de' ? 'Pathways' : 'Pathways'}
        </button>

        <div className="bio-pw-hud-crumbs">
          {crumbs.map((sid, i) => {
            const s = pathway.stages[sid];
            if (!s) return null;
            const isLast = i === crumbs.length - 1;
            return (
              <Fragment key={sid}>
                {isLast ? (
                  <span className="bio-pw-hud-crumb-current">{t(s.title)}</span>
                ) : (
                  <button
                    className="bio-pw-hud-crumb"
                    onClick={() => onJumpTo(sid)}
                    type="button"
                  >
                    {t(s.title)}
                  </button>
                )}
                {!isLast && <span className="bio-pw-hud-sep">›</span>}
              </Fragment>
            );
          })}
        </div>
      </div>

      <div className="bio-pw-hud-side">
        <div className="bio-pw-hud-title">{t(stage.title)}</div>
        {stage.subtitle && (
          <div className="bio-pw-hud-subtitle">{t(stage.subtitle)}</div>
        )}
        {stage.description && (
          <p className="bio-pw-hud-desc">{t(stage.description)}</p>
        )}

        {pathway.quickJumps && pathway.quickJumps.length > 0 && (
          <div className="bio-pw-hud-jumps">
            <div className="bio-pw-hud-jumps-label">
              {lang === 'de' ? 'Schnell zu:' : 'Jump to:'}
            </div>
            {pathway.quickJumps.map((j: QuickJumpTarget) => (
              <button
                key={j.stageId}
                className={
                  'bio-pw-hud-jump' +
                  (j.stageId === stage.id ? ' is-active' : '')
                }
                onClick={() => onJumpTo(j.stageId)}
                type="button"
              >
                {t(j.label)}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
