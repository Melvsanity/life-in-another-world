import { useState, useEffect, useRef } from 'react';
import { useGameStore } from '../../core/store/gameStore';
import { CG_MANIFEST } from '../../core/data/content_registry';
import { resolveDisplayImage } from '../../core/systems/helpers/imageRefHelpers';
import { buildPageSegments, getPageRewardTotals } from '../../core/systems/helpers/pageSegments';
import { canAfford } from '../../core/systems/helpers/eventHelpers';
import { getCheckChance } from '../../core/systems/checkResolver';
import { STAT_CHECK_CONFIG } from '../../core/config/engine_defaults';
import { useTypewriter } from '../../hooks/useTypewriter';
import './EventCard.css';

const AUTO_HOP = true;
const AUTO_HOP_DELAY_MS = 350;
const TEXT_SPEED_MS = { slow: 36, normal: 18, fast: 8 };

const EVENT_TYPE_LABELS = {
  main_intro: { label: 'INTRO', color: 'var(--color-accent)' },
  main_checkpoint: { label: 'CHECKPOINT', color: 'var(--color-error)' },
  main_endpoint: { label: 'ENDPOINT', color: 'var(--color-danger)' },
  random_event: { label: 'RANDOM EVENT', color: 'var(--color-type-random)' },
  tale: { label: 'TALE', color: 'var(--color-type-tale)' },
  arc: { label: 'ARC', color: 'var(--color-type-arc)' },
};
const ROLL_LABELS = { critical_success: 'CRITICAL SUCCESS', success: 'SUCCESS', failure: 'FAILURE', critical_failure: 'FUMBLE' };
const fmtPct = (p) => `${Math.round(p * 1000) / 10}%`; // 0.305 -> "30.5%", 0.85 -> "85%"
const chanceTier = (p) => (p >= 0.6 ? 'high' : p >= 0.35 ? 'mid' : 'low');

function parseTextLine(line) {
  const parts = [];
  const regex = /"[^"]*"/g;
  let last = 0, m;
  while ((m = regex.exec(line))) {
    if (m.index > last) parts.push({ type: 'narration', text: line.slice(last, m.index) });
    parts.push({ type: 'dialogue', text: m[0] });
    last = m.index + m[0].length;
  }
  if (last < line.length) parts.push({ type: 'narration', text: line.slice(last) });
  return parts.length ? parts : [{ type: 'narration', text: line }];
}

function EventTypeDivider({ type, title }) {
  const info = EVENT_TYPE_LABELS[type];
  if (!info) return null;
  return (
    <div className="event-title" style={{ '--dc': info.color }} title={info.label}>
      <span className="event-title-bracket" aria-hidden="true">&lt;</span>
      <span className="event-title-text">{title || info.label}</span>
      <span className="event-title-bracket" aria-hidden="true">&gt;</span>
    </div>
  );
}

function SegmentImage({ src }) {
  const [orientation, setOrientation] = useState(null);
  const onLoad = (e) => setOrientation(e.currentTarget.naturalHeight > e.currentTarget.naturalWidth ? 'portrait' : 'landscape');
  return <div className={`segment-image ${orientation ? `is-${orientation}` : ''}`}><img src={src} alt="" className="segment-image-img" onLoad={onLoad} /></div>;
}

function SegmentText({ text, visible = Infinity }) {
  let left = visible;
  return (text ?? '').split('\n').map((line, i) => {
    if (line === '') { left -= 1; return <p key={i} className="segment-text-space" />; }
    const parts = parseTextLine(line).map((part) => {
      const shown = part.text.slice(0, Math.max(0, left));
      left -= part.text.length;
      return { ...part, shown, hidden: part.text.slice(shown.length) };
    });
    left -= 1;
    return (
      <p key={i} className="segment-text">
        {parts.map((p, j) => <span key={j} className={p.type === 'dialogue' ? 'dialogue' : undefined}>{p.shown}{p.hidden && <span className="tw-hidden">{p.hidden}</span>}</span>)}
      </p>
    );
  });
}

