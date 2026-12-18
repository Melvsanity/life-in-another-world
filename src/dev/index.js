// src/dev/index.js
// Standalone dev tool. App.jsx calls enableDevTool(true|false); nothing else in the game imports this folder.
// It mounts its own React root on document.body and reads the game store directly.
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { registerHooks, unregisterHooks } from './adapter';
import DevPanel from './DevPanel';

const HOST_ID = 'dev-tool-root';
let root = null;

export function enableDevTool(on = true) {
  // Always tear down first, so repeated calls and hot reloads never leave two panels.
  root?.unmount();
  root = null;
  document.getElementById(HOST_ID)?.remove();
  unregisterHooks();
  if (!on) return;

  registerHooks();
  const host = document.createElement('div');
  host.id = HOST_ID;
  document.body.appendChild(host);
  root = createRoot(host);
  root.render(createElement(DevPanel));
}