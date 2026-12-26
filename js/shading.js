import * as THREE from 'three';

const gradientCache = new Map();

/**
 * Generates a 1D DataTexture for MeshToonMaterial that produces EXACTLY `steps`
 * visible tones (1 shadow tone + `steps - 1` lit tones).
 *
 * Three.js MeshToonMaterial samples gradientMap at `u = dot(N, L) * 0.5 + 0.5`:
 * - u in [0.0, 0.5) corresponds to dot(N, L) < 0 (unlit / shadow side) -> Tone 0 (value 0)
 * - u in [0.5, 1.0] corresponds to dot(N, L) >= 0 (lit side) -> Tones 1..(steps - 1)
 *
 * By allocating `steps - 1` texels to the lower half (all 0) and `steps - 1` texels
 * to the upper half (stepped from 1/(steps-1) to 1.0), all `steps` tones are exact.
 *
 * @param {number} steps Integer from 2 to 10
 * @returns {THREE.DataTexture}
 */
export function getGradientTexture(steps) {
  const clamped = Math.max(2, Math.min(10, Math.round(steps)));
  if (gradientCache.has(clamped)) {
    return gradientCache.get(clamped);
  }

  const litBands = clamped - 1;
  const width = litBands * 2;
  const data = new Uint8Array(width * 4);

  // Lower half [0 .. litBands - 1]: dot(N, L) < 0 -> shadow tone (0 direct light)
  for (let i = 0; i < litBands; i++) {
    const offset = i * 4;
    data[offset] = 0;
    data[offset + 1] = 0;
    data[offset + 2] = 0;
    data[offset + 3] = 255;
  }

  // Upper half [litBands .. width - 1]: dot(N, L) >= 0 -> lit tones 1..(steps - 1)
  for (let i = 0; i < litBands; i++) {
    const t = (i + 1) / litBands;
    const linear = Math.pow(t, 1.65);
    const value = Math.round(linear * 255);
    const offset = (litBands + i) * 4;
    data[offset] = value;
    data[offset + 1] = value;
    data[offset + 2] = value;
    data[offset + 3] = 255;
  }

  const texture = new THREE.DataTexture(data, width, 1, THREE.RGBAFormat);
  texture.minFilter = THREE.NearestFilter;
  texture.magFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.colorSpace = THREE.NoColorSpace;
  texture.needsUpdate = true;

  gradientCache.set(clamped, texture);
  return texture;
}

/**
 * Resolves effective object, light, and ambient colors according to the active colorMode.
 */
export function resolveColors(state) {
  if (state.colorMode === 'grayscale') {
    return {
      object: '#d8d8dc',
      light: '#ffffff',
      ambient: '#ffffff',
    };
  }

  if (state.colorMode === 'monochrome') {
    return {
      object: state.objectColor,
      light: '#ffffff',
      ambient: '#ffffff',
    };
  }

  // 'color' mode
  return {
    object: state.objectColor,
    light: state.lightColor,
    ambient: state.ambientColor,
  };
}

/**
 * Creates the appropriate Three.js material for smooth or stepped shading.
 */
export function createSubjectMaterial(state) {
  const colors = resolveColors(state);

  if (state.smoothShading) {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color(colors.object),
      roughness: 0.86,
      metalness: 0.0,
    });
  }

  return new THREE.MeshToonMaterial({
    color: new THREE.Color(colors.object),
    gradientMap: getGradientTexture(state.colorSteps),
  });
}
