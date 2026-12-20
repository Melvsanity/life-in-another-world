// src/core/systems/taleTracker.js
// Tale pacing + chained-Tale state. Pure: every function takes state and returns an update (or a verdict).
//   - A chain = an entry Tale (the head) + members (`chain_head`). The builder stamps `chain_id` / `chain_entry`
//     (storyExpand.stampChains); authors only write `chain_head` and, on the final event, `chain_end: true`.
//   - state.chains[id] = { status: 'active' | 'done' | 'failed', started_page, last_page, ended_page, blocked_since?, fail_reason? }
//   - state.chain_batch = ids of the chains triggered in the current batch (PACING_CONFIG.maxChainBatch).
//   - The run cannot end while a chain is active (eventScheduler.checkCheckpoint).
import { resolveFlagGate, evaluateGate } from './gates/conditionGates';

export const hasActiveChains = (state) => Object.values(state.chains ?? {}).some((c) => c.status === 'active');

// Random gap (in pages) before the next Tale may be picked: a whole number in [min, max].
export function rollTaleCooldown(pc, rng = Math.random) {
  const { min = 0, max = min } = pc?.taleCooldown ?? {};
  const lo = Math.min(min, max), hi = Math.max(min, max);
  return lo + Math.floor(rng() * (hi - lo + 1));
}

// The batch counts chains TRIGGERED, not chains still running. It resets only when it is full and every chain in it
// has concluded (done or failed). A batch below the limit keeps counting.
function settledBatch(chains, batch, pc) {
  const full = batch.length >= pc.maxChainBatch;
  return full && batch.every((id) => chains[id]?.status !== 'active') ? [] : batch;
}

// Called when the player leaves a Tale page. Returns the state patch ({} for a standalone Tale):
// an entry starts its chain (and joins the batch); a later act refreshes last_page; the chain_end event concludes it.
export function onTalePageEnd(state, taleId, pc) {
  const tale = state.active_campaign.tales.find((t) => t.id === taleId);
  if (!tale?.chain_id) return {};
  const id = tale.chain_id;
  const chains = { ...state.chains };
  let batch = state.chain_batch;
  let c = chains[id];
  if (!c && tale.chain_entry) {
    c = { status: 'active', started_page: state.current_page, last_page: state.current_page, ended_page: null };
    batch = [...batch, id];
  } else if (c?.status === 'active') {
    c = { ...c, last_page: state.current_page };
  } else {
    return {}; // a member of a chain that is not active: nothing to record (the scheduler never picks one)
  }
  if (tale.chain_end) c = { ...c, status: 'done', ended_page: state.current_page };
  chains[id] = c;
  return { chains, chain_batch: settledBatch(chains, batch, pc) };
}

// Why a member can never play again (null = it still might). Flags only ever get added, so an exclude that is true stays true.
function whyDead(m, state, played) {
  if (played.has(m.id) && !m.repeatable) return 'already played';
  if (m.exclude?.flags?.length && resolveFlagGate(m.exclude.flags, state.world_flags)) return 'excluded by its flags';
  const max = m.gate?.page?.max;
  if (max != null && state.current_page > max) return `its page window ended (page ${max})`;
  return null;
}

// Runtime safeguard, run before every scheduling. An active chain is closed as FAILED (never silently dropped) when
//   - no member can ever play again ('no_remaining_events': all played, excluded by flags, or past their page window), or
//   - none of its remaining members could be rolled right now (every gate unmet) for pc.chainStallPages pages in a row
//     ('blocked'; e.g. a branch whose next act needs a flag the player's choices never set).
// A chain that is merely waiting for the RNG (some member is eligible, only the roll or the Tale cooldown holds it back)
// is healthy however long it takes. Returns { patch, errors }: patch is null when nothing changed.
export function auditChains(state, pc) {
  const active = Object.entries(state.chains ?? {}).filter(([, c]) => c.status === 'active');
  if (!active.length) return { patch: null, errors: [] };
  const played = new Set(state.event_history.map((h) => h.id));
  const chains = { ...state.chains };
  const errors = [];
  let changed = false;
  active.forEach(([id, c]) => {
    const info = state.active_campaign.tales.filter((t) => t.chain_id === id).map((m) => [m, whyDead(m, state, played)]);
    const alive = info.filter(([, why]) => why == null).map(([m]) => m);
    let reason = null;
    if (!alive.length) {
      reason = 'no_remaining_events';
    } else {
      // Ready = something could be rolled now (ignoring the cooldown, the batch and the roll), or its page window has not opened yet.
      const ready = alive.some((m) => (m.gate?.page?.min != null && state.current_page < m.gate.page.min) || evaluateGate(m.gate, state));
      if (ready) {
        if (c.blocked_since != null) { chains[id] = { ...c, blocked_since: null }; changed = true; }
        return;
      }
      if (c.blocked_since == null) { chains[id] = { ...c, blocked_since: state.current_page }; changed = true; }
      if (state.current_page - (c.blocked_since ?? state.current_page) > pc.chainStallPages) reason = 'blocked';
    }
    if (!reason) return;
    chains[id] = { ...chains[id], status: 'failed', ended_page: state.current_page, fail_reason: reason };
    changed = true;
    const detail = info.map(([m, why]) => `${m.id} (${why ?? 'waiting on its gate'})`).join(', ') || 'no events found for this chain';
    errors.push(`Chain '${id}' was closed as failed on page ${state.current_page}: ${reason}. Events: ${detail}. Fix the content (see storyValidation).`);
  });
  if (!changed) return { patch: null, errors: [] };
  return { patch: { chains, chain_batch: settledBatch(chains, state.chain_batch, pc) }, errors };
}