import { useState } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import { td } from '../../i18n/translations';
import TitrationGame from './TitrationGame';
import MemoryGame from './MemoryGame';
import BalancingGame from './BalancingGame';
import PeriodicTableQuiz from './PeriodicTableQuiz';
import './Games.css';

type GameTab = 'titration' | 'memory' | 'balance' | 'tableQuiz';

export default function GamesPage() {
  const { lang } = useLang();
  const [tab, setTab] = useState<GameTab>('titration');

  return (
    <div className="games-page">
      <h1>{td('game.title', lang)}</h1>
      <p className="games-subtitle">
        {lang === 'de' ? 'Lerne Chemie spielerisch' : 'Learn chemistry through games'}
      </p>

      <div className="games-tabs">
        <button
          className={tab === 'titration' ? 'active' : ''}
          onClick={() => setTab('titration')}
        >
          {td('game.titration', lang)}
        </button>
        <button
          className={tab === 'memory' ? 'active' : ''}
          onClick={() => setTab('memory')}
        >
          {td('game.memory', lang)}
        </button>
        <button
          className={tab === 'balance' ? 'active' : ''}
          onClick={() => setTab('balance')}
        >
          {td('game.balance', lang)}
        </button>
        <button
          className={tab === 'tableQuiz' ? 'active' : ''}
          onClick={() => setTab('tableQuiz')}
        >
          {td('ptq.tabName', lang)}
        </button>
      </div>

      <div className="games-content">
        {tab === 'titration' && <TitrationGame />}
        {tab === 'memory' && <MemoryGame />}
        {tab === 'balance' && <BalancingGame />}
        {tab === 'tableQuiz' && <PeriodicTableQuiz />}
      </div>
    </div>
  );
}
