export function renderControlsTab() {
  return `
    <div id="view-controls" class="panel-body" role="tabpanel" aria-labelledby="tab-controls">
      <section class="section">
        <h2 class="section-title" data-i18n="sections.shape">Forma</h2>
        <div class="shape-grid" role="radiogroup" aria-label="Shapes">
          <button type="button" class="shape-btn active" data-shape="sphere" title="1">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="12" cy="12" r="8.5"></circle>
              <path d="M12 3.5a11 11 0 0 1 0 17" stroke-dasharray="2 2" opacity="0.6"></path>
            </svg>
            <span data-i18n="shapes.sphere">Esfera</span>
          </button>
          <button type="button" class="shape-btn" data-shape="cube" title="2">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
              <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"></path>
              <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" opacity="0.7"></path>
            </svg>
            <span data-i18n="shapes.cube">Cubo</span>
          </button>
          <button type="button" class="shape-btn" data-shape="cylinder" title="3">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <ellipse cx="12" cy="6" rx="7" ry="2.8"></ellipse>
              <path d="M5 6v12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6"></path>
            </svg>
            <span data-i18n="shapes.cylinder">Cilindro</span>
          </button>
          <button type="button" class="shape-btn" data-shape="cone" title="4">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
              <path d="M12 3.5L5 18.2c0 1.4 3.13 2.5 7 2.5s7-1.1 7-2.5L12 3.5z"></path>
            </svg>
            <span data-i18n="shapes.cone">Cone</span>
          </button>
          <button type="button" class="shape-btn" data-shape="pyramid" title="5">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
              <path d="M12 3.5L3.8 16.5L12 20.5L20.2 16.5L12 3.5z"></path>
              <path d="M12 3.5v17" opacity="0.65"></path>
            </svg>
            <span data-i18n="shapes.pyramid">Pirâmide</span>
          </button>
        </div>
      </section>

      <section class="section">
        <h2 class="section-title" data-i18n="sections.interaction">Arrastar na tela</h2>
        <div class="segmented" role="group">
          <button type="button" class="seg-btn active" data-interaction="camera" data-i18n="interaction.camera">Girar Câmera</button>
          <button type="button" class="seg-btn" data-interaction="light" data-i18n="interaction.light">Mover Luz</button>
        </div>
        <p class="hint" data-i18n="interaction.hint">Dica: segure Shift + arraste para mover a luz a qualquer momento.</p>
      </section>

      <section class="section">
        <h2 class="section-title" data-i18n="sections.light">Iluminação</h2>

        <div class="control-row">
          <div class="control-label">
            <label for="light-intensity" data-i18n="light.intensity">Intensidade da luz</label>
            <span class="value-badge" id="val-light-intensity">1.10</span>
          </div>
          <input id="light-intensity" type="range" min="0" max="2.5" step="0.05" value="1.1" />
        </div>

        <div class="control-row">
          <div class="control-label">
            <label for="ambient-intensity" data-i18n="light.ambient">Luz ambiente / rebatida</label>
            <span class="value-badge" id="val-ambient-intensity">0.18</span>
          </div>
          <input id="ambient-intensity" type="range" min="0" max="1" step="0.02" value="0.18" />
        </div>

        <div class="control-row">
          <div class="control-label">
            <label for="light-azimuth" data-i18n="light.azimuth">Ângulo horizontal</label>
            <span class="value-badge" id="val-light-azimuth">45°</span>
          </div>
          <input id="light-azimuth" type="range" min="0" max="360" step="1" value="45" />
        </div>

        <div class="control-row">
          <div class="control-label">
            <label for="light-elevation" data-i18n="light.elevation">Altura (elevação)</label>
            <span class="value-badge" id="val-light-elevation">40°</span>
          </div>
          <input id="light-elevation" type="range" min="-35" max="88" step="1" value="40" />
        </div>
      </section>

      <section class="section">
        <h2 class="section-title" data-i18n="sections.colors">Cores e Sombreamento</h2>

        <div class="control-row">
          <div class="control-label">
            <label data-i18n="colors.mode">Modo de cores</label>
          </div>
          <div class="segmented segmented-3" role="group">
            <button type="button" class="seg-btn active" data-colormode="grayscale" data-i18n="colors.grayscale">Cinza</button>
            <button type="button" class="seg-btn" data-colormode="monochrome" data-i18n="colors.monochrome">Mono</button>
            <button type="button" class="seg-btn" data-colormode="color" data-i18n="colors.color">Colorido</button>
          </div>
        </div>

        <div class="toggle-row">
          <label for="smooth-shading" data-i18n="colors.smooth">Sombreamento suave (contínuo)</label>
          <label class="switch">
            <input id="smooth-shading" type="checkbox" checked />
            <span class="slider"></span>
          </label>
        </div>

        <div class="control-row" id="steps-control">
          <div class="control-label">
            <label for="color-steps" data-i18n="colors.steps">Quantidade de tons</label>
            <span class="value-badge" id="val-color-steps">4</span>
          </div>
          <input id="color-steps" type="range" min="2" max="10" step="1" value="4" />
        </div>

        <div class="toggle-row">
          <label for="pixel-art" data-i18n="colors.pixelArt">Filtro Pixel Art</label>
          <label class="switch">
            <input id="pixel-art" type="checkbox" />
            <span class="slider"></span>
          </label>
        </div>

        <div class="control-row" id="pixel-size-control">
          <div class="control-label">
            <label for="pixel-size" data-i18n="colors.pixelSize">Tamanho do pixel</label>
            <span class="value-badge" id="val-pixel-size">6px</span>
          </div>
          <input id="pixel-size" type="range" min="2" max="12" step="1" value="6" />
        </div>

        <div class="color-pickers">
          <div class="color-item hidden" id="picker-object-wrap">
            <label for="color-object" data-i18n="colors.objectColor">Cor do objeto</label>
            <input id="color-object" type="color" value="#6b8fd4" />
          </div>
          <div class="color-item hidden" id="picker-light-wrap">
            <label for="color-light" data-i18n="colors.lightColor">Cor da luz</label>
            <input id="color-light" type="color" value="#fff3d6" />
          </div>
          <div class="color-item hidden" id="picker-ambient-wrap">
            <label for="color-ambient" data-i18n="colors.ambientColor">Cor da sombra / ambiente</label>
            <input id="color-ambient" type="color" value="#5c7fb8" />
          </div>
          <div class="color-item" id="picker-bg-wrap">
            <label for="color-bg" data-i18n="colors.bgColor">Cor do fundo</label>
            <input id="color-bg" type="color" value="#222429" />
          </div>
        </div>
      </section>

      <section class="section">
        <h2 class="section-title" data-i18n="sections.scene">Cena</h2>

        <div class="toggle-row">
          <label for="show-ground" data-i18n="scene.ground">Chão e sombra projetada</label>
          <label class="switch">
            <input id="show-ground" type="checkbox" checked />
            <span class="slider"></span>
          </label>
        </div>

        <div class="toggle-row">
          <label for="show-gizmo" data-i18n="scene.gizmo">Indicador da fonte de luz</label>
          <label class="switch">
            <input id="show-gizmo" type="checkbox" checked />
            <span class="slider"></span>
          </label>
        </div>

        <div class="btn-row">
          <button id="btn-reset-camera" class="secondary-btn" type="button" data-i18n="scene.resetCamera">Resetar Câmera</button>
          <button id="btn-reset-all" class="secondary-btn" type="button" data-i18n="scene.resetAll">Resetar Tudo</button>
        </div>
      </section>
    </div>
  `;
}
