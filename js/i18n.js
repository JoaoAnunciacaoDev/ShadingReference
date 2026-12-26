export const TRANSLATIONS = {
  pt: {
    hud: {
      modeCamera: 'Modo: Câmera',
      modeLight: 'Modo: Mover Luz',
    },
    ui: {
      openPanel: 'Abrir painel',
      hidePanel: 'Ocultar painel',
    },
    tabs: {
      controls: 'Controles',
      help: 'Ajuda',
    },
    sections: {
      shape: 'Forma',
      interaction: 'Arrastar na tela',
      light: 'Iluminação',
      colors: 'Cores e Sombreamento',
      scene: 'Cena',
    },
    shapes: {
      sphere: 'Esfera',
      cube: 'Cubo',
      cylinder: 'Cilindro',
      cone: 'Cone',
      pyramid: 'Pirâmide',
    },
    interaction: {
      camera: 'Girar Câmera',
      light: 'Mover Luz',
      hint: 'Dica: segure Shift + arraste para mover a luz a qualquer momento.',
    },
    light: {
      intensity: 'Intensidade da luz',
      ambient: 'Luz ambiente / rebatida',
      azimuth: 'Ângulo horizontal',
      elevation: 'Altura (elevação)',
    },
    colors: {
      mode: 'Modo de cores',
      grayscale: 'Cinza',
      monochrome: 'Mono',
      color: 'Colorido',
      smooth: 'Sombreamento suave (contínuo)',
      steps: 'Quantidade de tons',
      pixelArt: 'Filtro Pixel Art',
      pixelSize: 'Tamanho do pixel',
      objectColor: 'Cor do objeto',
      lightColor: 'Cor da luz',
      ambientColor: 'Cor da sombra / ambiente',
      bgColor: 'Cor do fundo',
    },
    scene: {
      ground: 'Chão e sombra projetada',
      gizmo: 'Indicador da fonte de luz',
      resetCamera: 'Resetar Câmera',
      resetAll: 'Resetar Tudo',
    },
    help: {
      cameraTitle: 'Câmera (360°)',
      cameraOrbit: 'Arraste com o botão esquerdo (ou 1 dedo no celular) para girar ao redor do objeto.',
      cameraZoom: 'Use a roda do mouse (ou pinça) para aproximar ou afastar.',
      cameraPan: 'Arraste com o botão direito para mover o enquadramento.',
      lightTitle: 'Como mover a luz',
      lightMode: 'No painel de Controles, alterne "Arrastar na tela" para <strong>Mover Luz</strong> e arraste direto sobre a cena.',
      lightShift: 'No teclado, segure <strong>Shift + arraste</strong> com o mouse para mover a luz sem precisar trocar de modo.',
      lightSliders: 'Use os sliders de <strong>Ângulo</strong> e <strong>Altura</strong> para ajustes precisos.',
      shadingTitle: 'Tons e Modos de Cor',
      shadingSteps: 'Desative <strong>Sombreamento suave</strong> para dividir luz e sombra em faixas (2 a 10 tons) — ótimo para estudar valores e cel-shading.',
      shadingGray: '<strong>Cinza:</strong> foco puro em valores (luz, meio-tom, sombra própria e sombra projetada).',
      shadingMono: '<strong>Mono:</strong> aplica uma cor base com iluminação neutra.',
      shadingColor: '<strong>Colorido:</strong> permite combinar cor do objeto, cor da luz e cor da sombra/ambiente (ex.: luz quente + sombra fria).',
      shortcutsTitle: 'Atalhos de Teclado',
      keyShapes: 'Trocar forma 3D',
      drag: 'Arrastar',
      keyShift: 'Mover a luz',
      keyLight: 'Alternar Câmera / Mover Luz',
      keyReset: 'Resetar câmera',
      keyHide: 'Ocultar / mostrar painel',
    },
  },
  en: {
    hud: {
      modeCamera: 'Mode: Camera',
      modeLight: 'Mode: Move Light',
    },
    ui: {
      openPanel: 'Open panel',
      hidePanel: 'Hide panel',
    },
    tabs: {
      controls: 'Controls',
      help: 'Help',
    },
    sections: {
      shape: 'Shape',
      interaction: 'Drag on canvas',
      light: 'Lighting',
      colors: 'Colors & Shading',
      scene: 'Scene',
    },
    shapes: {
      sphere: 'Sphere',
      cube: 'Cube',
      cylinder: 'Cylinder',
      cone: 'Cone',
      pyramid: 'Pyramid',
    },
    interaction: {
      camera: 'Orbit Camera',
      light: 'Move Light',
      hint: 'Tip: hold Shift + drag to move the light at any time.',
    },
    light: {
      intensity: 'Light intensity',
      ambient: 'Ambient / bounce light',
      azimuth: 'Horizontal angle',
      elevation: 'Height (elevation)',
    },
    colors: {
      mode: 'Color mode',
      grayscale: 'Gray',
      monochrome: 'Mono',
      color: 'Color',
      smooth: 'Smooth shading (continuous)',
      steps: 'Number of tones',
      pixelArt: 'Pixel Art filter',
      pixelSize: 'Pixel size',
      objectColor: 'Object color',
      lightColor: 'Light color',
      ambientColor: 'Shadow / ambient color',
      bgColor: 'Background color',
    },
    scene: {
      ground: 'Ground & cast shadow',
      gizmo: 'Light source indicator',
      resetCamera: 'Reset Camera',
      resetAll: 'Reset All',
    },
    help: {
      cameraTitle: 'Camera (360°)',
      cameraOrbit: 'Drag with the left mouse button (or 1 finger on touchscreens) to orbit around the object.',
      cameraZoom: 'Use the scroll wheel (or pinch) to zoom in and out.',
      cameraPan: 'Drag with the right mouse button to pan the view.',
      lightTitle: 'How to move the light',
      lightMode: 'In the Controls tab, switch "Drag on canvas" to <strong>Move Light</strong> and drag directly on the scene.',
      lightShift: 'On desktop, hold <strong>Shift + drag</strong> to move the light without switching modes.',
      lightSliders: 'Use the <strong>Horizontal angle</strong> and <strong>Height</strong> sliders for precise positioning.',
      shadingTitle: 'Tones & Color Modes',
      shadingSteps: 'Turn off <strong>Smooth shading</strong> to split light and shadow into bands (2 to 10 tones) — great for value and cel-shading studies.',
      shadingGray: '<strong>Gray:</strong> pure value study (highlight, midtone, core shadow, cast shadow).',
      shadingMono: '<strong>Mono:</strong> applies a single base hue under neutral lighting.',
      shadingColor: '<strong>Color:</strong> customize object color, light color, and shadow/ambient color (e.g. warm light + cool shadow).',
      shortcutsTitle: 'Keyboard Shortcuts',
      keyShapes: 'Switch 3D shape',
      drag: 'Drag',
      keyShift: 'Move light',
      keyLight: 'Toggle Camera / Move Light',
      keyReset: 'Reset camera',
      keyHide: 'Hide / show panel',
    },
  },
};

function resolveKey(obj, path) {
  return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

export function t(lang, key) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.pt;
  return resolveKey(dict, key) ?? key;
}

export function applyTranslations(lang) {
  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = t(lang, key);
    if (value.includes('<')) {
      el.innerHTML = value;
    } else {
      el.textContent = value;
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    el.setAttribute('aria-label', t(lang, key));
  });
}
