// Pure. Soul Essence costs by difficulty (SOUL_DRAIN). Page rates may be fractional.
import { SOUL_DRAIN } from '../config/engine_defaults';
import { progressOf } from './helpers/progressHelpers';

const configOf = (state) => SOUL_DRAIN[state.run_difficulty ?? state.difficulty] ?? SOUL_DRAIN[1];

function rateAt(cfg, page, total) {
  if (page < 2 || page > total) return 0;
  const progress = Math.min(page, total) / total;
  const late = progress > cfg.late_from;
  const [from, to] = cfg.page[late ? 'late' : 'early'];
  const start = late ? cfg.late_from : 0;
  const end = late ? 1 : cfg.late_from;
  const t = Math.min(1, Math.max(0, (progress - start) / (end - start)));
  return Math.min(cfg.max_per_page ?? Infinity, from + (to - from) * t);
}

export const getDrainRate = (state) => rateAt(configOf(state), state.current_page, state.active_campaign.total_pages);

// Whole Soul due on this page: the running total of rates, crossing whole numbers.
export function getPageDrain(state) {
  const cfg = configOf(state);
  let before = 0, sum = 0;
  for (let p = 2; p <= state.current_page; p++) {
    before = sum;
    sum += rateAt(cfg, p, state.active_campaign.total_pages);
  }
  return Math.floor(sum + 1e-9) - Math.floor(before + 1e-9);
}

export function getCheckpointToll(state, eventType) {
  if (eventType !== 'main_checkpoint') return 0;
  const cfg = configOf(state);
  return cfg.toll[progressOf(state) > cfg.late_from ? 'late' : 'early'];
}