// src/dev/tabs/ProgressTab.jsx  (menu only)
import { useProgress, devActions as act } from '../adapter';
import { useDevStore } from '../devStore';
import { STORY } from '../../core/data/content_registry';
import { Stepper, ListRow, Hint, Section } from '../ui';

export default function ProgressTab() {
  const p = useProgress();
  const forced = useDevStore((s) => s.forcedIntroId);
  const setForced = useDevStore((s) => s.setForcedIntroId);

  return (
    <>
      <div className="dev-list">
        <div className="dev-list-row">
          <Stepper inline label="GEM" value={p.gems} step={100} onChange={act.setGems} />
        </div>

        <ListRow title="Anthology" sub={`${p.ownedTales}/${p.totalTales} tales · ${p.ownedArcs}/${p.totalArcs} arcs`}>
          <button className="dev-btn dev-btn--sm dev-btn--primary" onClick={act.unlockAllContent}>UNLOCK ALL</button>
          <button className="dev-btn dev-btn--sm" onClick={act.resetAnthology}>RESET</button>
        </ListRow>

        <ListRow title="Gallery" sub={`${p.cgUnlocked}/${p.cgTotal} unlocked`}>
          <button className="dev-btn dev-btn--sm dev-btn--primary" onClick={act.unlockAllCgs}>ALL</button>
          <button className="dev-btn dev-btn--sm" onClick={act.clearCgs}>CLEAR</button>
        </ListRow>

        <ListRow title="Leaderboard" sub={`${p.leaderboard} runs`}>
          <button className="dev-btn dev-btn--sm dev-btn--primary" aria-label="Add one dummy run" onClick={() => act.addDummyRuns(1)}>+1</button>
          <button className="dev-btn dev-btn--sm dev-btn--primary" aria-label="Add ten dummy runs" onClick={() => act.addDummyRuns(10)}>+10</button>
          <button className="dev-btn dev-btn--sm dev-btn--danger" onClick={act.clearLeaderboard}>CLEAR</button>
        </ListRow>

        <ListRow title="Codex" sub={`${p.endings}/${p.totalEndings} endings seen`}>
          <button className="dev-btn dev-btn--sm dev-btn--primary" onClick={act.unlockAllEndings}>ALL</button>
          <button className="dev-btn dev-btn--sm" onClick={act.clearSeen}>CLEAR</button>
        </ListRow>
      </div>

      <Section title="INTRO FOR NEXT RUN" info="AUTO picks a random intro, as in the real game. Choosing one forces it for every run you start while Dev Mode is on.">
        <div className="dev-seg" role="group" aria-label="Force an intro">
          <button className={forced == null ? 'active' : ''} aria-pressed={forced == null} onClick={() => setForced(null)}>AUTO</button>
          {STORY.intros.map((i, n) => (
            <button key={i.id} className={forced === i.id ? 'active' : ''} aria-pressed={forced === i.id} title={i.title} onClick={() => setForced(i.id)}>{n + 1}</button>
          ))}
        </div>
      </Section>

      <Hint>These changes write to your real save. Dummy runs use your real endings, with random difficulty, scores and host names.</Hint>
    </>
  );
}