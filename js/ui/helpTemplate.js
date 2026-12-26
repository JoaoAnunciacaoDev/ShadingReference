export function renderHelpTab() {
  return `
    <div id="view-help" class="panel-body hidden" role="tabpanel" aria-labelledby="tab-help">
      <section class="help-section">
        <h2 class="section-title" data-i18n="help.cameraTitle">Câmera (360°)</h2>
        <ul class="help-list">
          <li data-i18n="help.cameraOrbit">Arraste com o botão esquerdo (ou 1 dedo no celular) para girar ao redor do objeto.</li>
          <li data-i18n="help.cameraZoom">Use a roda do mouse (ou pinça) para aproximar ou afastar.</li>
          <li data-i18n="help.cameraPan">Arraste com o botão direito para mover o enquadramento.</li>
        </ul>
      </section>

      <section class="help-section">
        <h2 class="section-title" data-i18n="help.lightTitle">Como mover a luz</h2>
        <ul class="help-list">
          <li data-i18n="help.lightMode">No painel de Controles, alterne "Arrastar na tela" para <strong>Mover Luz</strong> e arraste direto sobre a cena.</li>
          <li data-i18n="help.lightShift">No teclado, segure <strong>Shift + arraste</strong> com o mouse para mover a luz sem precisar trocar de modo.</li>
          <li data-i18n="help.lightSliders">Use os sliders de <strong>Ângulo</strong> e <strong>Altura</strong> para ajustes precisos.</li>
        </ul>
      </section>

      <section class="help-section">
        <h2 class="section-title" data-i18n="help.shadingTitle">Tons e Modos de Cor</h2>
        <ul class="help-list">
          <li data-i18n="help.shadingSteps">Desative <strong>Sombreamento suave</strong> para dividir luz e sombra em faixas (2 a 10 tons) — ótimo para estudar valores e cel-shading.</li>
          <li data-i18n="help.shadingGray"><strong>Cinza:</strong> foco puro em valores (luz, meio-tom, sombra própria e sombra projetada).</li>
          <li data-i18n="help.shadingMono"><strong>Mono:</strong> aplica uma cor base com iluminação neutra.</li>
          <li data-i18n="help.shadingColor"><strong>Colorido:</strong> permite combinar cor do objeto, cor da luz e cor da sombra/ambiente (ex.: luz quente + sombra fria).</li>
        </ul>
      </section>

      <section class="help-section">
        <h2 class="section-title" data-i18n="help.shortcutsTitle">Atalhos de Teclado</h2>
        <div class="shortcuts-grid">
          <div class="shortcut-row"><kbd>1</kbd>–<kbd>5</kbd><span data-i18n="help.keyShapes">Trocar forma 3D</span></div>
          <div class="shortcut-row"><kbd>Shift</kbd> + <span data-i18n="help.drag">Arrastar</span><span data-i18n="help.keyShift">Mover a luz</span></div>
          <div class="shortcut-row"><kbd>L</kbd><span data-i18n="help.keyLight">Alternar Câmera / Mover Luz</span></div>
          <div class="shortcut-row"><kbd>R</kbd><span data-i18n="help.keyReset">Resetar câmera</span></div>
          <div class="shortcut-row"><kbd>H</kbd><span data-i18n="help.keyHide">Ocultar / mostrar painel</span></div>
        </div>
      </section>
    </div>
  `;
}
