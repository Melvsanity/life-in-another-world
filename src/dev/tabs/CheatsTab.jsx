// src/dev/tabs/CheatsTab.jsx
import { useRunSnapshot, devActions as act } from '../adapter';
import { useDevStore } from '../devStore';
import { Section, Stepper } from '../ui';

const MODES = [['off', 'OFF'], ['always_pass', 'PASS'], ['always_fail', 'FAIL'], ['fixed', 'FIXED']];
const STATS = ['str', 'int', 'cha', 'vit'];

export default function CheatsTab() {
  const { rollMode, fixedRoll, setRollMode, setFixedRoll } = useDevStore();
  const run = useRunSnapshot();

  return (
    <>
      <Section title="ROLL MODE" info="Overrides the d20 roll. PASS and FAIL force the result. FIXED always rolls the number you choose.">
        <div className="dev-seg" role="group" aria-label="Roll mode">
          {MODES.map(([id, label]) => (
            <button key={id} className={rollMode === id ? 'active' : ''} aria-pressed={rollMode === id} onClick={() => setRollMode(id)}>{label}</button>
          ))}
        </div>
        {rollMode === 'fixed' && (
          <div className="dev-fixed">
            <span>d20 = {fixedRoll}</span>
            <input type="range" min="1" max="20" value={fixedRoll} onChange={(e) => setFixedRoll(Number(e.target.value))} />
          </div>
        )}
      </Section>

      <Section title="STATS">
        <div className="dev-grid">
          {STATS.map((k) => <Stepper key={k} label={k.toUpperCase()} value={run.stats[k]} step={5} onChange={(v) => act.setStat(k, v)} />)}
        </div>
      </Section>

      <Section title="RESOURCES">
        <div className="dev-grid">
          <Stepper label="GOLD" value={run.gold} step={100} onChange={act.setGold} />
          <Stepper label="SOUL" value={run.soul} step={10} onChange={act.setSoul} />
          <Stepper label="SCORE" value={run.score} step={100} onChange={act.setScore} />
        </div>
      </Section>

      <Section title="TESTS" info="SOUL TO 0 sets Soul Essence to 0 so you can test the grace page: finish this page at 0 and the warning starts; finish the next page at 0 and the run is over. EXP and LEVEL UP queue stat points; the level-up screen opens between pages.">
        <div className="dev-line">
          <button className="dev-btn" onClick={() => act.setSoul(0)}>SOUL TO 0</button>
          <button className="dev-btn" onClick={() => act.addExp(5)}>+5 EXP</button>
          <button className="dev-btn dev-btn--primary" onClick={act.levelUp}>LEVEL UP</button>
        </div>
        <div className="dev-hint" style={{ marginTop: 8 }}>
          <i className="ti ti-info-circle" aria-hidden="true" />
          <span>LV {run.level} · EXP {run.exp}</span>
        </div>
      </Section>
    </>
  );
}