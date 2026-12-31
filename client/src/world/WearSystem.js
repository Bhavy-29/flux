import * as THREE from 'three';

export function createNoiseTexture(size = 256) {
    const data = new Uint8Array(size * size * 3);
    for (let i = 0; i < size * size; i++) {
        const val = Math.random() * 255;
        data[i * 3] = val;
        data[i * 3 + 1] = val;
        data[i * 3 + 2] = val;
    }
    const texture = new THREE.DataTexture(data, size, size, THREE.RGBFormat);
    texture.needsUpdate = true;
    return texture;
}

export function applyWear(material) {
    // Inject procedural noise into existing materials to simulate surface wear/variation
    material.roughnessMap = createNoiseTexture();
    material.roughness = 0.8;
    material.needsUpdate = true;
}
