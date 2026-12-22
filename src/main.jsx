// src/main.jsx
// Order matters: tokens -> theme -> app/component CSS -> additions (last, so it can override).
import React from 'react';
import ReactDOM from 'react-dom/client';
import './ui/style/fonts.css';
import './ui/style/tokens.css';
import './ui/style/tokens.css';
import './ui/style/theme.css';
import App from './App';
import '@tabler/icons-webfont/dist/tabler-icons.min.css';
import './ui/style/additions.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// DEV TOOL: true shows the DEV button, false hides it. To remove it: delete this line and the src/dev folder.
// Dev tool is OFF while the system is refactored (it still reads arcs / CGs). Re-enable after the dev refactor.
// Object.values(import.meta.glob('./dev/index.js', { eager: true }))[0]?.enableDevTool?.(true);