function OutcomeRoll({ result }) {
  if (!result) return null;
  const ok = result.outcome === 'success' || result.outcome === 'critical_success';
  return (
    <div className={`outcome-card ${ok ? 'success' : 'failure'} ${result.outcome.startsWith('critical') ? 'crit' : ''}`}>
      <span className="outcome-roll-num">✦ ROLLED {result.roll} ✦</span>
      <span className="outcome-divider">|</span>
      <span className={`outcome-label ${ok ? 'outcome-success' : 'outcome-failure'}`}>{ROLL_LABELS[result.outcome]}</span>
    </div>
  );
}

function NarrationSegment({ text, image, cg, visible }) {
  const url = resolveDisplayImage(image, cg, CG_MANIFEST);
  return <div className="event-segment">{url && <SegmentImage src={url} />}<SegmentText text={text} visible={visible} /></div>;
}

function OutcomeSegment({ entry, visible, done }) {
  const url = resolveDisplayImage(entry.outcome_image, entry.outcome_cg, CG_MANIFEST);
  return (
    <div className="event-segment is-outcome">
      {url && <SegmentImage src={url} />}
      <SegmentText text={entry.outcome_text} visible={visible} />
      {done && <OutcomeRoll result={entry.roll_result} />}
      {done && entry.exp_gained > 0 && <div className="outcome-tags"><span className="exp-tag">+{entry.exp_gained} EXP</span></div>}
    </div>
  );
}

function RewardSummary({ entries }) {
  const t = getPageRewardTotals(entries);
  const signed = (v) => `${v > 0 ? '+' : ''}${v}`;
  const rows = [];
  if (t.cost_gold) rows.push({ label: 'Paid', value: -t.cost_gold, text: `-${t.cost_gold} gold` });
  if (t.cost_soul) rows.push({ label: 'Paid', value: -t.cost_soul, text: `-${t.cost_soul} soul` });
  if (t.gold) rows.push({ label: 'Gold', value: t.gold, text: signed(t.gold) });
  if (t.soul) rows.push({ label: 'Soul', value: t.soul, text: signed(t.soul) });
  if (t.exp) rows.push({ label: 'EXP', value: t.exp, text: signed(t.exp) });
  Object.entries(t.stats).forEach(([s, v]) => { if (v) rows.push({ label: s.toUpperCase(), value: v, text: signed(v) }); });
  if (!rows.length) return null;
  return (
    <div className="reward-summary">
      <div className="reward-summary-label">RESULT</div>
      <div className="reward-summary-rows">
        {rows.map((r, i) => <span key={i} className={`reward-pill ${r.value > 0 ? 'positive' : 'negative'}`}>{r.label} {r.text}</span>)}
      </div>
    </div>
  );
}

function CostChips({ cost }) {
  if (!cost) return null;
  return (
    <span className="choice-cost">
      {cost.gold ? <span className="cost-gold"><i className="ti ti-coin" aria-hidden="true" />-{cost.gold}</span> : null}
      {cost.soul ? <span className="cost-soul"><i className="ti ti-sparkles" aria-hidden="true" />-{cost.soul}</span> : null}
    </span>
  );
}

