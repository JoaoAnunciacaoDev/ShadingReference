import { createState } from './state.js';
import { createSceneController } from './scene.js';
import { initPanel } from './ui/panel.js';

const viewport = document.getElementById('viewport');
const stateStore = createState();
const sceneController = createSceneController(viewport, stateStore);

initPanel(stateStore, sceneController);

// Register PWA Service Worker (relative path for GitHub Pages subpath compatibility)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Non-fatal if blocked in private mode or unsupported context
    });
  });
}
