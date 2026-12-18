const ITEMS = [
  { id: 'codex', icon: 'ti-book-2', label: 'CODEX' },
  { id: 'anthology', icon: 'ti-books', label: 'ANTHOLOGY' },
  { id: 'gallery', icon: 'ti-photo', label: 'GALLERY' },
  { id: 'leaderboard', icon: 'ti-trophy', label: 'BOARDS' },
];
const SETTINGS = { id: 'settings', icon: 'ti-settings', label: 'SETTINGS' };

function DockButton({ item, active, onSelect }) {
  return (
    <button className={`dock-btn ${active ? 'active' : ''}`} onClick={() => onSelect(item.id)} aria-label={item.label} aria-pressed={active}>
      <i className={`ti ${item.icon}`} aria-hidden="true" />
      {active && <span className="dock-label">{item.label}</span>}
    </button>
  );
}

// Tapping the active button returns home (handled by MenuScreen).
export default function MenuNavBar({ activePanel, onSelect }) {
  return (
    <div className="menu-dock-wrap">
      <nav className="menu-dock" aria-label="Menu sections">
        <DockButton item={SETTINGS} active={activePanel === 'settings'} onSelect={onSelect} />
        <div className="dock-right">
          {ITEMS.map((item) => <DockButton key={item.id} item={item} active={activePanel === item.id} onSelect={onSelect} />)}
        </div>
      </nav>
    </div>
  );
}
