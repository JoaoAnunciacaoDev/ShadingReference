import { applyTranslations, t } from '../i18n.js';
import { renderControlsTab } from './controlsTemplate.js';
import { renderHelpTab } from './helpTemplate.js';

function renderPanelShell() {
  return `
    <button
      id="sheet-handle"
      class="sheet-handle"
      type="button"
      data-i18n-aria="ui.hidePanel"
      aria-label="Ocultar painel"
    ><span aria-hidden="true"></span></button>
    <header class="panel-header">
      <div class="tabs" role="tablist">
        <button
          id="tab-controls"
          class="tab-btn active"
          role="tab"
          aria-selected="true"
          aria-controls="view-controls"
          type="button"
          data-i18n="tabs.controls"
        >Controles</button>
        <button
          id="tab-help"
          class="tab-btn"
          role="tab"
          aria-selected="false"
          aria-controls="view-help"
          type="button"
          data-i18n="tabs.help"
        >Ajuda</button>
      </div>

      <div class="header-actions">
        <div class="lang-switch" role="group" aria-label="Language">
          <button type="button" class="lang-btn active" data-lang="pt">PT</button>
          <button type="button" class="lang-btn" data-lang="en">EN</button>
        </div>
        <button
          id="panel-close-btn"
          class="icon-btn"
          type="button"
          data-i18n-aria="ui.hidePanel"
          aria-label="Ocultar painel"
          title="H"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
    </header>
    ${renderControlsTab()}
    ${renderHelpTab()}
  `;
}

function renderMobileBar() {
  return `
    <button id="mob-mode-btn" class="mob-btn" type="button">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="4"></circle>
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
      </svg>
      <span id="mob-mode-label" data-i18n="interaction.camera">Girar Câmera</span>
    </button>
    <button id="mob-controls-btn" class="mob-btn mob-btn-primary" type="button">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="4" y1="21" x2="4" y2="14"></line>
        <line x1="4" y1="10" x2="4" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12" y2="3"></line>
        <line x1="20" y1="21" x2="20" y2="16"></line>
        <line x1="20" y1="12" x2="20" y2="3"></line>
        <line x1="1" y1="14" x2="7" y2="14"></line>
        <line x1="9" y1="8" x2="15" y2="8"></line>
        <line x1="17" y1="16" x2="23" y2="16"></line>
      </svg>
      <span data-i18n="tabs.controls">Controles</span>
    </button>
  `;
}