export default function EventCard() {
  const current_event = useGameStore((s) => s.current_event);
  const page_history = useGameStore((s) => s.current_page_history);
  const current_page = useGameStore((s) => s.current_page);
  const active_campaign = useGameStore((s) => s.active_campaign);
  const gold = useGameStore((s) => s.gold);
  const soul = useGameStore((s) => s.soul_essence);
  const makeChoice = useGameStore((s) => s.makeChoice);
  const advancePage = useGameStore((s) => s.advancePage);
  const text_speed = useGameStore((s) => s.text_speed);
  const font_size = useGameStore((s) => s.font_size);
  const animations_enabled = useGameStore((s) => s.animations_enabled);

  const stats = useGameStore((s) => s.stats);
  const difficulty = useGameStore((s) => s.difficulty);

  const scrollRef = useRef(null);
  const lastSegmentRef = useRef(null);
  const endRef = useRef(null);

  const { segments, answered, next } = buildPageSegments(page_history, current_event, active_campaign);
  const lastSeg = segments[segments.length - 1];
  const lastText = !lastSeg ? '' : lastSeg.kind === 'narration' ? lastSeg.text : lastSeg.entry.outcome_text;
  const typeKey = lastSeg ? `${current_page}|${segments.length}|${lastSeg.key}` : null;

  // Resume: text already read before is shown instantly.
  const resumeKey = useRef(current_page > 1 || page_history.length > 0 ? typeKey : null);
  if (resumeKey.current && typeKey !== resumeKey.current) resumeKey.current = null;

  const baseSpeed = animations_enabled ? (TEXT_SPEED_MS[text_speed] ?? 18) : 0;
  const speed = typeKey && typeKey === resumeKey.current ? 0 : baseSpeed;
  const { count, done, skip } = useTypewriter(lastText, speed, typeKey);

  const autoHop = AUTO_HOP && answered && done && !!next?.hops && !next.breaks;
  useEffect(() => {
    if (!autoHop) return undefined;
    const id = setTimeout(advancePage, AUTO_HOP_DELAY_MS);
    return () => clearTimeout(id);
  }, [autoHop, page_history.length, advancePage]);

  useEffect(() => {
    if (segments.length <= 1) scrollRef.current?.scrollTo({ top: 0 });
    else lastSegmentRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
  }, [segments.length, page_history.length, current_event?.id, current_event?.node_id]);

  useEffect(() => {
    if (done) return;
    const box = scrollRef.current;
    const line = lastSegmentRef.current?.querySelector('.tw-hidden')?.getClientRects()[0];
    if (!box || !line) return;
    const overflow = line.bottom + 24 - box.getBoundingClientRect().bottom;
    if (overflow > 0) box.scrollTop += overflow;
  }, [count, done]);

  useEffect(() => {
    if (!done) return;
    const box = scrollRef.current, end = endRef.current;
    if (!box || !end) return;
    const overflow = end.getBoundingClientRect().bottom + 16 - box.getBoundingClientRect().bottom;
    if (overflow > 0) box.scrollTo({ top: box.scrollTop + overflow, behavior: 'smooth' });
  }, [done, answered, segments.length]);

  if (!current_event) return <div className="narration-area event-loading"><div className="event-loading-dot" /></div>;

  const isPageEnd = answered && done && !next?.hops;
  const total = active_campaign.total_pages;
  const pageLabel = current_page > total ? `${total}+` : current_page;

  return (
    <div className="narration-area" ref={scrollRef} style={{ '--event-font-size': `${font_size ?? 12}px` }} onClick={!done ? skip : undefined}>
      <EventTypeDivider type={current_event.type} title={current_event.title} />
      {segments.map((seg, i) => {
        const isLast = i === segments.length - 1;
        const visible = isLast ? count : Infinity;
        return (
          <div key={seg.key} ref={isLast ? lastSegmentRef : null}>
            {seg.kind === 'narration'
              ? <NarrationSegment text={seg.text} image={seg.image} cg={seg.cg} visible={visible} />
              : <OutcomeSegment entry={seg.entry} visible={visible} done={!isLast || done} />}
          </div>
        );
      })}
      {isPageEnd && <RewardSummary entries={page_history} />}
      <div className="page-counter">—————— {pageLabel} ——————</div>

      {!done ? null : !answered ? (
        <div className="choice-list">
          {current_event.choices.map((c, i) => {
            const ok = canAfford(c.cost, gold, soul);
            const sc = c.stat_check;
            const chance = sc?.stat
              ? getCheckChance({
                  statValue: stats[sc.stat] || 2, dcTier: sc.dc, currentPage: current_page, totalPages: total,
                  eventType: current_event.type, difficulty, config: STAT_CHECK_CONFIG,
                }).threshold
              : null;
            return (
              <button key={i} className="choice-btn" disabled={!ok} onClick={() => makeChoice(i)}>
                <span className="choice-arrow">›</span>
                <span className="choice-body">
                  <span className="choice-label">{c.label}</span>
                  {chance != null && (
                    <span className={`choice-check is-${chanceTier(chance)}`}>
                      {sc.stat.toUpperCase()}: Success Chance {fmtPct(chance)}
                    </span>
                  )}
                </span>
                <CostChips cost={c.cost} />
              </button>
            );
          })}
        </div>
      ) : (
        !autoHop && (
          <div className="continue-preview"><div className="continue-btn-wrap"><button className="continue-btn" onClick={advancePage}>CONTINUE →</button></div></div>
        )
      )}
      <div ref={endRef} />
    </div>
  );
}
