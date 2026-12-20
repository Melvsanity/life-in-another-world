// src/ui/components/ProgressMeter.jsx
import { useGameStore } from '../../core/store/gameStore';
import './ProgressMeter.css';

// page 1 -> 0%, last page -> 100%.
const pageToPct = (page, total) => (total <= 1 ? 0 : Math.max(0, Math.min(100, ((page - 1) / (total - 1)) * 100)));

export default function ProgressMeter() {
  const current_page = useGameStore((s) => s.current_page);
  const total_pages = useGameStore((s) => s.active_campaign?.total_pages);
  const phases = useGameStore((s) => s.run_phases);
  const event_history = useGameStore((s) => s.event_history);
  if (!total_pages || !phases?.length) return null;

  // Past total_pages = the run is extended: a chained Tale is still unfinished. The bar stays full.
  const isFinishing = current_page > total_pages;
  const resolved = new Set(event_history.map((h) => h.id));

  // run_phases = [intro, ...checkpoints, endpoint]. Only the two ends get a marker; checkpoints stay hidden.
  const markers = [phases[0], phases[phases.length - 1]];
  const firstPending = markers.find((p) => !resolved.has(p.id));

  return (
    <div className="progress-meter">
      <div className={`pm-track ${isFinishing ? 'is-finishing' : ''}`}>
        <div className="pm-fill" style={{ width: `${isFinishing ? 100 : pageToPct(current_page, total_pages)}%` }} />
        {!isFinishing && markers.map((p) => (
          <div
            key={p.id}
            className={`pm-beat ${resolved.has(p.id) ? 'is-passed' : ''} ${p.id === firstPending?.id ? 'is-current' : ''}`}
            style={{ left: `${pageToPct(p.page, total_pages)}%` }}
          />
        ))}
      </div>
    </div>
  );
}