export function initPanel(stateStore, sceneController) {
  const viewport = document.getElementById('viewport');
  const panel = document.getElementById('control-panel');
  const mobileBar = document.getElementById('mobile-bar');
  const panelOpenBtn = document.getElementById('panel-open-btn');
  const modeIndicator = document.getElementById('mode-indicator');

  panel.innerHTML = renderPanelShell();
  mobileBar.innerHTML = renderMobileBar();

  const sheetHandle = document.getElementById('sheet-handle');
  const panelHeader = panel.querySelector('.panel-header');
  const panelCloseBtn = document.getElementById('panel-close-btn');
  const mobModeBtn = document.getElementById('mob-mode-btn');
  const mobModeLabel = document.getElementById('mob-mode-label');
  const mobControlsBtn = document.getElementById('mob-controls-btn');

  // Tabs
  const tabControls = document.getElementById('tab-controls');
  const tabHelp = document.getElementById('tab-help');
  const viewControls = document.getElementById('view-controls');
  const viewHelp = document.getElementById('view-help');

  // Inputs
  const shapeButtons = panel.querySelectorAll('.shape-btn');
  const interactionButtons = panel.querySelectorAll('[data-interaction]');
  const colorModeButtons = panel.querySelectorAll('[data-colormode]');
  const langButtons = panel.querySelectorAll('.lang-btn');

  const lightIntensityInput = document.getElementById('light-intensity');
  const ambientIntensityInput = document.getElementById('ambient-intensity');
  const lightAzimuthInput = document.getElementById('light-azimuth');
  const lightElevationInput = document.getElementById('light-elevation');

  const smoothShadingInput = document.getElementById('smooth-shading');
  const colorStepsInput = document.getElementById('color-steps');
  const stepsControlWrap = document.getElementById('steps-control');

  const pixelArtInput = document.getElementById('pixel-art');
  const pixelSizeInput = document.getElementById('pixel-size');
  const pixelSizeControlWrap = document.getElementById('pixel-size-control');

  const colorObjectInput = document.getElementById('color-object');
  const colorLightInput = document.getElementById('color-light');
  const colorAmbientInput = document.getElementById('color-ambient');
  const colorBgInput = document.getElementById('color-bg');

  const pickerObjectWrap = document.getElementById('picker-object-wrap');
  const pickerLightWrap = document.getElementById('picker-light-wrap');
  const pickerAmbientWrap = document.getElementById('picker-ambient-wrap');

  const showGroundInput = document.getElementById('show-ground');
  const showGizmoInput = document.getElementById('show-gizmo');

  const resetCameraBtn = document.getElementById('btn-reset-camera');
  const resetAllBtn = document.getElementById('btn-reset-all');

  // Value badges
  const valLightIntensity = document.getElementById('val-light-intensity');
  const valAmbientIntensity = document.getElementById('val-ambient-intensity');
  const valLightAzimuth = document.getElementById('val-light-azimuth');
  const valLightElevation = document.getElementById('val-light-elevation');
  const valColorSteps = document.getElementById('val-color-steps');
  const valPixelSize = document.getElementById('val-pixel-size');

  let currentLang = localStorage.getItem('sr_lang') === 'en' ? 'en' : 'pt';
  let isShiftHeld = false;

  const isMobileViewport = () => window.matchMedia('(max-width: 768px)').matches;

  function updateModeIndicator() {
    const isLightMode = stateStore.value.interactionMode === 'light' || isShiftHeld;
    viewport.classList.toggle('light-drag-mode', isLightMode);
    modeIndicator.classList.toggle('is-light', isLightMode);
    modeIndicator.textContent = t(
      currentLang,
      isLightMode ? 'hud.modeLight' : 'hud.modeCamera'
    );
    mobModeBtn.classList.toggle('is-light', isLightMode);
    mobModeLabel.textContent = t(
      currentLang,
      isLightMode ? 'interaction.light' : 'interaction.camera'
    );
  }

  function setLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'pt';
    localStorage.setItem('sr_lang', currentLang);

    langButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    applyTranslations(currentLang);
    updateModeIndicator();
  }

  function togglePanel(collapsed) {
    const shouldCollapse =
      typeof collapsed === 'boolean' ? collapsed : !panel.classList.contains('collapsed');
    panel.classList.toggle('collapsed', shouldCollapse);
    panelOpenBtn.classList.toggle('hidden', !shouldCollapse);
    mobileBar.classList.toggle('hidden', !shouldCollapse);
  }

  function syncUI(state) {
    shapeButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.shape === state.shape);
    });

    interactionButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.interaction === state.interactionMode);
    });
    updateModeIndicator();

    lightIntensityInput.value = state.lightIntensity;
    valLightIntensity.textContent = Number(state.lightIntensity).toFixed(2);

    ambientIntensityInput.value = state.ambientIntensity;
    valAmbientIntensity.textContent = Number(state.ambientIntensity).toFixed(2);

    lightAzimuthInput.value = state.lightAzimuth;
    valLightAzimuth.textContent = `${Math.round(state.lightAzimuth)}°`;

    lightElevationInput.value = state.lightElevation;
    valLightElevation.textContent = `${Math.round(state.lightElevation)}°`;

    colorModeButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.colormode === state.colorMode);
    });

    smoothShadingInput.checked = state.smoothShading;
    colorStepsInput.value = state.colorSteps;
    valColorSteps.textContent = String(state.colorSteps);
    stepsControlWrap.classList.toggle('disabled', state.smoothShading);

    pixelArtInput.checked = state.pixelArt;
    pixelSizeInput.value = state.pixelSize;
    valPixelSize.textContent = `${state.pixelSize}px`;
    pixelSizeControlWrap.classList.toggle('disabled', !state.pixelArt);

    pickerObjectWrap.classList.toggle('hidden', state.colorMode === 'grayscale');
    pickerLightWrap.classList.toggle('hidden', state.colorMode !== 'color');
    pickerAmbientWrap.classList.toggle('hidden', state.colorMode !== 'color');

    colorObjectInput.value = state.objectColor;
    colorLightInput.value = state.lightColor;
    colorAmbientInput.value = state.ambientColor;
    colorBgInput.value = state.bgColor;

    showGroundInput.checked = state.showGround;
    showGizmoInput.checked = state.showLightGizmo;
  }

  stateStore.subscribe(syncUI);
  syncUI(stateStore.value);
  setLanguage(currentLang);

  // Start collapsed on mobile so the 3D viewport is unobstructed
  if (isMobileViewport()) {
    togglePanel(true);
  }

  // Tabs switching
  function showTab(tabName) {
    const isControls = tabName === 'controls';
    tabControls.classList.toggle('active', isControls);
    tabControls.setAttribute('aria-selected', String(isControls));
    tabHelp.classList.toggle('active', !isControls);
    tabHelp.setAttribute('aria-selected', String(!isControls));
    viewControls.classList.toggle('hidden', !isControls);
    viewHelp.classList.toggle('hidden', isControls);
  }

  tabControls.addEventListener('click', () => showTab('controls'));
  tabHelp.addEventListener('click', () => showTab('help'));

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  panelCloseBtn.addEventListener('click', () => togglePanel(true));
  panelOpenBtn.addEventListener('click', () => togglePanel(false));
  mobControlsBtn.addEventListener('click', () => togglePanel(false));

  // Mobile bottom-sheet: swipe down on handle/header or tap handle to close
  let sheetDrag = null;

  function onSheetPointerDown(e) {
    if (!isMobileViewport() || panel.classList.contains('collapsed')) return;
    if (e.currentTarget === panelHeader && e.target.closest('button')) return;

    sheetDrag = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startTime: performance.now(),
      fromHandle: e.currentTarget === sheetHandle,
      dy: 0,
      dx: 0,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    panel.style.transition = 'none';
  }

  function onSheetPointerMove(e) {
    if (!sheetDrag || e.pointerId !== sheetDrag.pointerId) return;
    sheetDrag.dx = e.clientX - sheetDrag.startX;
    sheetDrag.dy = Math.max(0, e.clientY - sheetDrag.startY);
    panel.style.transform = `translateY(${sheetDrag.dy}px)`;
  }

  function onSheetPointerEnd(e) {
    if (!sheetDrag || e.pointerId !== sheetDrag.pointerId) return;
    const drag = sheetDrag;
    sheetDrag = null;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    panel.style.transition = '';
    panel.style.transform = '';

    if (e.type === 'pointercancel') return;

    const elapsed = Math.max(1, performance.now() - drag.startTime);
    const velocity = drag.dy / elapsed;
    const isHandleTap =
      drag.fromHandle && drag.dy < 10 && Math.abs(drag.dx) < 10;
    const shouldClose =
      isHandleTap || drag.dy > 60 || (drag.dy > 25 && velocity > 0.35);

    if (shouldClose) {
      togglePanel(true);
    }
  }

  sheetHandle.addEventListener('click', (e) => {
    if (e.detail === 0) togglePanel(true);
  });

  [sheetHandle, panelHeader].forEach((el) => {
    el.addEventListener('pointerdown', onSheetPointerDown);
    el.addEventListener('pointermove', onSheetPointerMove);
    el.addEventListener('pointerup', onSheetPointerEnd);
    el.addEventListener('pointercancel', onSheetPointerEnd);
  });

  // Tap outside on 3D viewport (without dragging) dismisses the mobile sheet
  let viewportTap = null;
  let activeViewportPointers = 0;

  viewport.addEventListener('pointerdown', (e) => {
    activeViewportPointers += 1;
    if (
      activeViewportPointers === 1 &&
      isMobileViewport() &&
      !panel.classList.contains('collapsed')
    ) {
      viewportTap = {
        pointerId: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        time: performance.now(),
      };
    } else {
      viewportTap = null;
    }
  });

  viewport.addEventListener('pointerup', (e) => {
    activeViewportPointers = Math.max(0, activeViewportPointers - 1);
    if (!viewportTap || e.pointerId !== viewportTap.pointerId) return;
    const dist = Math.hypot(e.clientX - viewportTap.x, e.clientY - viewportTap.y);
    const elapsed = performance.now() - viewportTap.time;
    viewportTap = null;

    if (dist < 8 && elapsed < 350 && !panel.classList.contains('collapsed')) {
      togglePanel(true);
    }
  });

  viewport.addEventListener('pointercancel', () => {
    activeViewportPointers = Math.max(0, activeViewportPointers - 1);
    viewportTap = null;
  });

  mobModeBtn.addEventListener('click', () => {
    const next = stateStore.value.interactionMode === 'camera' ? 'light' : 'camera';
    stateStore.update({ interactionMode: next });
  });

  shapeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      stateStore.update({ shape: btn.dataset.shape });
    });
  });

  interactionButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      stateStore.update({ interactionMode: btn.dataset.interaction });
    });
  });

  lightIntensityInput.addEventListener('input', (e) => {
    stateStore.update({ lightIntensity: parseFloat(e.target.value) });
  });
  ambientIntensityInput.addEventListener('input', (e) => {
    stateStore.update({ ambientIntensity: parseFloat(e.target.value) });
  });
  lightAzimuthInput.addEventListener('input', (e) => {
    stateStore.update({ lightAzimuth: parseFloat(e.target.value) });
  });
  lightElevationInput.addEventListener('input', (e) => {
    stateStore.update({ lightElevation: parseFloat(e.target.value) });
  });

  colorModeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      stateStore.update({ colorMode: btn.dataset.colormode });
    });
  });

  smoothShadingInput.addEventListener('change', (e) => {
    stateStore.update({ smoothShading: e.target.checked });
  });
  colorStepsInput.addEventListener('input', (e) => {
    stateStore.update({ colorSteps: parseInt(e.target.value, 10) });
  });
  pixelArtInput.addEventListener('change', (e) => {
    stateStore.update({ pixelArt: e.target.checked });
  });
  pixelSizeInput.addEventListener('input', (e) => {
    stateStore.update({ pixelSize: parseInt(e.target.value, 10) });
  });

  colorObjectInput.addEventListener('input', (e) => {
    stateStore.update({ objectColor: e.target.value });
  });
  colorLightInput.addEventListener('input', (e) => {
    stateStore.update({ lightColor: e.target.value });
  });
  colorAmbientInput.addEventListener('input', (e) => {
    stateStore.update({ ambientColor: e.target.value });
  });
  colorBgInput.addEventListener('input', (e) => {
    stateStore.update({ bgColor: e.target.value });
  });

  showGroundInput.addEventListener('change', (e) => {
    stateStore.update({ showGround: e.target.checked });
  });
  showGizmoInput.addEventListener('change', (e) => {
    stateStore.update({ showLightGizmo: e.target.checked });
  });

  resetCameraBtn.addEventListener('click', () => {
    sceneController.resetCamera();
  });

  resetAllBtn.addEventListener('click', () => {
    stateStore.reset();
    sceneController.resetCamera();
  });

  // Keyboard shortcuts
  const SHAPE_SHORTCUTS = {
    '1': 'sphere',
    '2': 'cube',
    '3': 'cylinder',
    '4': 'cone',
    '5': 'pyramid',
  };

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Shift') {
      isShiftHeld = true;
      updateModeIndicator();
      return;
    }

    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (SHAPE_SHORTCUTS[e.key]) {
      stateStore.update({ shape: SHAPE_SHORTCUTS[e.key] });
      return;
    }

    const lower = e.key.toLowerCase();
    if (lower === 'r') {
      sceneController.resetCamera();
    } else if (lower === 'h') {
      togglePanel();
    } else if (e.key === 'Escape' && !panel.classList.contains('collapsed')) {
      togglePanel(true);
    } else if (lower === 'l') {
      const next = stateStore.value.interactionMode === 'camera' ? 'light' : 'camera';
      stateStore.update({ interactionMode: next });
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.key === 'Shift') {
      isShiftHeld = false;
      updateModeIndicator();
    }
  });

  window.addEventListener('blur', () => {
    if (isShiftHeld) {
      isShiftHeld = false;
      updateModeIndicator();
    }
  });
}
