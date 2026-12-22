// tools/migrate_styles.mjs: one-time cleanup. Run from the project root: node tools/migrate_styles.mjs
// Dissolves additions.css and renames the font tokens (--font-mono -> --font-ui, --font-sans -> --font-story).
import fs from 'node:fs';
import path from 'node:path';

const ADDITIONS = 'src/ui/style/additions.css';
if (!fs.existsSync(ADDITIONS)) { console.log('additions.css not found: already migrated, or not in the project root.'); process.exit(1); }

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true })
  .flatMap((d) => (d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]));
const files = walk('src').filter((f) => /\.(css|js|jsx)$/.test(f));
const code = files.filter((f) => /\.jsx?$/.test(f)).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const used = (name) => new RegExp(`\\b${name}(?![\\w-])`).test(code);

// Everything is prepared in memory first, so a failure changes nothing.
const out = new Map();
const read = (f) => out.get(f) ?? fs.readFileSync(f, 'utf8');
const swap = (f, find, replacement) => {
  const text = read(f);
  if (!text.includes(find)) throw new Error(`'${find}' not found in ${f}. Nothing was changed.`);
  out.set(f, text.replace(find, () => replacement));
};
const append = (f, block) => out.set(f, `${read(f).trimEnd()}\n\n${block}\n`);

// ── Tokens ──
const TOKENS = 'src/ui/style/tokens.css';
swap(TOKENS, '--text-36: 36px;', '--text-28: 28px;\n   --text-32: 32px;\n   --text-36: 36px;');
swap(TOKENS, '--radius-10: 10px;', '--radius-8: 8px;\n   --radius-10: 10px;');
swap(TOKENS, '--token-bronze: #cd7f32;', `--token-bronze: #cd7f32;

   /* ── Currency, event types, dialogue ── */
   --token-currency-gold: #f5c518;
   --token-gem: #5ad1ff;
   --token-type-random: #c4c4d0;
   --token-type-tale: #5a9bff;
   --token-dialogue: #f2d27a;`);

const THEME = 'src/ui/style/theme.css';
swap(THEME, '--color-tier-bronze: var(--token-bronze);', `--color-tier-bronze: var(--token-bronze);

  /* ── Currency, event types, dialogue ── */
  --color-gold: var(--token-currency-gold);
  --color-gem: var(--token-gem);
  --color-type-random: var(--token-type-random);
  --color-type-tale: var(--token-type-tale);
  --color-dialogue: var(--token-dialogue);`);
for (const f of [TOKENS, THEME]) out.set(f, read(f).replace('src/screens/style/', 'src/ui/style/'));

// ── Component rules ──
append('src/App.css', `/* No pull-to-refresh bounce or double-tap zoom */
html, body { overscroll-behavior: none; }
button { touch-action: manipulation; }`);

const CARD = 'src/ui/components/EventCard.css';
if (read(CARD).includes('#f2d27a')) swap(CARD, '#f2d27a', 'var(--color-dialogue)');
out.set(CARD, read(CARD).replace(/\/\* TODO: component CSS should use semantic tokens[^\n]*\*\/\r?\n/, ''));
append(CARD, `/* ── Disabled choices and costs ── */
.choice-btn:disabled { opacity: 0.45; cursor: not-allowed; }
.choice-btn:disabled:hover { background: rgba(var(--token-black-rgb), 0.6); border-color: var(--color-border-soft); }
.choice-cost { display: inline-flex; gap: 6px; flex-shrink: 0; align-self: center; font-family: var(--font-mono); font-size: var(--text-11); font-weight: 700; }
.choice-cost i { margin-right: 2px; }
.cost-gold { color: var(--color-gold); }
.cost-soul { color: var(--color-soul-light); }`);

const ANTH = 'src/ui/screens/AnthologyScreen.css';
append(ANTH, `/* ── Summary banner ── */
.anth-summary { display: flex; align-items: center; justify-content: space-between; padding: 14px; flex-shrink: 0; background: var(--color-bg-card-soft); border: 1px solid var(--color-border-mid); border-radius: var(--radius-12); }
.anth-summary-title { margin: 0; font-size: var(--text-16); font-weight: 600; color: var(--color-text-primary); }
.anth-summary-sub { margin: 2px 0 0; font-family: var(--font-mono); font-size: var(--text-11); color: var(--color-accent); }
.anth-summary-icon { font-size: var(--text-26); color: var(--color-accent); }`);

// Rules that no shown component uses: kept only if some .js/.jsx file still mentions them.
const dropped = [];
[
  [CARD, 'outcome-tags', '.outcome-tags { display: flex; gap: 6px; margin: 6px 0 8px; }'],
  [CARD, 'exp-tag', '.exp-tag { font-family: var(--font-mono); font-size: var(--text-10); font-weight: 700; letter-spacing: 1px; padding: 2px 7px; color: var(--color-accent); border: 1px solid var(--color-border-strong); border-radius: var(--radius-3); }'],
  [ANTH, 'anth-owned-tag', '.anth-owned-tag { flex-shrink: 0; display: inline-flex; align-items: center; gap: 4px; padding: 0 10px; min-height: 28px; font-family: var(--font-mono); font-size: var(--text-10); font-weight: 700; letter-spacing: 1px; color: var(--color-success-alt); border: 1px solid var(--color-border-neutral); border-radius: var(--radius-4); }'],
  [ANTH, 'anth-chip', '.anth-chip i { color: var(--color-gem); }'],
].forEach(([f, name, rule]) => (used(name) ? append(f, rule) : dropped.push(name)));

// ── main.jsx ──
const MAIN = 'src/main.jsx';
out.set(MAIN, read(MAIN)
  .replace(/import ['"]\.\/ui\/style\/additions\.css['"];?\r?\n/, '')
  .replace(/\/\/ Order matters:[^\r\n]*/, '// Order matters: fonts -> tokens -> theme -> app/component CSS.'));

// ── Font token rename (all of src, including dev/) ──
for (const f of files) {
  if (path.normalize(f) === path.normalize(ADDITIONS)) continue;
  const key = [...out.keys()].find((k) => path.normalize(k) === path.normalize(f)) ?? f;
  const before = read(key);
  const after = before
    .replace(/--(token-)?font-mono(?![\w-])/g, '--$1font-ui')
    .replace(/--(token-)?font-sans(?![\w-])/g, '--$1font-story');
  if (after !== before) out.set(key, after);
}

for (const [f, text] of out) fs.writeFileSync(f, text);
fs.rmSync(ADDITIONS);
console.log(`Updated ${out.size} files and deleted additions.css:`);
[...out.keys()].forEach((f) => console.log('  ', f));
if (dropped.length) console.log('Removed unused rules:', dropped.join(', '));