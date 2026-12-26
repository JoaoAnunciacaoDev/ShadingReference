export const DEFAULT_STATE = Object.freeze({
  shape: 'sphere',
  interactionMode: 'camera', // 'camera' | 'light'
  lightIntensity: 1.1,
  ambientIntensity: 0.18,
  lightAzimuth: 45,
  lightElevation: 40,
  colorMode: 'grayscale', // 'grayscale' | 'monochrome' | 'color'
  smoothShading: true,
  colorSteps: 4,
  pixelArt: false,
  pixelSize: 6,
  objectColor: '#6b8fd4',
  lightColor: '#fff3d6',
  ambientColor: '#5c7fb8',
  bgColor: '#222429',
  showGround: true,
  showLightGizmo: true,
});

export function createState() {
  const state = { ...DEFAULT_STATE };
  const listeners = new Set();

  return {
    get value() {
      return state;
    },
    update(patch) {
      let changed = false;
      for (const [key, val] of Object.entries(patch)) {
        if (state[key] !== val) {
          state[key] = val;
          changed = true;
        }
      }
      if (changed) {
        listeners.forEach((fn) => fn(state, patch));
      }
    },
    reset() {
      this.update({ ...DEFAULT_STATE });
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}
